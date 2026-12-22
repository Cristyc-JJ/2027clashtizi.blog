---
title: Clash DNS设置详解：配置方法与常见问题
description: 深入拆解 Clash / Mihomo DNS 工作流程，对比 Fake-IP 与 Redir-Host 机制，讲解 default-nameserver、nameserver、fallback、nameserver-policy 配置方法及 DNS 泄露与内网解析排查。
---

# Clash DNS设置详解：配置方法与常见问题

在 Clash 生态里，**有一半以上的“节点显示正常但网页打不开”“国内网站打开慢”“公司内网域名解析失败”“海外 IP 查不到真实 CDN”的问题，根源都在 DNS 设置上**。

Clash 自带一个独立的 DNS 模块（默认在配置中的 `dns:` 字段下）。配置得当，它既能防止 DNS 污染与泄露，又能让国内网站拿到最近的本土 CDN、让海外域名交给远端节点解析。下面按“原理 → 可直接用的 YAML → 参数拆解 → 排错”的顺序讲透它。

---

## 一、Clash 的两种核心 DNS 模式：Fake-IP vs Redir-Host

| 对比维度 | `fake-ip`（推荐默认） | `redir-host`（真实 IP） |
| :--- | :--- | :--- |
| 返回给系统什么 IP | 保留网段里的虚拟假 IP（如 `198.18.0.x`） | 经过 DNS 查询得到的真实目标 IP |
| 解析速度与延迟 | **极快**（直接分配假 IP，域名无需先在本地查真实 IP 即可匹配规则） | 较慢（必须等待 DNS 响应返回后才能做 IP 匹配） |
| 防污染与防泄露 | **更好**（海外域名可留到远端节点再解析） | 配置不当容易出现本地查询泄露或拿到污染 IP |
| 兼容注意点 | 极少数依赖真实 IP 校验的内网/游戏/本地工具需要加入 `fake-ip-filter` | 对各类工具兼容性直接，但整体性能与分流体验不如 `fake-ip` |

**日常建议**：桌面端（[Clash Verge Rev](/clients/clash-verge-rev/)）与移动端 Mihomo 内核都**强烈建议优先使用 `enhanced-mode: fake-ip`**。只有在极少数老旧软件与 Fake-IP 冲突时，再把对应域名加入 `fake-ip-filter`，而不是直接退回 `redir-host`。

> **如何理解 Fake-IP？** 当浏览器请求 `www.google.com` 时，Clash 立刻回复一个 `198.18.0.12`，并在内部小本本上记下“198.18.0.12 = www.google.com”。随后浏览器带着数据包访问 `198.18.0.12`，Clash 查小本本还原出真实域名 `www.google.com`，再去匹配 `rules:`。整个过程干净利落，几乎没有等待时间。

---

## 二、一份清晰可用的 Mihomo DNS 配置模板

以下是一份语法规范、注释完整、适合大多数国内宽带环境的 `dns:` 配置（采用安全的加密 DNS 组合）：

```yaml
dns:
  enable: true
  # 监听端口；桌面端若无需其他设备查询可保持关闭或仅监听本地
  listen: 127.0.0.1:1053
  # 是否解析 IPv6 (AAAA 记录)。若本地宽带无 IPv6 或节点不支持，设为 false 更稳
  ipv6: false
  # 默认模式：推荐 fake-ip
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16

  # 尊重规则：让 DNS 查询本身也遵循 rules 中的直连/代理策略（Mihomo 推荐）
  respect-rules: true

  # 用于解析下面加密 DoH/DoT 服务器自身域名的“引导 DNS”（必须是纯 IP）
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29

  # 专门用于解析节点服务器域名的 DNS（推荐国内公共 DNS）
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

  # 默认上游 DNS（通常用于直连域名或常规解析）
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query

  # 按域名分流指定上游 DNS（精准高效，推荐替代旧版粗暴并发）
  nameserver-policy:
    "geosite:cn,private":
      - https://dns.alidns.com/dns-query
      - https://doh.pub/dns-query
    "geosite:geolocation-!cn":
      - https://dns.cloudflare.com/dns-query
      - https://dns.google/dns-query

  # 不返回 Fake-IP，直接返回真实 IP 的例外域名列表
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "*.home.arpa"
    - "localhost.ptlogin2.qq.com"
    - "time.*.com"
    - "ntp.*.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "+.market.xiaomi.com"
```

---

## 三、核心字段逐项拆解

### 1. `default-nameserver`（引导 DNS）
- **作用**：上面写的 `https://dns.alidns.com/dns-query` 本身包含域名 `dns.alidns.com`，内核总得先知道这个域名对应的 IP 才能连接它。
- **硬性要求**：**这里只能填写纯 IP 地址**（如 `223.5.5.5`、`119.29.29.29`），**绝对不能填域名或 DoH URL**，否则会陷入“解析域名需要 DNS，连接 DNS 又需要解析域名”的死锁。

### 2. `proxy-server-nameserver`（节点域名专用 DNS）
- **作用**：机场订阅里的节点服务器地址往往是域名（例如 `node1.example-airport.net`）。如果这些节点域名不小心走到了海外 DNS 或代理本身去解析，就会出现“连节点前要先靠节点解析节点自己”的鸡生蛋问题。
- **建议**：明确指定国内稳定 DNS（如阿里 DoH、腾讯 DoH），确保节点连接永远快速可靠。

### 3. `nameserver` 与 `nameserver-policy`
- 早期 Clash 常用 `nameserver` + `fallback` + `fallback-filter` 的双轨并发机制，但规则较复杂且容易因阈值判断失误导致解析慢。
- 在 **Mihomo** 内核中，使用 **`nameserver-policy`** 配合 `geosite:cn,private` 和 `geosite:geolocation-!cn` 更加直观可控：国内域名永远走国内 DoH 拿到最近 CDN，海外域名走海外 DoH（配合 `respect-rules: true` 甚至可经代理隧道查询，杜绝明文泄露）。

### 4. `fake-ip-filter`（Fake-IP 白名单）
- 某些服务**必须**拿到真实 IP 才能正常工作，例如：
  - 系统联网状态探测（Windows 的 `msftconnecttest.com`、Apple 的 `captive.apple.com`）——若被返回假 IP，系统托盘会误报“无 Internet 访问”。
  - NTP 时间同步域名（`time.*.com`、`ntp.*.com`）。
  - 局域网 mDNS / 私有后缀（`*.lan`、`*.local`）。
  - 部分游戏联机 STUN 打洞域名（`+.stun.*.*`）。
  - 你的公司内网域名（例如 `+.corp.example.com`）。

---

## 四、关于 `dns.ipv6` 与常见 IPv6 坑

很多家庭宽带已经下发了 IPv6 地址，但不少机场节点对 IPv6 转发支持并不完整。
- 如果你开启了 `dns.ipv6: true`，浏览器同时拿到 IPv4 和 IPv6（AAAA 记录）后，往往会优先尝试连接 IPv6；若节点不支持 IPv6，就会白白等待几秒超时后再回退 IPv4，体感上就是“打开网页特别慢”或直接失败。
- **稳妥方案**：除非你明确知道自己的宽带和所有节点都完整支持 IPv6，否则建议保持 `dns.ipv6: false`。

---

## 五、不同平台的 DNS 行为差异

- **Windows**：开启 **TUN 模式** 后，Clash 会接管虚拟网卡上的 DNS 请求（`198.18.0.2` 或类似地址）。若关闭客户端异常退出导致电脑断网，先检查网卡 DNS 设置是否还残留异常值，或运行 `ipconfig /flushdns` 刷新 DNS 缓存。
- **macOS**：修改 DNS 后可通过终端 `dscacheutil -flushcache; sudo killall -HUP mDNSResponder` 刷新系统缓存；使用 Tailscale / 公司 VPN 并存时，注意内网后缀必须加入 `fake-ip-filter` 与 `nameserver-policy`。
- **Android / iOS**：手机在 Wi-Fi 与 4G/5G 蜂窝网络之间切换时，系统底层 DNS 会变化。如果切换网络后突然解析异常，断开并重连一次 Clash 开关通常即可重新绑定。
- **浏览器自身的安全 DNS（DoH）**：Chrome / Edge / Firefox 默认可能开启了自带的“安全 DNS（DNS over HTTPS）”。如果浏览器绕过 Clash 的 DNS 机制直接向某个海外 DoH 发起查询，可能会导致分流规则失效或 Fake-IP 不工作。排查诡异分流问题时，建议暂时关闭浏览器内置 DoH，统一交给 Clash 接管。

---

## 六、常见 DNS 故障与修复

### 1. 浏览器提示 `DNS_PROBE_FINISHED_NXDOMAIN` 或 `ERR_NAME_NOT_RESOLVED`
- **排查顺序**：
  1. 先把 Clash 切到「直连模式」测试，确认本地宽带本身 DNS 是否正常。
  2. 检查 `dns.default-nameserver` 是否填了纯 IP，且本地网络没有屏蔽 DoH/DoT 端口。
  3. 刷新系统 DNS 缓存，或检查 `geodata` 文件（`geosite.dat`）是否损坏缺失。详见[配置类常见问题](/faq/configuration/)。

### 2. 公司内网域名或 NAS 域名连不上
- **原因**：Fake-IP 给内网域名返回了 `198.18.x.x`，或者发往公网公共 DNS 查询导致返回“域名不存在”。
- **修复**：把公司/内网后缀同时加入 `fake-ip-filter`、`nameserver-policy`（指向公司内网 DNS IP）以及 `rules:`（设为 `DIRECT`）。

```yaml
dns:
  fake-ip-filter:
    - "+.corp.internal"
  nameserver-policy:
    "+.corp.internal": "10.0.0.2"
```

### 3. 开启代理后，访问国内淘宝/B 站等网站明显变慢
- **原因**：DNS 解析把国内域名发到了海外 DNS，返回了绕远路的海外 CDN 节点 IP。
- **修复**：确保 `nameserver-policy` 中 `"geosite:cn,private"` 指向国内 DoH（如阿里 `dns.alidns.com` 或腾讯 `doh.pub`），并确认 `rules:` 中国内规则为 `DIRECT`。

---

## 七、常见问题（FAQ）

**Q1：用 DoH（HTTPS）好还是传统 UDP 53 端口 DNS 好？**
DoH 加密传输，能避免明文 DNS 在本地链路被窃听或劫持，推荐用于 `nameserver` 和 `nameserver-policy`。只有 `default-nameserver` 引导字段必须用纯 IP（如 `223.5.5.5`）。

**Q2：开了 `fake-ip` 模式，我在命令行 `ping www.google.com` 为什么返回的是 `198.18.0.x`？**
这是完全正常的！恰恰说明 Clash 的 Fake-IP 模块正在正常工作。你不需要担心它是不是“坏了”。

**Q3：如果我只开「系统代理」不开「TUN 模式」，`dns:` 配置还会生效吗？**
会有很大一部分情况不完全生效：浏览器走 HTTP 代理时，通常直接把域名传给代理端口解析；此时 `fake-ip` 并不会像 TUN 模式那样劫持系统级 DNS 查询。但 `proxy-server-nameserver` 以及需要判断 `GEOIP` / `IP-CIDR` 时的内部 DNS 查询依然会用到 `dns:` 模块。

**Q4：怎么快速验证自己有没有 DNS 泄露？**
可以通过公开的 DNS Leak 检测网站查看：如果访问检测页时，显示的 DNS 出口全是你当前代理节点所在国家/地区（或对应的海外加密 DNS），而没有出现你的本地国内运营商 DNS，就说明防护正常。更多排查见[连接类常见问题](/faq/connection/)。

---

## 延伸阅读

- [Clash 知识库首页](/knowledge/)
- [Clash规则模式完整教程：DOMAIN、IP-CIDR和GEO规则](/guide/rules/19-clash-rules-domain-cidr-geo/)
- [Clash TUN模式是什么？启用条件与故障处理](/guide/rules/25-clash-tun-mode-deep/)
- [Clash如何设置直连、代理与全局分流？](/guide/rules/23-clash-routing-strategies/)
