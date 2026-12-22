---
title: Clash配置文件是什么？YAML结构、字段和常见写法
description: 拆解Clash与Mihomo配置文件的YAML语法规则、核心顶层字段（mixed-port、dns、proxies、proxy-groups、rules）、可验证示例以及缩进报错排查方法。
---

# Clash配置文件是什么？YAML结构、字段和常见写法

**直接回答**：Clash 配置文件是一份以 `.yaml` 或 `.yml` 结尾的纯文本说明文件，用来告诉 Clash/Mihomo 内核“监听哪个端口、怎么解析 DNS、有哪些代理节点、怎么分组调度，以及每条网络请求分别走直连、拦截还是代理”。导入订阅链接后，客户端本质上就是从远端下载并保存了这样一份 YAML 文件。

新手平时不需要从零手写整份配置，但只要能看懂它的五大结构块，就能在 1 分钟内定位“导入报错”“规则不生效”“某网站被误代理”等绝大多数配置问题。

## 一、工作原理：YAML 语法的 4 条铁律

Clash 和 Mihomo 使用严格的 YAML 解析器，哪怕多一个 Tab 或少一个空格，整份配置都会加载失败。记住这 4 条铁律即可避开 90% 的语法坑：

1. **只用空格缩进，禁止 Tab**：通常每层级缩进 2 个半角空格，同一个层级的键必须左对齐。
2. **冒号后必须有半角空格**：写成 `mode: rule` 才合法；写成 `mode:rule` 或用了中文冒号 `：` 会直接报错。
3. **短横线 `- ` 表示数组项**：`proxies`、`proxy-groups`、`rules` 下的每一项都以 `- `（短横线加空格）开头。
4. **包含特殊字符的字符串加引号**：如果节点名包含 `:`、`#`、`@`、`[`、`]` 或以数字/布尔值样式出现，用双引号包裹，例如 `"HK | 节点-01"`。

## 二、准备条件与编辑工具

如果你想查看或局部修改 Clash 配置文件，建议先准备：

- 一款支持 YAML 语法高亮的纯文本编辑器（如 VS Code），**不要**用 Windows 记事本的中文标点混输，更不要用 Word。
- 已安装基于 Mihomo 内核的客户端（如 [Clash Verge Rev](/clients/clash-verge-rev/)），用于加载与检验配置文件。
- **改前先备份**：修改机场订阅原文会在下次更新订阅时被覆盖。更推荐用客户端的 **Merge（扩展配置）** 功能做增量覆盖，详见 [Clash Verge Rev 2027 完整教程](/guide/basics/04-clash-verge-rev-guide/)。

## 三、核心 YAML 结构的五大模块详解

一份完整的 Clash/Mihomo 配置文件通常由五个核心部分组成：

| 顶层字段 | 作用 | 是否常见必填 |
| --- | --- | --- |
| 基础运行参数 | 定义混合端口、运行模式、日志等级、局域网共享、IPv6 等 | 推荐填写 |
| `dns` | 控制 DNS 监听、Fake-IP/Redir-Host 模式、上游 DNS 服务器 | 强烈建议（TUN 必备） |
| `proxies` | 列出全部代理节点的协议、地址、端口与加密参数 | 必填（除非用 `proxy-providers`） |
| `proxy-groups` | 把节点组织为手动选择、自动测速或故障转移策略组 | 必填 |
| `rules` | 自上而下逐条匹配请求，决定流量去向 | 必填（末尾建议带 `MATCH`） |

### 1. 基础运行参数写法

```yaml
mixed-port: 7897         # HTTP + SOCKS5 混合监听端口（新版客户端常用 7897）
allow-lan: false         # 是否允许局域网内其他设备连入本机代理
mode: rule               # 运行模式：rule（规则）、global（全局）、direct（直连）
log-level: info          # 日志等级：silent / error / warning / info / debug
ipv6: false              # 若本地宽带无稳定 IPv6，建议保持 false
external-controller: 127.0.0.1:9090
```

- `mixed-port` 可以替代旧配置里分开写的 `port` 和 `socks-port`，更简洁。
- `log-level: debug` 仅在排错时临时开启，平时用 `info` 或 `warning` 即可。

### 2. DNS 模块常见写法

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
```

- `default-nameserver` 必须是纯 IP，用来解析后面 DoH/DoT 域名（例如 `dns.alidns.com` 本身的 IP）。
- `fake-ip-filter` 用于排除局域网域名或部分依赖真实 IP 校验的本地服务。

### 3. `proxies`（代理节点）常见写法

这里展示一个标准的 Shadowsocks 占位符节点与 Mihomo 支持的 VLESS Reality 占位符节点写法：

```yaml
proxies:
  - name: "示例-SS节点"
    type: ss
    server: ss-example.invalid
    port: 443
    cipher: aes-256-gcm
    password: "replace-with-real-password"
    udp: true

  - name: "示例-VLESS节点"
    type: vless
    server: vless-example.invalid
    port: 443
    uuid: 00000000-0000-0000-0000-000000000000
    network: tcp
    tls: true
    udp: true
    flow: xtls-rprx-vision
    servername: example.com
    reality-opts:
      public-key: REPLACE_WITH_REAL_PUBLIC_KEY
      short-id: 0123abcd
    client-fingerprint: chrome
```

注意：**VLESS 等新协议仅在 Mihomo 内核受支持**，在已归档的原版 `Dreamacro/Clash` 内核中会直接报错。两者区别详见 [Clash和Mihomo有什么区别？](/guide/basics/03-clash-vs-mihomo/)。

### 4. `proxy-groups`（策略组）常见写法

常见策略组类型有 4 种：

- `select`：手动选择某个节点或子策略组。
- `url-test`：定时对组内节点做 HTTP 探测并自动选出延迟最低者。
- `fallback`：按列表顺序使用第一个可用节点，故障时自动顺延。
- `load-balance`：在多个节点间分散请求（不适合所有需要固定 IP 的登录场景）。

```yaml
proxy-groups:
  - name: "PROXY"
    type: select
    proxies:
      - "自动优选"
      - "示例-SS节点"
      - "示例-VLESS节点"
      - DIRECT

  - name: "自动优选"
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    proxies:
      - "示例-SS节点"
      - "示例-VLESS节点"
```

### 5. `rules`（分流规则）常见写法

规则是**从上到下顺序匹配，命中第一条后立即停止**，因此越具体的规则越要写在前面，泛用兜底规则 `MATCH` 必须放在最后一行。

```yaml
rules:
  # 精确域名与域名后缀
  - DOMAIN,example.internal,DIRECT
  - DOMAIN-SUFFIX,cn,DIRECT
  - DOMAIN-SUFFIX,github.com,PROXY
  # 域名关键词
  - DOMAIN-KEYWORD,google,PROXY
  # IP 网段（no-resolve 可避免为匹配 IP 额外触发一次 DNS 解析）
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - GEOIP,CN,DIRECT,no-resolve
  # 兜底规则：放在最后
  - MATCH,PROXY
```

想了解规则模式、全局模式、直连模式如何与这套 `rules` 联动，见 [全局、规则、直连模式对比](/guide/basics/08-clash-modes-difference/)。

## 四、如何用命令行快速校验 YAML 是否合法

当你手动改过配置文件后，不一定要盲目打开客户端试错，可以直接用 Mihomo 内核的 `-t` 参数做语法检查（把文件名替换成你的实际路径）：

```bash
# macOS / Linux / Git Bash 使用 Mihomo 内核测试配置语法
./verge-mihomo -t -f ./config.yaml
```

```powershell
# Windows PowerShell 使用内核测试配置语法（路径以实际安装目录为准）
& "C:\Program Files\Clash Verge\verge-mihomo.exe" -t -f "$PWD\config.yaml"
```

如果返回 `test is successful`，说明结构、缩进与引用关系（比如规则指向的策略组名称）均通过校验；若报错，终端会精确指出行号或字段名。

## 五、不同操作系统下的配置文件路径差异

| 平台 | 常见配置文件存放位置 / 入口 | 注意事项 |
| --- | --- | --- |
| Windows | Clash Verge Rev 界面右键订阅 → “打开文件”（通常位于用户目录 `.config/clash-verge/profiles/`） | 尽量不要在软件运行中用编辑器强行覆写原文件 |
| macOS | `~/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev/profiles/` | 访达中按 `Cmd + Shift + G` 粘贴路径直达 |
| Android | 客户端内 **配置 → 点击配置右上角编辑 / 导出** | 手机小屏不建议直接手改长 YAML，可在电脑校验后导入 |
| iOS | Stash / Shadowrocket 内置编辑或 iCloud 同步目录 | Stash 兼容大部分 Clash YAML，但部分最新 Mihomo 字段需确认支持版本 |

更多平台兼容问题可查看 [平台与客户端 FAQ](/faq/platform/)。

## 六、真实场景：两段最常用的局部改写

- **场景 1：把某个误走代理的国内办公域名改为直连**
  在 Clash Verge Rev 的“全局扩展配置（Merge）”中使用 `prepend-rules` 添加：
  `- DOMAIN-SUFFIX,your-company.com,DIRECT`
- **场景 2：让部分 AI 或海外开发站点固定走指定策略组**
  确保 `proxy-groups` 中存在该组名后，在规则顶部加入：
  `- DOMAIN-SUFFIX,openai.com,PROXY`
  （务必确认组名大小写与原配置完全一致。）

## 七、常见配置错误与修复方法

1. **错误：`yaml: line XX: mapping values are not allowed in this context`**
   - 原因：冒号后漏了空格、缩进多了一格或少了一格，或节点名称包含未加引号的冒号。
   - 修复：定位到报错行及前一行，检查缩进空格数是否为偶数且对齐，将特殊字符值用双引号包裹。
2. **错误：`proxy group[PROXY]: proxy [XXX] not found`**
   - 原因：策略组里引用了一个不存在的节点名或子组名（常见于手动删除节点后没同步改 `proxy-groups`）。
   - 修复：核对 `proxies` 与 `proxy-groups` 中的名称，确保一字不差。
3. **错误：`rules` 里新加的规则不生效**
   - 原因：规则被放到了 `MATCH,PROXY` 后面，或者前面已经有一条更宽泛的规则提前命中了。
   - 修复：把自定义规则挪到 `rules` 靠前位置（或放进 `prepend-rules`），并在客户端 **连接** 页面核对实际命中行。
4. **错误：`unsupported proxy type`**
   - 原因：当前运行的内核不支持该节点协议（例如用旧版 Clash Core 读取了 VLESS/Hysteria2）。
   - 修复：切换为基于 Mihomo 内核的现代客户端，参考 [配置排错 FAQ](/faq/configuration/)。

## 八、常见问题解答（FAQ）

### Q1：自己写的规则放在 `MATCH` 后面会生效吗？
不会。`MATCH` 是兜底规则，它会无条件匹配所有还没命中的请求。写在 `MATCH` 之后的任何规则永远不会被执行。

### Q2：订阅里的 `geoip` 规则提示数据库缺失怎么办？
确保客户端能够正常下载 GeoIP/GeoSite 数据库文件（或在设置里开启定期更新）。在 Mihomo 环境下，也可检查网络是否临时无法访问 GitHub Release 资源。

### Q3：为什么 `config.yaml` 里直接改了 `mixed-port`，重启后又变回去了？
大多数 GUI 客户端会在启动内核时用自身“设置”面板里的端口值动态覆写该字段。修改端口应该在客户端图形界面的 **设置** 里改，而不是只改单个订阅文件。

### Q4：小白改坏了配置文件怎么办？
只要没有删掉订阅链接，直接回到客户端 **订阅** 页点击“更新”，或者重新导入一份订阅即可恢复到初始可用状态。详见 [Clash订阅链接完整教程](/guide/basics/06-clash-subscription-link/)。

## 延伸阅读

- 订阅与配置获取：[Clash订阅链接是什么？获取、导入和更新完整教程](/guide/basics/06-clash-subscription-link/)
- 节点与计费解释：[Clash节点是什么？节点信息、延迟、倍率与流量解释](/guide/basics/07-clash-nodes-multiplier/)
- 知识库目录：[Clash 知识库](/knowledge/)
