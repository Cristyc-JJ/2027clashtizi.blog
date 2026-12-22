---
title: Clash如何设置代理组？
description: 详细讲解 Clash 代理组（proxy-groups）的 5 种核心类型（select、url-test、fallback、load-balance、relay）语法结构、分组嵌套架构、与规则的联动及 YAML 排错指南。
---

# Clash如何设置代理组？

在 Clash 配置里，`proxies:` 存放的是一个个具体节点，而 `proxy-groups:`（代理组）则是把节点组织成“策略单元”的中间层。没有合理的代理组，你的每一条规则都只能写死到某一个节点上，一旦那个节点故障，就得手工改几十行规则。

学会设计代理组后，你可以让「日常浏览」走自动测速组、「AI服务」固定走美国或日本节点、「国内流量」默认直连、「广告」直接拦截，所有切换只需在界面点一下。

---

## 一、代理组的核心结构与最小示例

每个代理组位于顶层 `proxy-groups:` 列表下，必须包含 `name`（组名）和 `type`（类型），以及节点来源（`proxies` 或 `use`）。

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
      - DIRECT
```

**重要提示**：
- `name` 在整个配置中必须唯一，不能重名。
- `proxies:` 里既可以放具体节点名（来自顶层 `proxies:`），也可以放**其他代理组的名称**（嵌套引用），还可以放内置策略 `DIRECT`（直连）和 `REJECT`（拒绝）。
- **禁止循环引用**：如果 A 组里引用了 B 组，B 组里又引用了 A 组，内核加载时会直接报错。

---

## 二、5 种常见代理组类型全面对比

| 类型 (`type`) | 中文含义 | 工作机制 | 典型用途 |
| :--- | :--- | :--- | :--- |
| `select` | 手动选择 | 完全由你在界面手工点选节点或子组 | 「节点选择」「AI服务」「流媒体」「漏网之鱼」等主入口 |
| `url-test` | 自动选择 | 定期测速并自动切换到延迟最低的节点 | 「香港自动」「日本自动」等低延迟优选子组 |
| `fallback` | 故障转移 | 按列表顺序使用第一个健康节点，挂掉后才切下一个 | 对 IP 稳定性要求高于极限延迟的场景 |
| `load-balance` | 负载均衡 | 将并发连接按策略分散到多个节点 | 多线程下载、避免单节点连接数过高（注意会话保持） |
| `relay` | 链式代理 | 流量依次经过多个节点中转（前跳 → 后跳） | 进阶中转/落地组合（注意旧版/新版本兼容性） |

> **关于 `url-test` 与 `fallback` 的深入配置**（如 `tolerance` 容差、`interval`、`lazy` 参数调优），请参阅专题教程：[Clash如何设置自动选择和故障切换？](/guide/rules/22-clash-urltest-fallback/)。

> **关于 `load-balance` 的注意事项**：它支持 `consistent-hashing`（相同目标尽量走同一节点）和 `round-robin`（轮询）两种 `strategy`。涉及登录态、银行、AI 账号的流量**不要**走轮询负载均衡，否则同一网页的不同请求来自不同国家 IP，极易掉登录或触发风控。

---

## 三、推荐的分层代理组架构（适合绝大多数人）

一套清晰、好维护的代理组通常分为三层：

1. **业务策略层（`select`）**：面向用户的入口，直接被 `rules:` 引用，如 `节点选择`、`AI服务`、`流媒体`、`漏网之鱼`。
2. **地区/自动化层（`url-test` / `fallback`）**：按地区或用途聚合节点，减少手动维护。
3. **节点层（`proxies` / `proxy-providers`）**：真实的服务器节点。

下面是一个语法完整、可直接参考的分层 YAML 结构（假设你的节点已经通过 `proxy-providers` 名为 `my-sub` 引入）：

```yaml
proxy-groups:
  # === 第一层：业务入口（供 rules 引用） ===
  - name: 节点选择
    type: select
    proxies:
      - 自动选择
      - 故障转移
      - 香港自动
      - 日本自动
      - 新加坡自动
      - 美国自动
      - DIRECT

  - name: AI服务
    type: select
    proxies:
      - 美国自动
      - 日本自动
      - 新加坡自动
      - 故障转移

  - name: 流媒体
    type: select
    proxies:
      - 新加坡自动
      - 日本自动
      - 香港自动
      - 节点选择

  - name: 漏网之鱼
    type: select
    proxies:
      - 节点选择
      - 自动选择
      - DIRECT

  # === 第二层：自动化与地区分组 ===
  - name: 自动选择
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    use:
      - my-sub

  - name: 故障转移
    type: fallback
    url: http://www.gstatic.com/generate_204
    interval: 300
    use:
      - my-sub

  - name: 香港自动
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    use:
      - my-sub
    filter: "(?i)HK|Hong|香港|港"

  - name: 日本自动
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    use:
      - my-sub
    filter: "(?i)JP|Japan|日本|东京|大阪"

  - name: 新加坡自动
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    use:
      - my-sub
    filter: "(?i)SG|Singapore|新加坡|狮城"

  - name: 美国自动
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    use:
      - my-sub
    filter: "(?i)US|United|美国|洛杉矶|硅谷"

rules:
  - GEOSITE,private,DIRECT
  - GEOSITE,openai,AI服务
  - GEOSITE,netflix,流媒体
  - GEOSITE,youtube,流媒体
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,漏网之鱼
```

### 进阶技巧：利用 `include-all` 简化重复书写

在 Mihomo 内核中，如果你已经在顶层 `proxies:` 里写了所有节点，又不想把几百个节点名再抄一遍进代理组，可以使用 `include-all-proxies: true` 配合 `filter`：

```yaml
proxy-groups:
  - name: 香港优选
    type: url-test
    include-all-proxies: true
    filter: "(?i)HK|Hong|香港"
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
```

如果同时想囊括 `proxy-providers` 里的节点，则使用 `include-all: true`。

---

## 四、控制界面显示：隐藏底层子组与防止空组报错

代理组多了以后，客户端界面可能会显得拥挤。Mihomo 支持两个非常实用的字段：

- `hidden: true`：让该代理组在图形界面中默认隐藏，只作为底层逻辑被上层 `select` 组引用（适合把一堆细碎的地区 `fallback` 组藏起来）。
- `disable-udp: true`：在特定代理组上禁用 UDP 转发，仅适合排查少数节点 UDP 异常时使用，常规组不建议开启。
- **空组保护**：如果某个地区的 `filter` 一个节点都没匹配到（例如订阅里根本没有台湾节点），旧版内核会直接报 `proxy group[台湾自动] has no proxies` 导致整份配置启动失败。建议只保留确定有节点的地区组，或在 Mihomo 中检查正则是否准确。

---

## 五、不同平台与客户端的配置方式差异

- **Windows / macOS（[Clash Verge Rev](/clients/clash-verge-rev/)）**：如果你用的是机场订阅，不要直接去编辑订阅本身生成的 YAML（下次更新会被覆盖）。正确做法是在客户端使用「覆写（Merge / Script）」功能注入或修改自定义 `proxy-groups`，既安全又可随订阅更新自动保留。
- **Android / iOS**：移动端界面空间有限，代理组建议控制在 4–6 个核心业务入口以内。像 `AI服务`、`流媒体` 这类高频组放在列表靠前位置，单手操作更顺手。
- **Linux 命令行 / 软路由**：没有图形界面时，可以通过 `external-controller` 配合 Web 面板（如 Metacubexd、Yacd）实时切换代理组。

---

## 六、常见错误与修复

### 1. 报错 `proxy [...] not found`
- **原因**：代理组的 `proxies:` 里引用了一个不存在的节点名或组名（多半是拼写错误、多了一个空格，或者少了一个表情符号）。
- **修复**：逐字对照顶层 `proxies:` 和其他 `proxy-groups:` 的 `name:` 字段；如果是用 `rules:` 报这个错，检查规则末尾的目标策略名是否和代理组完全一致。

### 2. 报错 `loop is detected in proxy groups`
- **原因**：出现了循环引用（例如 `节点选择` 引用了 `自动选择`，`自动选择` 又引用了 `节点选择`）。
- **修复**：严格遵守“业务层 → 自动/地区层 → 节点层”的单向引用原则。

### 3. 代理组建好了，但好像从来没有流量走过去
- **原因**：忘了在 `rules:` 里把对应域名或规则集指向这个新建的代理组。代理组本身不会主动拦截流量，它只听命于规则。
- **修复**：按[Clash规则模式完整教程：DOMAIN、IP-CIDR和GEO规则](/guide/rules/19-clash-rules-domain-cidr-geo/)添加对应规则，或者直接查看[Clash如何设置指定网站走代理或直连？](/guide/rules/26-clash-custom-site-rules/)。

---

## 七、常见问题（FAQ）

**Q1：所有规则都指向同一个 `节点选择` 组不行吗？为什么还要分那么多组？**
完全可以，轻度用户一个 `节点选择` + 一个 `自动选择` 就够用。拆分 `AI服务`、`流媒体` 的意义在于：不同服务对节点地区和 IP 洁净度要求不同，拆开后可以一次配置、互不干扰，避免为了看美区流媒体而把日常所有网页都切到美国。

**Q2：`url-test` 组里能不能再嵌套 `select` 组？**
技术上可以，但不推荐。自动测速组应该直接指向具体节点，这样延迟测量和故障剔除最准确；嵌套反而会增加调度复杂度，不利于排查问题。

**Q3：代理组名字用中文还是英文更好？**
都可以，现代 Clash / Mihomo 内核完全支持 UTF-8 中文和 Emoji。不过如果你在写规则或跨设备同步脚本，尽量避免使用容易混淆的全角标点，保持命名简洁一致即可。

**Q4：修改完 `proxy-groups` 配置报错怎么办？**
优先检查 YAML 缩进（每层 2 个空格，禁混用 Tab）、冒号后是否有空格、以及是否引用了不存在的节点名。更多排查方法见[配置类常见问题](/faq/configuration/)。

---

## 延伸阅读

- [Clash 知识库首页](/knowledge/)
- [Clash如何切换节点？节点选择和管理教程](/guide/rules/20-clash-switch-nodes/)
- [Clash如何设置自动选择和故障切换？](/guide/rules/22-clash-urltest-fallback/)
- [AI 工具网络访问与分流指南](/ai/network-guide/)
