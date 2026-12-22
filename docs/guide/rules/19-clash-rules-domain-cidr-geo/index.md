---
title: Clash规则模式完整教程：DOMAIN、IP-CIDR和GEO规则
description: 深入解析 Clash / Mihomo 规则引擎的匹配顺序、核心语法与常见参数，涵盖 DOMAIN、DOMAIN-SUFFIX、DOMAIN-KEYWORD、IP-CIDR、GEOIP、GEOSITE、RULE-SET、no-resolve 及各平台调试技巧。
---

# Clash规则模式完整教程：DOMAIN、IP-CIDR和GEO规则

规则模式（Rule Mode）是 Clash 与 Mihomo（Clash.Meta）内核最核心的流量调度能力。理解规则怎么写、按什么顺序执行、为什么某条规则“写了却没生效”，能让你把代理用得既省流量又稳定。

如果你还不确定日常应该选哪种运行模式，可以先阅读[Clash如何设置直连、代理与全局分流？](/guide/rules/23-clash-routing-strategies/)；如果想直接给某个网站单独指定代理或直连，可跳转[Clash如何设置指定网站走代理或直连？](/guide/rules/26-clash-custom-site-rules/)。

---

## 一、规则引擎的执行逻辑：自上而下，首次命中即止

在 Clash 中，`rules:` 是一个有序列表。每当一个连接请求进入内核时，Clash 会从第一条规则开始逐行比对，**一旦某条规则命中，就立即按该规则指定的策略（节点、代理组、`DIRECT` 或 `REJECT`）处理连接，不再继续检查后续规则**。

因此，写规则必须遵循一个铁律：**越具体的规则放越前面，越宽泛的规则放越后面，兜底规则 `MATCH` 永远放在最后一行。**

```yaml
rules:
  # 1. 精确域名规则放在最前，优先级最高
  - DOMAIN,api.example.com,DIRECT
  # 2. 域名后缀规则覆盖主域名与全部子域名
  - DOMAIN-SUFFIX,example.com,节点选择
  # 3. 关键字规则范围较广，尽量靠后
  - DOMAIN-KEYWORD,example,自动选择
  # 4. IP 段与地理数据库规则（注意 no-resolve）
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - GEOIP,CN,DIRECT,no-resolve
  # 5. 兜底规则必须放在末尾，没有匹配到任何规则的流量走这里
  - MATCH,漏网之鱼
```

如果把 `MATCH,漏网之鱼` 不小心写在前面，或者把 `DOMAIN-SUFFIX,google.com,REJECT` 放在了 `DOMAIN-SUFFIX,google.com,节点选择` 之前，后面的规则就会变成永远不会执行的“死规则”。

---

## 二、域名类规则详解：DOMAIN、DOMAIN-SUFFIX 与 DOMAIN-KEYWORD

域名类规则只检查目标主机名（域名），匹配速度快，且**不会触发额外 DNS 解析**，是日常编写分流规则的首选。

### 1. `DOMAIN`（精确域名匹配）

只匹配完全一致的域名，不包含任何子域名。

- 示例：`- DOMAIN,www.github.com,节点选择`
- 命中：`www.github.com`
- 不命中：`github.com`、`api.github.com`、`gist.github.com`

**适用场景**：同一个主域名下，某个子域名要走直连（例如企业内网 SSO 或静态资源 CDN），其余子域名要走代理。

### 2. `DOMAIN-SUFFIX`（域名后缀匹配）

匹配指定域名本身及其所有子域名。

- 示例：`- DOMAIN-SUFFIX,openai.com,AI服务`
- 命中：`openai.com`、`chat.openai.com`、`api.openai.com`
- 不命中：`notopenai.com`（因为 Clash 会按域名边界匹配，而不是简单字符串结尾判断）

**适用场景**：绝大多数网站分流。一个现代网站往往同时加载主站、图片 CDN、鉴权 API 等多个子域名，用 `DOMAIN-SUFFIX` 能一次覆盖。

### 3. `DOMAIN-KEYWORD`（域名关键字匹配）

只要域名中任意位置包含该关键字即命中。

- 示例：`- DOMAIN-KEYWORD,youtube,流媒体`
- 命中：`www.youtube.com`、`youtubei.googleapis.com`、`my-youtube-proxy.net`

**风险提示**：关键字太短非常容易误伤。例如写 `DOMAIN-KEYWORD,ai,AI服务` 会把 `mail.qq.com`、`baidu.com`、`taobao.com` 里偶然包含 `ai` 的国内站点全部送进代理组。**能用 `DOMAIN-SUFFIX` 解决的，尽量不要用 `DOMAIN-KEYWORD`。**

### 4. Mihomo 扩展：DOMAIN-REGEX 与域名通配符

在 Mihomo 内核中，还支持 `DOMAIN-REGEX` 进行正则匹配，适合处理规律复杂但不想写几十行的场景：

```yaml
rules:
  - DOMAIN-REGEX,^r[0-9]+---sn-.*\.googlevideo\.com$,流媒体
```

---

## 三、IP 类规则与 `no-resolve` 的关键作用

当请求的目标直接是 IP 地址（例如某些游戏客户端、SSH、PT 下载），或者前面的域名规则全部未命中时，就需要用到 IP 类规则。

### 1. `IP-CIDR` 与 `IP-CIDR6`

按 CIDR 网段匹配目标 IPv4 或 IPv6 地址：

```yaml
rules:
  # 局域网私有地址段直连
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  # IPv6 本地链路与私有地址
  - IP-CIDR6,::1/128,DIRECT,no-resolve
  - IP-CIDR6,fe80::/10,DIRECT,no-resolve
  - IP-CIDR6,fc00::/7,DIRECT,no-resolve
```

### 2. 什么是 `no-resolve`？为什么几乎都要加它？

假设一个请求的目标是 `www.example.com`（域名，还不是 IP）。当 Clash 逐行扫描到一条**没有加 `no-resolve`** 的 `IP-CIDR` 或 `GEOIP` 规则时，为了判断这个域名到底属不属于该 IP 段，内核会被迫先向 DNS 发起一次解析拿到真实 IP，然后再做规则判断。

这会带来三个明显问题：

1. **增加延迟**：本来只需要域名匹配后直接交给远端代理解析的海外域名，被本地强行先做了一次 DNS 查询。
2. **DNS 泄露风险**：海外域名如果在本地用明文或国内 DNS 解析，可能会暴露访问意图，还容易拿到被污染的假 IP。
3. **误分流**：污染 IP 可能恰巧落在国内网段，导致本该走代理的站点被 `GEOIP,CN,DIRECT` 错误地送去直连。

加上 `no-resolve` 后，如果请求只有域名还没有解析出 IP，Clash 会直接跳过这条规则继续往下匹配；只有当请求本来就是 IP 连接，或者 DNS 已经返回了真实 IP 时，这条规则才会真正生效。

---

## 四、GEO 规则：`GEOIP`、`GEOSITE` 与 `RULE-SET`

手动一条条维护几千个域名是不现实的，因此 Clash 生态广泛使用地理数据库和远程规则集。

### 1. `GEOIP`

基于 MaxMind MMDB 或 GeoIP2 数据库（常见文件名 `Country.mmdb` 或 `geoip.dat`）判断目标 IP 所属国家或地区代码（ISO 3166-1 两位字母，如 `CN`、`US`、`JP`）。

```yaml
rules:
  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT,no-resolve
```

### 2. `GEOSITE`（Mihomo / Clash.Meta 特性）

基于 `geosite.dat` 域名分类库，把成千上万个域名按类别打包，例如 `cn`、`private`、`openai`、`google`、`netflix`、`apple`、`microsoft`、`geolocation-!cn`（非中国常见站点）。

```yaml
rules:
  - GEOSITE,private,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOSITE,openai,AI服务
  - GEOSITE,geolocation-!cn,节点选择
```

**注意**：部分旧版开源 Clash 内核不支持 `GEOSITE`，如果导入后报错 `rule type GEOSITE not supported`，说明客户端内核过旧，建议在 [Clash Verge Rev](/clients/clash-verge-rev/) 中切换为最新的 Mihomo 内核。

### 3. `RULE-SET`（配合 `rule-providers` 动态更新）

当机场订阅或开源规则仓库提供在线规则集时，可以通过 `rule-providers` 定时拉取并缓存到本地，`rules:` 中只需一行 `RULE-SET` 即可引用。

```yaml
rule-providers:
  direct-list:
    type: http
    behavior: domain
    url: "https://example.com/rules/direct.yaml"
    path: ./ruleset/direct.yaml
    interval: 86400

  proxy-list:
    type: http
    behavior: domain
    url: "https://example.com/rules/proxy.yaml"
    path: ./ruleset/proxy.yaml
    interval: 86400

  cncidr:
    type: http
    behavior: ipcidr
    url: "https://example.com/rules/cncidr.yaml"
    path: ./ruleset/cncidr.yaml
    interval: 86400

rules:
  - RULE-SET,direct-list,DIRECT
  - RULE-SET,proxy-list,节点选择
  - RULE-SET,cncidr,DIRECT,no-resolve
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,漏网之鱼
```

`behavior` 分为三种常见类型：`domain`（纯域名列表）、`ipcidr`（纯 IP 段列表）和 `classical`（混合写法，语法与 `rules:` 相同）。如果是 `ipcidr` 类型的 `RULE-SET`，同样建议在后面加上 `,no-resolve`。

---

## 五、常用规则类型速查表

| 规则类型 | 匹配对象 | 触发 DNS 解析 | 典型示例 |
| :--- | :--- | :--- | :--- |
| `DOMAIN` | 完整域名 | 否 | `DOMAIN,www.example.com,DIRECT` |
| `DOMAIN-SUFFIX` | 域名及其子域名 | 否 | `DOMAIN-SUFFIX,github.com,节点选择` |
| `DOMAIN-KEYWORD` | 域名包含关键字 | 否 | `DOMAIN-KEYWORD,google,节点选择` |
| `DOMAIN-REGEX` | 域名正则（Mihomo） | 否 | `DOMAIN-REGEX,^api\..*\.com$,节点选择` |
| `IP-CIDR` | IPv4 地址段 | 加 `no-resolve` 则否 | `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` |
| `IP-CIDR6` | IPv6 地址段 | 加 `no-resolve` 则否 | `IP-CIDR6,fc00::/7,DIRECT,no-resolve` |
| `GEOIP` | IP 归属国家/地区 | 加 `no-resolve` 则否 | `GEOIP,CN,DIRECT,no-resolve` |
| `GEOSITE` | 内置域名分类库 | 否 | `GEOSITE,cn,DIRECT` |
| `RULE-SET` | 外部规则集合 | 视 `behavior` 而定 | `RULE-SET,cncidr,DIRECT,no-resolve` |
| `DST-PORT` | 目标端口号 | 否 | `DST-PORT,22,DIRECT` |
| `PROCESS-NAME` | 发起连接的进程名 | 否 | `PROCESS-NAME,curl.exe,节点选择` |
| `MATCH` | 兜底全部未命中流量 | 否 | `MATCH,漏网之鱼` |

关于 `PROCESS-NAME` 的**系统差异**：

- **Windows**：填写带后缀的可执行文件名，例如 `PROCESS-NAME,chrome.exe,节点选择`（区分平台大小写规则较宽松，但建议保持原名）。
- **macOS / Linux**：不带 `.exe`，例如 `PROCESS-NAME,curl,节点选择` 或 `PROCESS-NAME,Google Chrome Helper,节点选择`。
- **Android / iOS**：手机端一般不使用 `PROCESS-NAME`，Android 在客户端中常通过应用分流（按包名 `com.xxx.yyy`）实现。
- **前提条件**：桌面端仅在开启 **TUN 模式**（详见[Clash TUN模式是什么？启用条件与故障处理](/guide/rules/25-clash-tun-mode-deep/)）时才能准确捕获进程名；仅开系统代理时，很多流量来源进程会显示为系统服务而非原始应用。

---

## 六、常见错误与排查方法

### 1. 规则写了不生效，流量还是走了错误节点

**排查步骤**：
1. 打开客户端的「连接（Connections）」页面，刷新目标网页，搜索该域名。
2. 查看「规则（Rule）」一列，确认它**实际命中了哪一条规则**。绝大多数情况都是前面有一条更早的 `DOMAIN-SUFFIX`、`GEOSITE` 或 `RULE-SET` 提前截胡了。
3. 将你的自定义规则移到冲突规则之前；如果使用订阅托管，不要直接改订阅原文件（更新会被覆盖），而应使用客户端的「覆写（Merge / Prepend Rules）」功能将规则插入顶部。

### 2. YAML 缩进或逗号错误导致配置加载失败

Clash 配置对 YAML 语法非常敏感：
- 列表项 `- ` 后面**必须有一个空格**。
- 规则内部使用英文逗号 `,` 分隔，**逗号前后不要有多余空格**，更不要混用中文逗号 `，`。
- 代理组名称必须与 `proxy-groups:` 中定义的 `name:` 完全一致（包括表情符号和空格）。

如果报错无法解析，可以参考[配置类常见问题](/faq/configuration/)逐项核对缩进与引号。

### 3. 开启规则模式后国内网站变慢或打不开

常见原因是 `GEOIP,CN,DIRECT` 没有生效、DNS 把国内域名解析成了海外 CDN IP，或者你使用的 GeoIP 数据库长期未更新。可参考[Clash DNS设置详解：配置方法与常见问题](/guide/rules/24-clash-dns-settings/)检查 `nameserver` 与 `nameserver-policy`。

---

## 七、常见问题（FAQ）

**Q1：规则数量越多越好吗？会不会拖慢网速？**
不会明显拖慢吞吐量，但几万条低效的 `DOMAIN-KEYWORD` 或大量正则规则会增加首包匹配耗时和内存占用。日常使用几组维护良好的 `GEOSITE` / `RULE-SET` 加上少量个人精确规则即可，既清爽又好排查。

**Q2：为什么 `GEOIP,CN` 放在 `DOMAIN-SUFFIX` 后面还是漏掉了部分海外 IP？**
有些国内应用内置了海外统计或推送接口，或者域名本身解析到了海外节点，它们不会命中 `CN`。这属于正常现象，最终会交由末尾的 `MATCH` 兜底规则处理。

**Q3：`REJECT` 和 `REJECT-DROP` 有什么区别？**
`REJECT` 会直接断开或返回拒绝响应（常见于去广告规则）；在 Mihomo 内核中，`REJECT-DROP` 会静默丢弃数据包（类似黑洞），适合屏蔽部分不断高频重试的遥测域名。

**Q4：修改完 `rules:` 后需要重启电脑吗？**
不需要。保存或重新应用配置后，内核会热重载规则。若旧网页仍按老节点走，通常是因为浏览器复用了已建立的长连接（Keep-Alive / HTTP/3 QUIC），在「连接」面板手动关闭对应旧连接或刷新页面即可。

---

## 延伸阅读

- [Clash 知识库首页](/knowledge/)
- [Clash如何设置代理组？](/guide/rules/21-clash-proxy-groups/)
- [Clash如何设置指定网站走代理或直连？](/guide/rules/26-clash-custom-site-rules/)
- [AI 工具网络访问与分流指南](/ai/network-guide/)
