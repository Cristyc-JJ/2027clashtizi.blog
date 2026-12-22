---
title: Clash TUN模式是什么？启用条件与故障处理
description: 全面讲解 Clash TUN 模式（虚拟网卡）的工作原理、与系统代理的核心区别、Windows / macOS / Linux 启用条件、YAML 参数解析、常见断网冲突与排错指南。
---

# Clash TUN模式是什么？启用条件与故障处理

很多人在用 Clash 时都遇到过这样的困惑：浏览器明明能正常打开 Google 了，但**终端里的 `git clone` / `curl` / `pip` 依旧超时、某些桌面软件或 AI 客户端连不上、游戏更新器死活走不了代理**。

解决这类“部分程序不听系统代理话”的问题，最彻底的方案就是开启 **TUN 模式**。

---

## 一、TUN 模式是什么？与系统代理有什么区别？

- **系统代理（System Proxy）**：相当于在操作系统里贴了一张“告示牌”——“各位程序，想上网请主动连到 `127.0.0.1:7890`”。浏览器很乖，会看告示牌；但命令行工具、很多客户端、游戏、Docker 等经常**直接无视告示牌**，自己直连出去。
- **TUN 模式（虚拟网卡）**：Clash 直接在操作系统里创建一张**虚拟网络接口（TUN Device）**，并通过修改系统路由表，把本机发出的绝大部分 TCP 与 UDP 网络包直接“兜住”送进 Clash 内核，再按你的 `rules:` 分流（详见[Clash如何设置直连、代理与全局分流？](/guide/rules/23-clash-routing-strategies/)）。

| 对比维度 | 系统代理 | TUN 模式 |
| :--- | :--- | :--- |
| 接管范围 | 仅遵循系统代理的程序（主要是浏览器） | **几乎全系统所有 TCP / UDP 流量**（含终端、桌面 App、游戏） |
| 对 UDP 的支持 | 有限（HTTP 代理不转发 UDP） | **完整支持 UDP 转发**（适合语音、游戏、QUIC） |
| 权限要求 | 普通用户权限即可 | 需要管理员/Root 权限，或安装「服务模式（Service Mode）」 |
| 进程规则 (`PROCESS-NAME`) | 识别经常不准确 | **准确识别发起连接的进程名** |
| 冲突概率 | 较低 | 略高（需注意与公司 VPN、虚拟机、Docker 路由冲突） |

**实用建议**：如果你只用浏览器查资料，系统代理已经够用；如果你需要终端开发工具、桌面 AI 客户端（参考[AI 工具网络访问与分流指南](/ai/network-guide/)）、游戏或 UDP 流量全部按规则分流，开启 TUN 模式省心得多。

> **注意**：开启 TUN 模式后，通常**不需要**同时依赖系统代理，但两者同时开着一般也不会报错（部分客户端提供“仅 TUN”或“TUN + 系统代理”选项，可根据软件兼容性决定）。

---

## 二、标准 YAML 中的 `tun:` 配置参考

在 Mihomo（Clash.Meta）内核中，TUN 参数集中在顶层 `tun:` 块里：

```yaml
tun:
  enable: true
  # 协议栈：system | gvisor | mixed（推荐 mixed，兼顾性能与兼容性）
  stack: mixed
  # 是否自动配置系统路由表，把流量导入虚拟网卡
  auto-route: true
  # 自动识别物理出口网卡，避免流量打转形成死循环
  auto-detect-interface: true
  # 接管 DNS 请求（配合 dns 模块的 fake-ip 效果最佳）
  dns-hijack:
    - any:53
    - tcp://any:53
  # 严格路由（Linux/部分环境下防止绕过，若导致局域网/虚拟机异常可设为 false）
  strict-route: false
  # 虚拟网卡 MTU，一般保持默认 1500 或 9000；出现分片丢包时可尝试 1400
  mtu: 1500
```

### 关键参数说明
- **`stack`（协议栈）**：
  - `system`：调用操作系统原生协议栈，吞吐高、CPU 占用低，但少数防火墙或安全软件可能拦截。
  - `gvisor`：用户态协议栈，兼容性与隔离性好，但极限吞吐时 CPU 占用略高。
  - `mixed`（推荐）：TCP 走 `system`、UDP 走 `gvisor`，是当前最平衡的默认选项。
- **`auto-route: true`**：自动接管默认路由，**绝大多数用户必须开启**。
- **`auto-detect-interface: true`**：自动锁定你的真实物理网卡（Wi-Fi 或有线以太网），保证 Clash 发往机场节点的流量从物理网卡出去，而不是又掉回 TUN 网卡里形成死循环。
- **`dns-hijack`**：把系统发往任何 `53` 端口的 DNS 请求拦截交给 Clash 的 [DNS 模块](/guide/rules/24-clash-dns-settings/)处理，彻底避免命令行/应用绕过 Clash 发起明文 DNS 查询。

---

## 三、各操作系统启用条件与步骤

### Windows（以 [Clash Verge Rev](/clients/clash-verge-rev/) 为例）
创建虚拟网卡与修改路由表需要高权限，Windows 下有两种启用条件（二选一）：
1. **安装「服务模式（Service Mode）」（推荐）**：打开「设置 → 服务模式」，点击安装并授权 UAC 弹窗。安装后日常不必每次“以管理员身份运行”，直接打开「TUN 模式」开关即可。
2. **以管理员身份运行客户端**：右键客户端快捷方式 → 以管理员身份运行 → 打开 TUN 开关。

> **前提检查**：Windows 上使用 TUN 通常依赖 `wintun.dll` 驱动组件（Clash Verge Rev 等现代客户端已内置）。若杀毒软件误报拦截了 `wintun.dll` 或服务进程，请将其加入白名单。

### macOS
1. 首次开启 TUN 时，客户端会提示安装**服务/授权助手**，需要输入 macOS 登录密码（或指纹授权）。
2. 在部分版本 macOS 中，可能需要在「系统设置 → 隐私与安全性」或「网络」中允许相关系统扩展。
3. macOS 虚拟网卡名通常形如 `utunX`，属于正常现象。

### Linux
- 需要给内核二进制赋予 `CAP_NET_ADMIN` 权限（或以 `root` 权限运行服务）：
  ```bash
  sudo setcap cap_net_admin,cap_net_bind_service=+ep /path/to/mihomo
  ```
- 如果宿主机同时跑着 Docker、KVM 虚拟机或 `iptables`/`nftables` 防火墙，注意核对 `strict-route` 是否拦截了容器回包。

### Android / iOS
- 手机端本质上**一直工作在类似 TUN 的 VPN 接口上**（Android 为 `VpnService`，iOS 为 `Network Extension`），因此不需要像桌面端那样额外点选“开启 TUN 模式”。

---

## 四、常见故障与排查指南

### 1. 开启 TUN 模式后，全电脑直接断网
这是最常见的问题，排查顺序如下：
1. **立刻关闭 TUN 开关**，确认本地网络能否立即恢复。
2. **检查是否存在另一款 VPN/加速器冲突**：公司 SSL VPN、Tailscale、ZeroTier、游戏加速器、WireGuard 或其他代理软件如果同时开着，会互相抢夺默认路由。排错时先退出其他 VPN 软件。
3. **检查 `auto-detect-interface`**：如果你电脑有多个网卡（例如同时插了网线、连了 Wi-Fi、装了 VMware/VirtualBox 虚拟网卡），内核有时会误认物理出口网卡。可在 `tun:` 下通过 `interface-name:` 手动指定真实出口网卡名称（或先禁用不用的虚拟网卡测试）。
4. **检查 DNS 设置**：TUN 模式下若 `dns.enable` 为 `false`，或 `default-nameserver` 写成了域名而非纯 IP，会导致全系统无法解析域名。详见[Clash DNS设置详解：配置方法与常见问题](/guide/rules/24-clash-dns-settings/)。

### 2. 开启 TUN 后开关自动弹回关闭（无法开启）
- **Windows**：多半是既没安装「服务模式」，也没用管理员权限启动；或者安全软件拦截了服务安装/运行。
- **macOS**：检查是否取消了密码授权弹窗，尝试重新点击安装服务助手后再开 TUN。
- **端口/驱动占用**：如果旧版本的 Clash 进程或后台服务僵尸残留，可在任务管理器/活动监视器中彻底结束相关进程后重试。

### 3. 开启 TUN 后，虚拟机（VMware/WSL2/Docker）或局域网共享连不上
- **修复**：
  - 将 `strict-route` 设为 `false`。
  - 在 `rules:` 顶部确保所有私有网段（`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`）都设置了 `DIRECT,no-resolve`。
  - 若使用 WSL2，可尝试在 `tun:` 中配合 `route-exclude-address` 排除对应网段（如 `172.16.0.0/12`）。

### 4. 开启 TUN 后部分国内视频/直播或游戏延迟变高
- **原因**：某些应用对虚拟网卡路由敏感，或者它们的 UDP 流量没命中 `CN` 直连规则而误走了代理。
- **修复**：在「连接」面板里找到对应应用的连接，确认它命中的是 `DIRECT` 还是代理组；若误走代理，为其添加域名或 `PROCESS-NAME` 直连规则（详见[Clash如何设置指定网站走代理或直连？](/guide/rules/26-clash-custom-site-rules/)）。

---

## 五、常见问题（FAQ）

**Q1：长期开着 TUN 模式会不会伤电脑或大幅增加耗电？**
不会伤硬件。在日常浏览下 CPU 占用极低；仅在跑满千兆下载或高并发连接时，用户态转发会比纯直连多出一点点 CPU 占用（可将 `stack` 设为 `mixed` 或 `system` 降低开销）。

**Q2：开了 TUN 模式还需要单独给 `git` / `curl` 配 `http_proxy` 吗？**
不需要。TUN 会在网络层直接接管终端命令的流量。如果之前在 `.bashrc` / PowerShell 里手动配置过错误的 `http_proxy` 端口，反而建议取消掉，避免双重干扰。

**Q3：为什么开了 TUN 模式，`clash` 的「连接」页面里能看到很多系统后台域名？**
因为 TUN 接管的是整个系统的流量（包括 Windows 更新、杀软心跳、云盘同步、浏览器预连接等），这恰恰证明 TUN 正常工作。

**Q4：关闭 Clash 客户端后电脑上不了网怎么办？**
正常退出客户端会自动清理系统代理和 TUN 路由。若因强制断电或崩溃导致残留，Windows 可重新打开 Clash 开一次再正常退出，或在 CMD 中运行 `ipconfig /flushdns` 与检查网卡 DNS 是否被设为手动地址；macOS 可在网络设置中把 DNS 恢复为自动获取。更多异常见[连接类常见问题](/faq/connection/)与[配置类常见问题](/faq/configuration/)。

---

## 延伸阅读

- [Clash 知识库首页](/knowledge/)
- [Clash DNS设置详解：配置方法与常见问题](/guide/rules/24-clash-dns-settings/)
- [Clash规则模式完整教程：DOMAIN、IP-CIDR和GEO规则](/guide/rules/19-clash-rules-domain-cidr-geo/)
- [Clash如何设置直连、代理与全局分流？](/guide/rules/23-clash-routing-strategies/)
