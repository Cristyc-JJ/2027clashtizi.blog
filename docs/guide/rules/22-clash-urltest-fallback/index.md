---
title: Clash如何设置自动选择和故障切换？
description: 深入解析 Clash 的 url-test 自动选择与 fallback 故障转移机制，详解 url、interval、tolerance、lazy、expected-status 等核心参数调优与防抖动实战配置。
---

# Clash如何设置自动选择和故障切换？

手动挑节点很直观，但一旦遇到节点晚高峰维护、突然丢包或线路波动，断流后还得切回客户端重新点选。Clash 提供的 `url-test`（自动选择）和 `fallback`（故障转移）两种代理组，就是用来自动化处理节点健康检查与切换的。

不过，自动组如果参数没调好，反而容易出现“隔一会儿就换一次 IP”“正在聊的网页突然断连”或者“后台疯狂测速耗电”等问题。下面我们就把这两种机制的底层逻辑和实用参数一次讲清。

---

## 一、`url-test` 与 `fallback` 的核心区别

虽然它们都会定期向测试 URL 发送请求来判断节点是否可用，但**决策逻辑完全不同**：

| 对比维度 | `url-test`（自动选择） | `fallback`（故障转移） |
| :--- | :--- | :--- |
| 选节点标准 | 选择**延迟最低**且可用的节点 | 按 `proxies:` 顺序，选**第一个可用**的节点 |
| 什么时候切换 | 新节点延迟比当前节点低，且差值超过 `tolerance` | 只有当前节点**探测失败（超时/错误）**时才切到下一个 |
| IP 稳定性 | 较低（节点延迟波动时可能切换） | 高（只要主节点活着，就不会轻易换 IP） |
| 最适合的场景 | 日常网页浏览、搜索、下载、多地区优选 | AI 对话、账号登录态、远程 SSH、对 IP 变化敏感的服务 |

**一句话记忆**：追求“一直最快”用 `url-test`；追求“主节点不挂就死守它，挂了再顶上”用 `fallback`。

如果你还没了解代理组的基础分层写法，建议先看[Clash如何设置代理组？](/guide/rules/21-clash-proxy-groups/)。

---

## 二、`url-test` 自动选择配置详解与关键参数

一个结构规范的 `url-test` 代理组长这样：

```yaml
proxy-groups:
  - name: 自动选择
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    lazy: true
    timeout: 5000
    max-failed-times: 3
    proxies:
      - 香港 01
      - 香港 02
      - 日本 01
      - 新加坡 01
```

### 每个参数的实际作用与推荐值

1. **`url`（测试地址）**
   - 内核会通过每个节点访问此 URL 来测量往返耗时并判断是否连通。
   - 建议使用返回 `204 No Content`（无响应体、极轻量）的稳定地址，如 `http://www.gstatic.com/generate_204` 或 `https://cp.cloudflare.com/generate_204`。
   - **不要**把测试地址填成需要大体积加载的首页（如 `https://www.youtube.com`），否则每次巡检都会白白消耗流量并拉高延迟。

2. **`interval`（检测间隔，单位：秒）**
   - 推荐值：`300`（5 分钟）到 `600`（10 分钟）。
   - 设得太短（如 `10` 秒）会在后台持续高频发包，既增加移动设备耗电，也可能触发部分节点或测试 URL 的频率限制。

3. **`tolerance`（延迟容差，单位：毫秒）**
   - 这是防止节点“反复横跳”的关键参数！
   - 举个例子：假设 `tolerance: 50`，当前正在用节点 A（延迟 80ms）。下一轮测速节点 B 变成了 55ms，差值只有 25ms（小于 50ms），内核**不会**切换，继续稳定使用 A；只有当 B 的延迟降到 29ms 以下（差值超过 50ms）时，才会切到 B。
   - 推荐值：日常使用设为 `50`–`100` ms，网络本身波动较大的环境可设为 `100`–`150` ms。

4. **`lazy`（懒检测，布尔值）**
   - 设为 `true`（强烈推荐）：只有当这个代理组**正在被流量使用**时，内核才会执行定时健康检查。
   - 如果你建了十几个地区自动组，平时只用了其中 1 个，开启 `lazy: true` 能省下大量无意义的后台测速请求。

5. **`timeout` 与 `max-failed-times`（Mihomo 内核参数）**
   - `timeout: 5000` 表示单次探测超过 5000ms（5 秒）视为失败。
   - `max-failed-times: 3` 表示连续失败达到一定次数才触发切换或重检，降低偶发抖动造成的误切。

---

## 三、`fallback` 故障转移配置详解

假设你手里有一个主力美国节点和一个备用日本节点、新加坡节点，希望平时固定走美国（保持 AI 账号登录态稳定），只有美国节点彻底连不上时才自动切走：

```yaml
proxy-groups:
  - name: AI主力故障转移
    type: fallback
    url: http://www.gstatic.com/generate_204
    interval: 180
    timeout: 5000
    lazy: true
    proxies:
      - 美国 01
      - 美国 02
      - 日本 01
      - 新加坡 01
```

**工作过程**：
1. 只要 `美国 01` 探测正常，就算 `日本 01` 延迟更低，流量也始终只走 `美国 01`。
2. 当 `美国 01` 探测超时/失败，内核自动把流量切到列表中排在下一位的健康节点 `美国 02`。
3. 后续巡检发现 `美国 01` 恢复正常后，内核会自动切回 `美国 01`。

> **提示**：如果你发现 `fallback` 切换不够灵敏，检查是不是 `interval` 设得太长（比如 1800 秒半小时才测一次）。对关键业务组，可以把 `interval` 调整到 `120`–`180` 秒。

---

## 四、进阶组合：`select` 包裹 `url-test` 与 `fallback`

最好的实践不是让规则直接写死到 `url-test`，而是把 `url-test` 和 `fallback` 作为子项，放进一个 `select` 主入口里。这样你既能享受自动化，又保留了随时手动锁定某个具体节点的退路：

```yaml
proxy-groups:
  - name: 节点选择
    type: select
    proxies:
      - 自动选择
      - 故障转移
      - 香港 01
      - 日本 01
      - 美国 01

  - name: 自动选择
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    lazy: true
    proxies:
      - 香港 01
      - 日本 01
      - 新加坡 01

  - name: 故障转移
    type: fallback
    url: http://www.gstatic.com/generate_204
    interval: 180
    lazy: true
    proxies:
      - 美国 01
      - 日本 01
      - 新加坡 01
```

如果搭配 `proxy-providers` 的 `health-check` 使用，还可以在 `provider` 级别统一做健康检查，不必在每个组里重复探测同一批节点：

```yaml
proxy-providers:
  sub-pool:
    type: http
    url: "https://your-subscription-url.example/sub"
    path: ./proxy_providers/sub.yaml
    interval: 86400
    health-check:
      enable: true
      url: http://www.gstatic.com/generate_204
      interval: 300
      lazy: true
      expected-status: 204
```

`expected-status: 204` 是 Mihomo 的实用参数：确保只有真正返回 HTTP 204 的节点才算健康，避免节点返回了 403/502 错误页也被误判成“已连通”。

---

## 五、不同平台的注意事项

- **Windows / macOS（[Clash Verge Rev](/clients/clash-verge-rev/)）**：在界面点击「代理」进入 `自动选择` 组时，你会看到当前自动选中的节点带有一个高亮标记，但不允许像 `select` 组那样随意点选锁定；如需手动固定节点，切回上层 `节点选择` 组选择具体节点即可。
- **Android / iOS**：移动端建议务必保留 `lazy: true`，并将 `interval` 设为 `300`–`600` 秒。部分手机在锁屏后会冻结后台定时任务，亮屏瞬间可能会看到短时的旧延迟缓存，属于正常现象。

---

## 六、常见错误与排查

### 1. 自动选择总是选到“延迟最低但打不开目标网站”的节点
- **原因**：`url` 测试地址（例如 `generate_204`）对该节点是通的，但你实际访问的目标网站（如某些 AI 或流媒体平台）屏蔽了这个节点的 IP 或地区。
- **修复**：不要把所有地区混在一个 `url-test` 里。先按地区拆分成 `美国自动`、`日本自动`、`新加坡自动`，再把特定业务指向支持该地区的组。详见[AI 工具网络访问与分流指南](/ai/network-guide/)。

### 2. 开启 `url-test` 后感觉网页隔几分钟就卡顿一下
- **原因**：`tolerance` 设为 `0` 或未设置，导致两个延迟相近的节点在每次测速时来回切换，不断打断正在进行的连接。
- **修复**：给 `url-test` 加上 `tolerance: 50` 到 `100`；如果是对连接连续性要求极高的任务，直接改用 `fallback`。

### 3. 所有节点探测都失败，`fallback` 无法工作
- **原因**：一是测试 URL 本身在你当前网络或机场环境下无法访问；二是本地系统时间不准导致握手失败。
- **修复**：把测试 URL 换成 `http://www.gstatic.com/generate_204` 或 `https://cp.cloudflare.com/generate_204` 对比测试；并排查[连接类常见问题](/faq/connection/)。

---

## 七、常见问题（FAQ）

**Q1：`url-test` 会把高倍率专线节点也选进去吗？**
会！`url-test` 只看延迟，完全不管流量倍率。如果订阅里有 `3x`、`5x` 的高倍率节点，建议配合 `exclude-filter`（如 `exclude-filter: "(?i)3x|5x|高倍率"`）把它们排除在日常自动选择组之外，避免不知不觉耗光流量。

**Q2：`tolerance` 填多少最合适？**
日常网页浏览推荐 `50`；如果节点大多位于海外且晚高峰波动明显，推荐 `80`–`100`。不建议设成 `0`。

**Q3：为什么在客户端界面里手动点了 `url-test` 组里面的某个节点，过一会儿又变回去了？**
因为 `url-test` 的设计就是由算法接管，下一轮健康检查到达时会重新按延迟覆盖。如果你想固定使用某个节点，应当在上层 `select` 代理组里直接选择该节点。

**Q4：我能不能把 `fallback` 的测试地址改成具体要用的网站？**
不推荐直接填重型网页，尤其是有反爬或频控的站点，频繁定时 GET 请求反而容易把你的节点 IP 弄进风控名单。绝大多数场景用轻量的 `generate_204` 即可。

---

## 延伸阅读

- [Clash 知识库首页](/knowledge/)
- [Clash如何切换节点？节点选择和管理教程](/guide/rules/20-clash-switch-nodes/)
- [Clash如何设置代理组？](/guide/rules/21-clash-proxy-groups/)
- [配置类常见问题](/faq/configuration/)
