---
title: Clash如何排查网络连接异常和日志错误？
description: 教你系统阅读 Clash / Mihomo 的 Logs 与 Connections 面板，整理高频日志报错速查字典（timeout、EOF、reset、TLS、DNS、bind 等），建立可复用的排障方法论。
---

# Clash如何排查网络连接异常和日志错误？

在排查任何 Clash 网络问题时，猜来猜去是最慢的办法，**看懂日志（Logs）和连接面板（Connections）才是最快的捷径**。一行准确的内核日志，往往能直接告诉你故障发生在“本地端口”“DNS 解析”“规则分流”“代理握手”还是“远端网站响应”。这篇文章整理了一套可复用的日志阅读方法与高频报错字典，让你下次遇到异常时能自己快速定位根因。

## 一、开启正确级别的日志

Clash / Mihomo 通常提供 5 个日志等级：
- `silent`：完全不输出日志；
- `error`：仅输出严重错误（信息偏少，日常省资源可用）；
- `warning`：输出错误和警告（**日常排查推荐起点**）；
- `info`：输出每条连接的路由去向、规则匹配结果和主要状态（**定位分流与连接失败的最佳等级**）；
- `debug`：输出极详细的 DNS 解析、握手和底层调试信息（**排查 DNS 泄漏和诡异协议错误时临时开启**，排完记得改回）。

在 [Clash Verge Rev](/clients/clash-verge-rev/) 中，可以直接在左侧栏进入「日志（Logs）」页面实时过滤与搜索关键字；若需要命令行排查或导出给技术支持查看，也可以查看软件数据目录下的 `logs/` 文件（**分享日志前务必先遮盖或删除订阅 URL、token、服务器密码等敏感信息**）。

## 二、怎么看懂一条典型的连接日志？

一条典型的 `info` 级连接日志通常包含以下信息：
- **协议与来源**：`[TCP]` 或 `[UDP]`，以及发起请求的本机地址（如 `127.0.0.1:54321`）；
- **目标地址**：你想访问的域名和端口（如 `example.com:443`）；
- **匹配规则**：命中了哪条分流规则（如 `match DomainSuffix(example.com)` 或 `match Match()`）；
- **出口策略与节点**：实际走的是 `DIRECT`、`REJECT`，还是某个具体代理节点（如 `PROXY[Japan-01]`）；
- **结果或错误**：正常建立传输，或者紧跟 `error` 原因。

只要把这 5 个要素拆开看，就能瞬间判断：
1. **有没有看到目标域名**？没看到 = 流量没进 Clash；
2. **规则匹配得对不对**？不该直连的走了 `DIRECT` = 规则或策略组问题；
3. **节点报错是什么**？报错文本直接告诉你网络断开的精确原因。

## 三、高频日志报错速查字典

下面这张表整理了最常遇到的真实日志关键词、本质含义和下一步排查动作：

| 日志关键词 | 含义解释 | 首选排查方向 |
| --- | --- | --- |
| `i/o timeout` / `context deadline exceeded` | 发出连接或等待响应超时，包石沉大海 | 检查本地网络、节点是否离线、防火墙拦截，详见 [节点全部超时](/guide/troubleshooting/28-clash-all-nodes-timeout/) |
| `connection refused` | 目标主机或端口明确拒绝连接 | 本地端口未监听，或远端节点服务已停止/端口变更 |
| `EOF` | 对端在没有返回完整数据时突然关闭连接 | 常见于协议参数不匹配、中间链路干扰或远端主动断连，尝试换节点/换协议 |
| `connection reset by peer` | 连接被对端或中间网络设备强行发 RST 断开 | 常见于 TLS 特征干扰、防火墙重置、或目标网站拒绝当前 IP |
| `TLS handshake timeout` / `tls: ...` | TCP 连通但 TLS 加密握手失败 | 校对系统时间、检查 SNI/证书配置、尝试切换其他线路或协议 |
| `no such host` / `resolve failed` | 域名无法解析出 IP | 检查 DNS 配置、`default-nameserver` 是否可达，详见 [DNS 解析异常排查](/guide/troubleshooting/33-clash-dns-leak-check/) |
| `x509: certificate ...` | HTTPS 证书校验失败（过期/时间不对/被替换） | 同步系统时间；检查公司内网或杀毒软件是否做了 HTTPS 扫描 |
| `bind: address already in use` / `Only one usage of each socket address` | 本地监听端口被占用 | 清理残留进程或改用空闲端口，详见 [端口占用错误](/guide/troubleshooting/36-clash-port-in-use/) |
| `yaml: unmarshal errors` / `invalid config` | 配置文件语法或字段不合法 | 检查缩进、冒号空格、编码及内核版本，详见 [配置文件解析失败](/guide/troubleshooting/30-clash-config-parse-error/) |
| `operation not permitted` / `permission denied` | 权限不足，常见于创建虚拟网卡或监听 53 端口 | 安装并启用服务模式或调整权限，详见 [TUN 启动失败](/guide/troubleshooting/34-clash-tun-start-failed/) |
| `proxy group[...] not found` | 策略组引用了不存在的节点名 | 核对 `proxies` 与 `proxy-groups` 命名是否一致 |
| `network is unreachable` | 操作系统没有通往目标 IP 的路由（常见于 IPv6） | 关闭配置中的 `ipv6: true`，或检查当前网卡是否断网 |

## 四、用「Connections（连接）」面板做交叉验证

相比滚动飞快的纯文本日志，「连接（Connections）」面板更适合排查“**网页半加载、某款 App 死活不走代理、哪个域名拖慢速度**”这类问题：

1. 在面板搜索框输入你要排查的网站主域名（或进程名）。
2. 查看当前活跃连接的数量、上传/下载速率、**规则（Rule）** 和 **链路（Chains）**。
3. 遇到切换节点后网页依然走旧节点的现象，可以点击面板里的“关闭所有连接（Close All Connections）”，强制浏览器重连新节点。
4. 如果发现某个子域名持续卡在 0 字节且规则显示 `DIRECT`，基本可以判定是分流漏网导致加载失败。

## 五、标准 4 步日志排查法（可复用模板）

下次遇到任何说不清的网络异常，直接按这个顺序跑一遍：

1. **清屏降噪**：将日志等级临时调到 `info`，点击“清空日志”，关闭无关后台下载或视频标签页。
2. **单次复现**：只做一次你要测试的动作（例如：刷新那个打不开的网页，或点一次单个节点测速）。
3. **抓第一条报错**：不要被后面几十条连带错误刷屏，**最先出现的那条 `warning`/`error` 往往才是根因**（例如先报 DNS 失败，后面才连带报代理超时）。
4. **最小对照验证**：用「全局（Global）」模式对比「规则（Rule）」模式，或用手机热点对比家庭宽带，迅速锁定故障边界。

## 六、平台日志与命令行辅助差异

- **Windows**：桌面端看 `Logs` 面板最直观；若界面打不开，可在 PowerShell 中直接运行内核配合 `-t` 参数做配置校验（`verge-mihomo.exe -t -f 配置文件路径`），观察标准错误输出。
- **macOS**：除了客户端日志，若涉及权限或辅助工具故障，可在终端或“控制台（Console）”中检索相关进程与服务报错。
- **Linux**：命令行体验最直接，可以用 `journalctl` 查看系统服务日志，也可以用 `curl -v -x http://127.0.0.1:7897 https://example.com` 精准打印从 TCP、TLS 到 HTTP 响应头的每一步耗时与状态。
- **移动端**：手机客户端通常也提供 `Logs` / `记录` 页面，建议先开启日志后再复现一次异常，排完记得关闭 `debug` 级别以免消耗过多内存和电量。

## 七、常见问题（FAQ）

**Q1：日志里偶尔出现一两条 `EOF` 或 `connection reset` 正常吗？**  
完全正常。浏览器主动关闭标签页、长连接空闲超时、或者广告拦截规则直接拒绝请求时，都可能产生零星的 `EOF`/`reset`。只要整体访问流畅，不需要针对偶发单条记录过度焦虑。

**Q2：排查完问题后，日志等级一直保持 `debug` 会有什么影响？**  
`debug` 会产生大量磁盘写入和内存占用，长期开启可能轻微影响性能和 SSD 寿命，还会让日志文件迅速膨胀。排查结束后请调回 `warning` 或 `info`。

**Q3：把日志发给别人帮忙排查时，要注意什么隐私？**  
切勿直接发送完整原始日志截图或未脱敏的 YAML 文件。先隐藏或删除里面的**订阅 URL、token、节点密码、公网真实 IP 以及不想公开的浏览域名**。

如果你希望按症状快速跳转，可以从 [Clash 连接失败完整诊断指南](/guide/troubleshooting/27-clash-connection-failed/)、[连接常见问题](/faq/connection/) 和 [知识库总览](/knowledge/) 查阅全部排障文档。
