---
title: Clash TUN 虚拟网卡模式与终端代理配置完整指南
description: 深入解析 Clash TUN 虚拟网卡架构与系统代理的本质差异，涵盖服务模式原理、跨平台（Windows/macOS/Linux/Android/iOS）路由行为、终端/Git/IDE/Docker 代理配置、PowerShell 与 Bash 命令、12 步排查决策树与常见问答。
---

# TUN 虚拟网卡与终端代理配置完整指南

在日常使用 Clash / Mihomo 系列客户端的过程中，很多开发者与进阶用户都会遇到一个看似矛盾的现象：**浏览器可以顺畅打开海外网站，但终端里的 Git、npm、pip、Cargo、Go，以及 Cursor、Claude Code、VS Code 远程连接或 Telegram 桌面版却提示连接超时。**

出现这种现象的根本原因并不在于节点本身故障，而在于 **“系统代理（System Proxy）”只是一种协商式的应用层配置，而非操作系统底层的强制网络接管**。绝大多数现代浏览器会主动读取操作系统的代理设置，而命令行工具、运行时环境、部分跨平台桌面客户端和 Docker 容器往往会忽略这些设置，直接发起裸 TCP/UDP 连接。

要彻底解决这一问题，工程上有两条清晰路径：

- **全局接管路径**：启用 **TUN 虚拟网卡模式**（配合服务模式或管理员权限），在操作系统网络层创建虚拟接口并接管路由表，让所有支持常规路由的进程与协议（含 UDP）自动进入内核分流引擎；
- **按需定向路径**：保持系统代理，仅在当前终端窗口、指定包管理器、IDE 或容器环境中显式注入代理变量或配置文件，把影响面控制到最小。

本文将从网络协议栈架构出发，系统拆解 TUN 与系统代理的工作机制、跨平台差异、开发者工具链配置、12 步故障排查决策树以及防冲突运维清单，帮助你按场景做出最稳妥的工程选型。

---

## 一、系统代理与 TUN 虚拟网卡：底层架构与流量路径对比

理解什么时候必须开启 TUN、什么时候应当保持系统代理，前提是看清这两种机制在操作系统网络栈中所处的位置。

### 1. 系统代理的工作原理与天然边界

当你在 [Clash Verge Rev](/clients/clash-verge-rev/) 中开启“系统代理”开关时，客户端并不会拦截网卡上的任何数据包，它只是向操作系统写入了一组“建议值”：

- 在 Windows 上，修改当前用户的注册表项（`Internet Settings` 中的 `ProxyEnable`、`ProxyServer` 和 `ProxyOverride`），通知遵循 WinINet 规范的应用把 HTTP/HTTPS 请求发往本地混合端口（例如 `127.0.0.1:7897`）；
- 在 macOS 上，调用 `networksetup` 修改当前活动网络服务的 Web 代理、安全 Web 代理与 SOCKS 代理字段；
- 在 Linux 桌面环境中，写入 GNOME / KDE 的桌面级代理设置，或等待用户手动导出环境变量。

这种方式的优点是轻量、无需提权、不修改内核路由表，退出后对底层网络栈零残留（前提是正常关闭以还原开关）。但它的局限也非常明显：

- **只覆盖“主动配合”的程序**：浏览器会读系统代理，但 Go 编译出的二进制文件、Rust 的 `cargo`、Python 的 `requests`（视环境而定）、`git`、`ssh`、`ping`、`traceroute` 以及许多电子游戏客户端不会自动读取图形界面的代理设置；
- **难以完整接管 UDP 与非 HTTP 流量**：系统代理主要面向 HTTP/HTTPS/SOCKS 应用层请求，对于基于 QUIC/HTTP3、WebRTC、DNS 查询或游戏联机的原生 UDP 流量覆盖能力非常有限；
- **DNS 解析路径割裂**：若应用程序自己向本地路由器或运营商 DNS 发起查询，而没有先通过代理隧道解析，就会出现本地 DNS 污染、海外域名解析成错误 IP、或者分流规则无法拿到真实域名的问题。

### 2. TUN 虚拟网卡的工作原理与数据包流转

TUN（Network Tunnel）是操作系统内核提供的一种 **第三层（网络层，L3）虚拟网络设备**。它像一块“插在系统里的假网卡”，拥有自己的虚拟 IP 地址（例如 `198.18.0.1/30`）和 MTU 参数，但另一端并没有连着物理网线，而是连着用户态的 Clash / Mihomo 内核进程。

当开启 TUN 模式并启用 `auto-route` 后，流量会按照以下链路流转：

1. **应用发起连接**：无论是浏览器、终端里的 `curl`、Git、Cursor 还是后台同步进程，只要它发起 IP 数据包，操作系统都会查询本机路由表；
2. **路由表重定向**：Mihomo 在启动 TUN 时，会向系统路由表写入覆盖默认路由的高优先级条目（通常采用拆分后的 `0.0.0.0/1` 与 `128.0.0.0/1` 策略，而不是粗暴删除你原有的物理网关，这样可以减少断开后的网络瘫痪风险）；
3. **内核态到用户态交付**：符合路由规则的 TCP/UDP/ICMP 数据包被送入 TUN 虚拟网卡，再由驱动（Windows 上通常是 Wintun，macOS 上是 `utun`，Linux 上是 `/dev/net/tun`）转交给 Clash 内核的网络协议栈处理；
4. **DNS 劫持与域名还原**：为了避免分流规则只看到冰冷的 IP 地址，TUN 通常配合 `dns-hijack`（接管发往 53 端口的 DNS 查询）与 `fake-ip` 模式工作。客户端收到域名查询后，立刻返回一个 `198.18.x.x` 范围内的虚拟占位 IP，并在内部记录“占位 IP ↔ 真实域名”的映射；当后续数据包发往该虚拟 IP 时，内核就能瞬间反查出原始域名，从而精准命中域名分流规则；
5. **出站出口防回环**：内核决定直连或走代理节点后，通过 `auto-detect-interface`（自动绑定物理出口网卡，如以太网或 Wi-Fi）把真正的加密连接发往外网，避免数据包再次掉回 TUN 接口形成死循环。

### 3. 核心维度全景对比表

| 对比维度 | 系统代理（System Proxy） | TUN 虚拟网卡模式（TUN Mode） |
| --- | --- | --- |
| 工作层级 | 应用层（L7，依赖 HTTP/SOCKS 协商） | 网络层（L3，内核路由表与虚拟网卡） |
| 权限要求 | 普通用户权限即可开启 | 需要管理员权限或预先安装服务模式 |
| 覆盖范围 | 仅覆盖读取系统代理的软件（主要是浏览器） | 几乎覆盖全部桌面软件、命令行工具、IDE、后台进程 |
| UDP 流量接管 | 支持有限，大量原生 UDP 流量绕过 | 原生支持 UDP 与多种网络层协议 |
| DNS 协同能力 | 依赖应用自身是否将域名交给代理 | 可配合 `dns-hijack` 与 `fake-ip` 实现统一域名还原 |
| 与其他虚拟网卡兼容性 | 极高，很少与 VPN 或虚拟机冲突 | 中等，容易与企业 VPN、WSL2、Hyper-V、Docker 网桥抢路由 |
| 性能与 CPU 开销 | 极低，仅代理目标 HTTP/SOCKS 连接 | 略高，需在内核协议栈中解包与重组数据（视 `stack` 类型而定） |
| 典型推荐场景 | 仅日常网页浏览、低权限办公机、临时排障 | 全栈开发、AI 编程工具、Git/npm/pip 频繁联网、桌面通讯软件 |

如果你同时使用 AI 网页端或 API 工具（如 ChatGPT、Gemini、Claude），建议配合 [AI 网络分流指南](/ai/network-guide/) 做好域名与出口地区的匹配，避免因为 TUN 接管了全局流量却把 AI 请求误分流到受限地区节点。

---

## 二、服务模式（Service Mode）与核心协议栈参数详解

许多初次尝试 TUN 的用户在点击开关时，会遇到“点不动”、“立即弹回关闭”或提示权限不足。这并不是客户端损坏，而是操作系统对底层网络设备的安全保护所致。

### 1. 为什么需要服务模式（Service Mode）

在 Windows、macOS 和 Linux 上，创建一个虚拟网卡、向系统路由表插入高优先级规则、以及接管 53 端口的 DNS 流量，都属于特权操作。如果每次打开客户端都以最高管理员权限运行完整图形界面（GUI），会带来两个严重隐患：

- 图形界面的渲染组件和前端脚本权限过高，存在不必要的安全暴露面；
- 每次开机自启都会触发系统权限弹窗（如 Windows UAC 或 macOS 密码提示），体验非常割裂。

**服务模式（Service Mode）** 的工程思路是“权限分离”：在安装阶段一次性注册一个轻量级的后台系统服务（Windows Service / macOS LaunchDaemon / Linux systemd 服务），该服务仅负责接收前端界面发送的受控指令并拉起、管理特权内核进程。安装完成后，前端 GUI 仍以普通用户身份运行，既能无感开启 TUN，又降低了安全风险。

### 2. 三种 TUN 协议栈（`stack`）选型取舍

在 Mihomo 内核配置中，`tun.stack` 决定了虚拟网卡收到原始 IP 数据包后，用哪一套 TCP/IP 协议栈把它还原为代理内核可处理的连接流。不同栈在性能、兼容性和资源占用上差异明显：

- **`system`（系统协议栈）**：直接复用操作系统内核现成的 TCP/IP 协议栈。吞吐性能高、CPU 占用相对较低，适合长时间高频传输或大文件下载场景。缺点是在部分开启了严格防火墙、杀毒软件或企业终端防护（EDR）的 Windows 机器上，更容易被安全策略拦截或触发奇怪的回环异常。
- **`gvisor`（用户态协议栈）**：完全在用户态运行一套独立的 TCP/IP 协议栈，不依赖宿主机的某些内核网络钩子。它的最大优势是 **跨平台一致性强、兼容性稳**，能绕过不少防火墙与驱动冲突；代价是在极高并发或大吞吐下 CPU 消耗会略高于 `system`。
- **`mixed`（混合协议栈）**：目前较多客户端默认的折中方案——通常由 `system` 栈处理 TCP 连接以获得更好的吞吐表现，由 `gvisor` 栈处理 UDP 连接以避开宿主机对 UDP 转发的兼容隐患。当你不确定该选哪个时，优先使用 `mixed`；如果遇到诡异的 TCP 断流或防火墙拦截，再切换为 `gvisor` 做对照测试。

### 3. 关键 TUN YAML 字段释义与防踩坑建议

在排查高级路由问题时，你需要认识以下几组核心字段（具体配置位置可在客户端覆写或配置文件中查看）：

```yaml
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  strict-route: false
  dns-hijack:
    - any:53
    - tcp://any:53
  route-exclude-address:
    - 192.168.0.0/16
    - 10.0.0.0/8
    - 172.16.0.0/12
```

- **`auto-route`**：自动向系统写入覆盖默认出口的路由条目。关闭后虽然虚拟网卡还在，但系统默认流量不会流经它，需要你自己手动维护路由规则（通常仅限极少数高级玩家）；
- **`auto-detect-interface`**：自动探测真实的物理出站网卡，防止代理内核自己的连接再次被路由进 TUN 形成死循环。如果你的机器同时插着网线、连着 Wi-Fi 又开着虚拟机桥接，自动探测偶尔会选错接口，必要时需手动指定 `interface-name`；
- **`strict-route`**：严格路由模式。开启后能更彻底地防止部分系统组件（尤其是 Windows 上的某些多宿主 DNS 查询）绕过 TUN 造成泄漏，但副作用非常典型：**可能导致局域网共享、打印机、内网 SSH、投屏以及 WSL2/虚拟机通信异常**。日常开发若非必须，建议保持关闭，或在确认需要防泄漏的同时配好排除网段；
- **`dns-hijack`**：劫持发往 53 端口的 DNS 请求并送入 Clash 内置 DNS 模块。同时保留 `any:53` 与 `tcp://any:53` 可以覆盖 UDP 与 TCP 两种查询通道；
- **`route-exclude-address`**：把局域网私有地址段或公司内网 VPN 网段排除在 TUN 路由之外，避免内网系统、NAS 或远程桌面被错误接管。

> **关于配置变更的建议**：如果你修改了 `stack` 或 `strict-route` 后仍不确定是否生效，可以结合 [配置类常见问题](/faq/configuration/) 检查是否存在全局覆写（Merge / Override）覆盖了你的字段。

---

## 三、五大操作系统下的 TUN 与路由行为差异

同一份配置在 Windows、macOS、Linux、Android 和 iOS 上的底层实现完全不同，这也是为什么很多教程在一台电脑上有效、换个系统却立刻翻车。

### 1. Windows（10 / 11）

Windows 下的 Clash Verge Rev 与 Mihomo 内核普遍依赖 **Wintun** 驱动创建轻量级虚拟网卡。排障时需要重点关注三个平台特性：

- **网络配置文件类型与防火墙**：Wintun 接口创建后，Windows 防火墙有时会将其归类为“公用网络（Public）”，默认阻止入站与部分跨接口通信。若开启 `strict-route` 或局域网访问异常，请检查防火墙是否放行了内核进程（如 `verge-mihomo.exe`）；
- **虚拟化与多网卡叠加**：如果本机安装了 Docker Desktop、WSL2、Hyper-V、VMware 或 VirtualBox，系统内会同时存在多块虚拟网桥。当 TUN 启用 `auto-route` 时，容易与虚拟机网段发生重叠或默认跃点数（Metric）竞争；
- **休眠唤醒与驱动卡死**：从睡眠或合盖唤醒后，物理网卡切换或 Wi-Fi 重连有时会导致 `auto-detect-interface` 仍绑定旧接口，或者 Wintun 会话僵死。此时单纯点“重连节点”无效，通常需要开关一次 TUN 或重启服务模式。

### 2. macOS

macOS 通过系统原生 `utun` 设备提供三层隧道能力，配合提权 Helper（LaunchDaemon）修改路由表。macOS 环境下最容易忽略的差异包括：

- **多 DNS 解析器协同**：macOS 并不只依赖 `/etc/resolv.conf`，而是由 `mDNSResponder` 与 `scutil --dns` 管理多组按域名分区的解析器。如果开启 TUN 后部分域名解析异常，务必用 `scutil --dns` 查看真实生效的 DNS 列表；
- **iCloud 专用代理与安全软件冲突**：同时开启系统级“专用代理（Private Relay）”或某些企业零信任客户端时，两者会争夺默认出站与 DNS 控制权，表现通常是网页时快时慢或证书握手中断；
- **局域网发现与隔空投送（AirDrop）**：若开启了过于激进的严格路由且未排除本地链路与局域网段，局域网设备发现、打印、投屏以及跨设备通用剪贴板可能会受到干扰。

### 3. Linux（桌面版与无头服务器）

Linux 下 TUN 依赖内核模块 `/dev/net/tun` 以及路由策略工具（`iproute2`、`nftables` 或 `iptables`）。它的典型差异在于发行版碎片化：

- **53 端口占用问题**：Ubuntu、Fedora 等主流发行版默认运行 `systemd-resolved`，监听在 `127.0.0.53:53`。如果 Clash 配置也强行监听 `0.0.0.0:53`，就会直接报错端口冲突导致启动失败。常见做法是让 Clash 的 DNS 监听高端口（如 `1053`），仅依靠 `dns-hijack` 转发流量，或在确认理解后果的前提下调整 `systemd-resolved`；
- **NetworkManager 与策略路由冲突**：部分桌面环境下 NetworkManager 会定期刷新接口路由，导致 TUN 注入的规则被覆盖或残留；
- **无桌面环境与权限分配**：在纯命令行服务器或极简发行版中，不一定要安装图形界面服务模式，可通过 `systemd` 单元或 `setcap cap_net_admin,cap_net_bind_service+ep` 为 Mihomo 二进制授予最小必要网络权限。

### 4. Android

Android 平台受限于系统安全模型，几乎所有代理客户端都必须通过系统的 **VpnService** 接口实现类似 TUN 的全局接管能力：

- **单槽位互斥**：Android 同一时间只允许一个基于 `VpnService` 的应用处于激活状态。如果你同时启用了企业 VPN、广告拦截器或第二个代理软件，后开启的一方会直接顶掉前者；
- **分应用代理（Per-App Proxy）**：这是移动端非常有用的特性，你可以把银行、政务、本地生活与国内办公软件排除在隧道之外，从源头降低风控和网络异常；
- **后台省电策略**：厂商定制系统（后台杀进程机制）经常在锁屏后回收隧道服务，需要把客户端加入电池优化白名单并锁定后台任务。

### 5. iOS

iOS 通过 Apple 的 **Network Extension（NEPacketTunnelProvider）** 提供隧道能力，特点是稳定但约束严格：

- **严格的内存上限**：系统对 Network Extension 扩展进程有极低的内存配额。如果导入了过于庞大的规则集（Rule Providers）、启用了过重的脚本或过多并发连接，扩展进程会被系统静默强杀，表现为图标突然消失、所有连接瞬间断开；
- **按需连接（On-Demand）与 Wi-Fi 切换**：在蜂窝网络与 Wi-Fi 之间切换时，隧道需要重新握手。若发现切换后短暂断流，通常需要检查按需规则配置或关闭冲突的“无线局域网助理”类功能。

---

## 四、开发者实战：不开启 TUN 时的终端、Git、IDE 与 Docker 代理配置

如果你在公司受限电脑上没有管理员权限、或者本机常驻企业 VPN 不便开启全局 TUN，完全可以通过“按工具注入代理”的方式高效工作。以下所有示例均以本地混合端口 `7897` 为例——请先在客户端设置页核对你自己的真实监听端口号，切勿盲目照搬。

### 1. Windows PowerShell 与 CMD 会话级代理

在 Windows PowerShell 中，为当前终端窗口临时注入代理变量：

```powershell
# 临时开启当前 PowerShell 会话代理（端口请按客户端实际值修改）
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
$env:ALL_PROXY="socks5h://127.0.0.1:7897"
$env:NO_PROXY="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"

# 验证当前会话代理是否生效（查看环境变量）
Get-ChildItem Env:*PROXY*

# 用完后清除当前窗口代理变量
Remove-Item Env:HTTP_PROXY,Env:HTTPS_PROXY,Env:ALL_PROXY,Env:NO_PROXY -ErrorAction SilentlyContinue
```

> 提示：`socks5h://` 中的字母 `h` 表示“让代理端负责解析域名”，能有效避免本地 DNS 解析出错或泄漏。此外，PowerShell 设置 `$env:` 仅对当前窗口及其启动的子进程生效，关掉窗口自动失效，安全且不会污染系统环境。

如果使用传统命令提示符（CMD），语法如下：

```cmd
set HTTP_PROXY=http://127.0.0.1:7897
set HTTPS_PROXY=http://127.0.0.1:7897
set NO_PROXY=localhost,127.0.0.1,::1
```

如果你经常需要手动开关，可以在 PowerShell 配置文件（`$PROFILE`）中定义两个轻量函数 `proxy-on` 和 `proxy-off`：

```powershell
function proxy-on {
    param([int]$Port = 7897)
    $env:HTTP_PROXY  = "http://127.0.0.1:$Port"
    $env:HTTPS_PROXY = "http://127.0.0.1:$Port"
    $env:ALL_PROXY   = "socks5h://127.0.0.1:$Port"
    $env:NO_PROXY    = "localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
    Write-Host "终端代理已开启 -> 127.0.0.1:$Port" -ForegroundColor Green
}

function proxy-off {
    Remove-Item Env:HTTP_PROXY,Env:HTTPS_PROXY,Env:ALL_PROXY,Env:NO_PROXY -ErrorAction SilentlyContinue
    Write-Host "终端代理已关闭" -ForegroundColor Yellow
}
```

### 2. macOS / Linux / Git Bash 会话级代理

在 Bash 或 Zsh 中，同时设置大小写环境变量（部分老旧 CLI 工具只识别小写 `http_proxy`，现代工具多识别大写或两者兼顾）：

```bash
# 临时开启当前 Shell 代理
export http_proxy="http://127.0.0.1:7897"
export https_proxy="http://127.0.0.1:7897"
export HTTP_PROXY="http://127.0.0.1:7897"
export HTTPS_PROXY="http://127.0.0.1:7897"
export all_proxy="socks5h://127.0.0.1:7897"
export ALL_PROXY="socks5h://127.0.0.1:7897"
export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
export NO_PROXY="$no_proxy"

# 验证当前环境变量
env | grep -i proxy

# 清除当前 Shell 代理
unset http_proxy https_proxy HTTP_PROXY HTTPS_PROXY all_proxy ALL_PROXY no_proxy NO_PROXY
```

### 3. Git（HTTPS 与 SSH 协议分开处理）

很多开发者困惑：明明 `export HTTP_PROXY` 了，`git clone git@github.com:...` 依然超时。原因在于 **`HTTP_PROXY` 环境变量只对 HTTPS 协议的 Git 仓库有效，SSH 协议走的是 `ssh` 客户端，不读取 HTTP 代理环境变量**。

针对 HTTPS 仓库（如 `https://github.com/...`）：

```bash
# 全局设置 Git HTTP/HTTPS 代理
git config --global http.proxy http://127.0.0.1:7897
git config --global https.proxy http://127.0.0.1:7897

# 如果只想针对 GitHub 走代理，避免影响公司内网 GitLab
git config --global http.https://github.com.proxy http://127.0.0.1:7897

# 取消全局代理
git config --global --unset http.proxy
git config --global --unset https.proxy
```

针对 SSH 仓库（如 `git@github.com:...`），可在 `~/.ssh/config` 中通过 `ProxyCommand` 走本地 SOCKS5 端口：

```text
Host github.com
  HostName ssh.github.com
  Port 443
  User git
  ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p
```

（在 Windows 上使用 Git Bash 时，可用自带的 `connect.exe` 替代 `nc`，例如 `ProxyCommand connect -S 127.0.0.1:7897 %h %p`；使用 `ssh.github.com` 的 443 端口还能绕开部分网络对 22 端口的封锁。）

### 4. 包管理器：npm / pnpm / yarn、pip / uv、Go 与 Cargo

不同语言的包管理器对环境变量的尊重程度不同：

- **npm / pnpm / yarn**：通常会读取 `HTTP_PROXY`/`HTTPS_PROXY`，也可显式配置（注意不要长期指向已关闭的端口，否则会报连接拒绝）：
  ```bash
  npm config set proxy http://127.0.0.1:7897
  npm config set https-proxy http://127.0.0.1:7897
  # 恢复直连
  npm config delete proxy
  npm config delete https-proxy
  ```
- **pip / uv**：直接继承当前终端的 `HTTP_PROXY`、`HTTPS_PROXY` 和 `NO_PROXY`。如果出现证书异常或只希望单次走代理，可以使用 `pip install --proxy http://127.0.0.1:7897 <package>`；
- **Go**：`go get` / `go mod download` 会遵循 `HTTPS_PROXY` 与 `NO_PROXY`。国内开发若已配置 `GOPROXY` 镜像，建议把镜像域名加入 `NO_PROXY`，避免不必要的绕行；
- **Cargo（Rust）**：通常支持 `HTTPS_PROXY`，但若出现旧版 HTTP/2 复用异常，可在 `~/.cargo/config.toml` 的 `[http]` 段显式配置 `proxy = "127.0.0.1:7897"` 或切换多路复用设置。

### 5. IDE 与 AI 编程工具（VS Code、Cursor、JetBrains、CLI Agent）

现代 IDE 普遍由前端界面、语言服务进程和内置终端三部分组成，常常出现“扩展市场能打开，但内置 AI 补全或终端连不上”的割裂情况：

- **VS Code / Cursor**：可在设置中搜索 `http.proxy`，填入 `http://127.0.0.1:7897`，同时检查 `http.proxySupport`（通常设为 `override` 或 `on`）。但需要注意：AI 对话插件、独立后台进程以及部分流式 SSE 连接在非 TUN 模式下仍可能忽略 `http.proxy`，若你频繁使用 Cursor、Claude Code 或其他 CLI 类 AI 工具，**开启 TUN 模式通常是排障成本最低、一致性最好的方案**；
- **JetBrains（IntelliJ / PyCharm / GoLand 等）**：在 `Settings → Appearance & Behavior → System Settings → HTTP Proxy` 中选择手动代理，填入 `127.0.0.1` 与对应端口，并在下方 `No proxy for` 中加上内网地址与 `localhost, 127.0.0.1`；
- **CLI 类 AI 编程工具**：在启动终端先执行前文的 `proxy-on` / `export` 命令，再在同一会话中启动工具；如果工具通过守护进程常驻后台，修改环境变量后必须完全退出并重启该守护进程。

### 6. Docker 与 WSL2 网络代理要点

Docker 镜像拉取（`docker pull`）是由后台 **Docker Daemon** 执行的，而不是由你在终端敲下 `docker` 命令的客户端进程执行的。因此，**只在终端里 `export HTTP_PROXY` 对 `docker pull` 无效**。

- **Docker Desktop（Windows / macOS）**：最省心的方式是在 Docker Desktop 的 `Settings → Resources → Proxies` 中开启手动代理，填写本机代理地址（在 Linux 容器或虚拟化桥接语境下，宿主机回环通常不是 `127.0.0.1`，而需使用 Docker Desktop 自动映射或开启客户端的“允许局域网连接 / Allow LAN”并使用 `host.docker.internal:7897`）；
- **Linux Docker Engine**：需为 `dockerd` 配置 systemd drop-in 文件（例如 `/etc/systemd/system/docker.service.d/http-proxy.conf`），写入 `HTTP_PROXY`、`HTTPS_PROXY` 和 `NO_PROXY` 后执行 `systemctl daemon-reload && systemctl restart docker`；
- **WSL2（Windows 子系统）**：在传统的 NAT 模式下，WSL2 内部与 Windows 宿主机的网络栈隔离，WSL2 里的 `127.0.0.1` 指向的是 Linux 子系统自己，而不是 Windows 上的 Clash。若不想升级到较新的 **mirrored（镜像网络）模式**，就需要：
  1. 在 Clash 中开启“允许局域网（Allow LAN）”；
  2. 在 Windows 防火墙放行混合端口入站；
  3. 在 WSL2 中获取宿主机网关 IP 并导出为代理地址（注意防范公用网络风险，不要在公共 Wi-Fi 下长期裸开允许局域网）。

---

## 五、TUN 模式故障排查 12 步决策树

当开启 TUN 模式后出现“开关弹回”、“全网断流”、“部分软件异常”或“局域网失联”时，请严格按从底层权限到上层应用的顺序逐项排除，不要跳步盲目重装系统。

1. **检查服务模式是否已安装并处于运行状态**
   - 在客户端设置页确认 Service Mode 状态图标正常。若未安装或显示异常，先卸载服务、完全退出客户端、以管理员身份启动一次后再重新安装服务模式。
2. **确认没有第二个代理、VPN 或安全隧道正在运行**
   - 检查托盘与任务管理器，彻底退出其他 Clash 分支、v2rayN、公司 VPN、游戏加速器及远程组网软件。两块虚拟网卡同时争抢默认路由，几乎必然导致断流或间歇性丢包。
3. **验证当前节点在“系统代理”模式下是否本身可用**
   - 先临时关闭 TUN，仅开系统代理测试浏览器能否访问目标站点。如果系统代理也不通，说明问题出在节点、订阅、系统时间或套餐状态，应转向 [节点无法连接排查指南](/knowledge/troubleshooting/connection-failed/)。
4. **切换 TUN 协议栈（`stack`）做对照测试**
   - 如果当前是 `system` 栈却出现连接秒断或网页加载不全，立即切换为 `gvisor` 或 `mixed` 栈并重启内核观察变化。
5. **检查 `auto-detect-interface` 是否选中了错误网卡**
   - 多网卡环境（有线 + Wi-Fi + 虚拟网桥）下，查看客户端日志中 TUN 绑定的是哪块接口。如果错绑了未联网的虚拟网卡，所有代理出站都会石沉大海。
6. **排查 `strict-route` 是否切断了局域网与内网通信**
   - 若开启 TUN 后打印机、NAS、公司内网页面、局域网 SSH 或 WSL2 突然无法访问，第一时间关闭 `strict-route` 并把 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12` 加入 `route-exclude-address`。
7. **检查防火墙与杀毒软件是否拦截了虚拟网卡或内核进程**
   - 特别留意 Windows 防火墙公用网络规则及第三方安全软件的“网络防护/驱动程序拦截”。将客户端主程序与 Mihomo 内核进程加入白名单测试。
8. **核查 DNS 接管与 53 端口冲突**
   - 打开客户端日志检索 `dns`、`53`、`bind`、`permission denied`。在 Linux 上重点检查 `systemd-resolved` 是否占用了 53 端口；在 Windows 上检查是否有本地 DNS 代理软件冲突。
9. **排查 IPv6 双栈泄漏或无 IPv6 出口导致超时**
   - 如果本地网络没有可用的公网 IPv6，但 DNS 返回了 AAAA 记录，或者开启了 TUN IPv6 接管却未正确配置路由，某些应用会优先尝试 IPv6 并长时间卡在超时阶段。可先在调试时验证关闭 IPv6 接管后是否恢复。
10. **验证国内办公软件与特定应用的兼容异常**
    - 部分银行安全控件、企业微信、钉钉、会议软件或反作弊组件会检测虚拟网卡或拒绝代理出口。可通过 `PROCESS-NAME`（进程名规则）或域名规则将其精准设为 `DIRECT`，或将对应进程/网段排除在隧道之外。
11. **检查睡眠唤醒或切换 Wi-Fi 后的路由残留**
    - 笔记本合盖唤醒或切换网络热点后，先关闭 TUN 等待 3 秒，再重新开启，触发内核重新探测物理出口网卡与重建路由表。
12. **读取内核实时日志并定位精确报错阶段**
    - 将日志级别切为 `info` 或 `debug`，复现一次失败请求，看它究竟是卡在 DNS 解析、规则匹配、建立到节点的连接，还是目标站点拒绝响应。如果是订阅配置本身报错，请前往 [订阅更新与 YAML 报错排查](/knowledge/troubleshooting/subscription-error/)。

---

## 六、预防性配置与日常运维检查清单

为了避免每次重启电脑、更新软件或出差连酒店 Wi-Fi 后重新踩坑，建议按下面三段清单养成习惯：

### 开启 TUN 之前
- 确认只有一个代理软件在运行，公司 VPN 与游戏加速器已退出；
- 确认服务模式已正常安装，内核版本保持在较新的稳定版；
- 检查 `route-exclude-address` 是否已经包含常用内网与开发网段；
- 先在系统代理模式下确认当前订阅和主力节点是通的，避免叠加排查变量。

### 切换网络环境之后（如公司 ↔ 家庭 ↔ 手机热点）
- 若发现网页瞬间打不开，优先查看是否弹出 Captive Portal（酒店/机场/校园网认证页）。**登录认证页面前请先临时关闭 TUN 和系统代理**，否则认证跳转常被劫持失败；
- 切换有线与无线网络后，如果出现延迟正常但无流量，开关一次 TUN 刷新出口接口绑定。

### 退出客户端或卸载之前
- 正常退出客户端，不要习惯性用任务管理器强制杀掉进程，确保系统代理与临时路由能够干净回滚；
- 如果准备卸载客户端，**务必先在设置中关闭 TUN、关闭系统代理，并卸载服务模式**，再执行卸载程序，防止残留虚拟网卡或失效服务影响后续网络。

---

## 七、常见深度问答（FAQ）

### 1. 开启 TUN 模式会明显增加延迟或大幅消耗电量吗？
在现代电脑和手机上，正常使用 TUN 模式对日常网页浏览与开发请求的延迟增量通常极小，因为核心转发逻辑跑在本地。但相对于仅接管浏览器的系统代理，TUN 确实需要接管全部匹配路由的数据包并维护虚拟网卡协议栈（尤其是使用 `gvisor` 处理高并发大流量传输时），在老旧设备或长时间持续满带宽下载场景下，CPU 占用与笔记本续航消耗会略高于系统代理。

### 2. 开启 TUN 之后，还需要同时打开“系统代理”开关吗？
通常 **不需要**，且不建议在排障阶段同时盲目叠加。TUN 模式已经在网络层接管了流量，绝大多数应用无需再依赖系统代理；只有极少数情况下，某些软件或脚本显式只检测系统代理注册表开关时，才会考虑并存。常规做法是二选一：**开发者日常首选 TUN；仅浏览器使用或低权限环境首选系统代理**。更多对比说明可查看 [连接类常见问题](/faq/connection/) 与 [配置类常见问题](/faq/configuration/)。

### 3. 为什么开启 TUN 后，微信、钉钉或企业会议软件出现卡顿甚至掉线？
国内即时通讯与音视频会议软件往往使用大量直连 UDP、私有长连接或内网穿透探测机制，如果被误送进海外节点，或者经过了不适合实时音视频的 `fake-ip` / `strict-route` 流程，就容易出现语音断续、文件传输慢或登录风控。解决方法很简单：确保国内 IP 与域名规则处于最新状态、关闭不必要的 `strict-route`，必要时按进程名将对应客户端设为直连（`DIRECT`）。

### 4. 开启 TUN 后，局域网设备（NAS、打印机、投屏）或 SSH 内网连不上了怎么办？
首先确认是否开启了 `strict-route`，关闭它往往能立刻恢复；其次检查 `route-exclude-address` 是否已完整覆盖你的局域网段（如 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`）；最后确认配置文件中针对私有 IP（`GEOIP,private` 或 `IP-CIDR`）的规则确实指向 `DIRECT` 且位于靠前位置。

### 5. 只想让终端走代理，不想开 TUN，最容易踩的坑是什么？
最常见的三个坑是：第一，端口号抄错（不同客户端或不同版本默认混合端口可能是 `7890`、`7897` 或自定义端口，必须以软件界面为准）；第二，忘记配置 `NO_PROXY`，导致本地开发服务 `localhost:3000`、`127.0.0.1:8080` 或公司内网 API 也被送进代理端口导致报错；第三，把 `HTTP_PROXY` 环境变量写进了永久系统环境，结果某天没开 Clash，整个终端里的 Git、npm、pip 全部罢工。

### 6. 为什么我在终端里设好了 `HTTP_PROXY`，`ping google.com` 还是不通？
这是完全正常的现象。`ping` 使用的是网络层的 **ICMP 协议**，根本不会读取应用层的 `HTTP_PROXY` 或 `HTTPS_PROXY` 环境变量。判断代理是否生效，请使用 `curl -I https://www.google.com` 或 `Invoke-WebRequest` 这类真正走 HTTP/HTTPS 协议的命令，而不要用 `ping` 作为测试依据。

### 7. 公司电脑开启 TUN 或同时连着公司内网 VPN 会冲突吗？
绝大多数企业 VPN 本身也会创建虚拟网卡并接管默认路由或内网路由，因此 **与 Clash TUN 同时开启极易发生路由覆盖、DNS 争夺甚至触发公司终端安全告警**。在需要接入企业 VPN 的设备上，应先遵循公司信息安全规范；若仅需合法访问开发文档与海外依赖，优先确认是否能使用最小范围的按需配置，且切勿在受控办公设备上绕过安全策略。

---

## 延伸阅读

- [Clash Verge Rev 下载、安装与基础配置指南](/clients/clash-verge-rev/)
- [Clash 新手入门完整路线图](/guide/)
- [Clash 节点无法连接与超时怎么办？12 步系统排查清单](/knowledge/troubleshooting/connection-failed/)
- [订阅更新失败与 YAML 报错排查指南](/knowledge/troubleshooting/subscription-error/)
- [AI 工具分流与地区风控建议](/ai/network-guide/)
- [连接类 FAQ](/faq/connection/) · [配置类 FAQ](/faq/configuration/) · [订阅类 FAQ](/faq/subscription/)
