---
title: Clash DNS泄漏或域名解析异常如何排查？
description: 深入讲解 Clash DNS 泄漏的检测方法、域名解析超时与 Fake-IP 冲突原因，系统拆解 redir-host 与 fake-ip、nameserver 与 fallback、DoH/DoT 配置及跨平台修复步骤。
---

# Clash DNS泄漏或域名解析异常如何排查？

域名解析（DNS）是代理链路里最容易被低估却最常出故障的环节。配置得当，网页秒开且隐私干净；配置失误，轻则出现**访问海外网站却暴露国内运营商 DNS（DNS 泄漏）**、网页半加载或定位漂移，重则引发**域名解析超时、死循环、甚至连国内站点和本地局域网地址都打不开**。本文将从检测方法、原理根因到具体配置思路，完整拆解排查流程。

## 一、先分清两类不同的 DNS 问题

开始调整配置之前，先明确你遇到的是哪一种情况：

1. **DNS 泄漏（Privacy / 分流问题）**：网页能正常打开，但通过专业 DNS 检测网站查询时，返回的解析服务器归属地是国内本地运营商（而不是你代理出口所在地区），意味着目标域名可能经由了不期望的明文或国内 DNS。
2. **域名解析异常（连通性问题）**：日志出现 `resolve failed`、`no such host`、`lookup ... i/o timeout`，浏览器报 `DNS_PROBE_FINISHED_NXDOMAIN`，或者国内/局域网域名解析出奇怪的 `198.18.x.x` 地址后无法连通。

## 二、常见根因分析

### 1. 明文 DNS 遭遇劫持或污染
如果在 `nameserver` 中填写了海外公共 DNS 的纯 UDP 53 端口（如未加密的 `8.8.8.8` 或 `1.1.1.1`），在国内直连环境下发出的查询极大概率会被劫持或直接丢包，导致解析结果错误或超时。

### 2. `enhanced-mode` 模式特性误解（`fake-ip` vs `redir-host`）
- **`fake-ip` 模式**（推荐默认值）：Clash 会立刻返回一个保留网段地址（如 `198.18.0.x`）给系统，真正需要访问时再由内核把域名交给远端代理节点解析。响应快、能有效防止绝大多数海外域名泄漏，但需要正确维护 `fake-ip-filter`（否则局域网域名、部分游戏或 NTP 对时服务可能会异常）。
- **`redir-host` 模式**：先在本地真实解析出 IP 再匹配规则，如果缺少准确的 `nameserver-policy` 或 `fallback` 分流，更容易在海外域名上产生 DNS 泄漏或被污染。

### 3. 浏览器或操作系统绕过了 Clash DNS
即使 Clash 的 DNS 配置完全正确，如果浏览器开启了**内置安全 DNS（DoH）**、或者系统开启了 **IPv6 DNS**、又或者只用了「系统代理」却期望接管非代理应用的系统级 DNS 请求，都会导致查询直接发向外部，从而在检测页上出现“泄漏”。

### 4. `nameserver` 与 `default-nameserver` 循环依赖
当你的 `nameserver` 写的是域名形式的加密 DNS（如 `https://dns.alidns.com/dns-query`）时，Clash 必须先用纯 IP 形式的 `default-nameserver` 把 DNS 服务器域名解析出来。如果 `default-nameserver` 填错或不可达，整个 DNS 模块会立刻死锁，所有域名都无法解析。

### 5. `fallback` 与规则策略失衡
在旧式配置中，`nameserver` 和 `fallback` 会同时并发请求；若 `fallback-filter` 设置不当（如 `geoip` 数据库过期或缺失），海外域名的真实解析结果可能被国内 DNS 的响应覆盖，造成访问缓慢、CDN 调度错误或 DNS 泄漏。

## 三、有序排查与修复步骤

### 第一步：用科学方法检测是否真的存在 DNS 泄漏
1. 确保 Clash 已开启对应模式并选中目标节点。
2. 在浏览器无痕窗口中访问主流的 DNS 泄漏检测页面（例如 `ipleak.net` 或 `dnsleaktest.com`），执行标准或扩展测试。
3. 观察返回的 DNS 服务器列表：**如果海外代理出口正常（如日本/新加坡/美国），而 DNS 列表中出现国内省市宽带运营商的解析 IP**，即存在泄漏；若全部位于代理节点所在地区或与远端解析服务商一致，通常属于正常状态。

### 第二步：排查浏览器与系统层面的旁路 DNS
- **关闭浏览器内置安全 DNS**：在 Chrome/Edge 设置的“隐私和安全 -> 安全”中，检查“使用安全 DNS”是否被强制指向了国内或第三方 DoH。排查时建议先关闭或保持交由系统解析。
- **检查 IPv6 DNS 泄漏**：如果本地宽带分配了 IPv6 DNS，而 Clash 未正确接管 IPv6 流量，系统可能直接通过 IPv6 发送 DNS 查询。可在 Clash 配置中尝试设置 `ipv6: false` 后重新检测。
- **确认流量接管方式**：仅开启「系统代理」时，HTTP/HTTPS 代理请求会把域名直接发给 Clash，但其他不走系统代理的软件或系统命令仍会使用系统 DNS。如需全局收口 DNS，应配合正确配置的 [TUN 模式](/guide/troubleshooting/34-clash-tun-start-failed/) 并启用 `dns-hijack`。

### 第三步：检查核心 DNS 配置结构
在你的 Clash / Mihomo 配置（或覆写片段）中，逐项核查以下关键字段：

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
  fake-ip-filter:
    - '*.lan'
    - '*.local'
    - '+.msftconnecttest.com'
    - '+.msftncsi.com'
    - 'localhost.ptlogin2.qq.com'
```

核查要点：
1. `default-nameserver` **必须是纯 IP**，用于 bootstrap 解析后续的 DoH/DoT 域名。
2. `proxy-server-nameserver` 专门用于解析**代理节点本身的入口域名**，防止节点域名解析绕远或死循环。
3. 使用 `fake-ip` 模式时，务必通过 `fake-ip-filter` 排除局域网、Windows 网络连通性检测和本机认证域名。
4. 若你希望国内域名走国内 DNS、海外域名走代理端加密 DNS，现代 Mihomo 内核更推荐使用 `respect-rules: true` 配合 `nameserver-policy` 进行精确分流，而不是依赖容易混淆的旧式写法。

### 第四步：清理本地与内核 DNS 缓存
修改完配置并重载内核后，必须清理旧缓存再测：
- **Windows**：`ipconfig /flushdns`
- **macOS**：`sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`
- **Linux**：根据系统服务执行 `resolvectl flush-caches` 或重启 `systemd-resolved`。
- 同时在浏览器地址栏访问 `chrome://net-internals/#dns` 点击 `Clear host cache`。

### 第五步：排查特定软件出现 `198.18.x.x` 无法连接
如果开启 `fake-ip` 后某个特定桌面软件、游戏或开发工具无法连接，通常是因为该软件直接拿走了假 IP 并缓存下来，或者需要真实 IP。将该软件涉及的域名添加到 `fake-ip-filter` 中即可恢复正常。

## 四、不同操作系统的 DNS 特点

- **Windows**：多网卡环境下（如同时有 Wi-Fi、以太网、虚拟机网卡、VPN 虚拟网卡），Windows 10/11 可能启用 SMHNR（智能多宿主名称解析）同时向多个网卡发 DNS 请求，增加泄漏概率；开启 TUN 模式并配置好 `dns-hijack` 通常能显著缓解。
- **macOS**：检查“系统设置 -> 网络 -> DNS”中是否手动写死了某些第三方地址；如果使用了 iCloud 专用代理，它可能会干扰本地 DNS 测试结果。
- **Linux**：常见痛点是 `systemd-resolved` 默认占用 `127.0.0.53:53`，导致 Clash 的 `dns.listen: 0.0.0.0:53` 绑定失败。排查时可将 Clash 的 DNS 监听端口改为 `1053`（如 `listen: 0.0.0.0:1053`），避免与系统服务冲突。
- **移动端**：Android 9+ 的“私人 DNS（Private DNS）”如果手动填了外部域名，可能会与客户端内置 DNS 冲突甚至导致所有网页断连，使用 Clash 时建议将系统私人 DNS 设为“关闭”或“自动”。

## 五、预防 DNS 问题的实用原则

1. **优先保留机场或主流客户端的默认安全 DNS 模板**，不要随意在网上复制来源不明、年份久远的老旧 DNS 配置段。
2. **用加密 DNS（DoH/DoT）替代明文 UDP 53**，能大幅减少宽带/公共 Wi-Fi 的劫持与误解析。
3. **每次改 DNS 都要同步检查日志**：开启 `info` 或 `debug` 级日志，看清真实解析记录。

## 六、常见问题（FAQ）

**Q1：国内网站解析到国内运营商 DNS 算 DNS 泄漏吗？**  
不算。合理的分流策略本身就应该让国内域名（`DIRECT`）走国内 DNS，以获得最快的 CDN 接入速度；真正的 DNS 泄漏指的是你希望走代理的海外域名被交给了本地运营商 DNS 解析。

**Q2：开启 `fake-ip` 会影响正常下载或内网 NAS 访问吗？**  
只要把 `*.lan`、`*.local` 以及内网私有域名加入 `fake-ip-filter`，局域网 NAS 和打印共享就不会受影响；常规 HTTP/HTTPS 下载也不会受影响。

**Q3：日志里出现 `dns resolve failed: context deadline exceeded` 怎么办？**  
说明配置的某条 `nameserver` 在当前网络下超时不可达。检查是否误填了直连无法访问的海外明文 DNS（如 `8.8.8.8`），并将其替换为国内可达的加密 DNS 或正确配置分流规则。

如需进一步定位配置文件或连接日志报错，可查阅 [Clash 提示配置文件解析失败怎么办](/guide/troubleshooting/30-clash-config-parse-error/) 和 [Clash 如何排查网络连接异常和日志错误](/guide/troubleshooting/38-clash-log-diagnostics/)。
