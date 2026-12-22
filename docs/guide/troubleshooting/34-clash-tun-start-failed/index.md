---
title: Clash TUN模式启动失败怎么办？
description: 系统排查 Clash TUN 虚拟网卡模式启动失败、开关秒退、无网络、路由回环与权限不足问题，覆盖 Windows Wintun 与服务模式、macOS 网络授权、Linux 权限与移动端 VPN 冲突。
---

# Clash TUN模式启动失败怎么办？

TUN 模式通过创建一张虚拟网卡，在操作系统网络层接管 TCP 与 UDP 流量，能够解决终端工具、游戏、桌面客户端等不遵循「系统代理」的软件联网问题。但正因为 TUN 需要**操作系统级权限、虚拟网卡驱动与路由表修改**，它也比系统代理更容易出现启动失败、打开就自动弹回、或者开启后直接断网的情况。

## 一、快速判断失败阶段

在动手修复前，先确认 TUN 模式的症状属于哪一类：

1. **开关无法打开 / 点开后自动跳回关闭**：权限不足（未安装服务模式或未以管理员运行）、虚拟网卡驱动异常、或内核不支持当前 TUN 参数。
2. **开关显示已开启，但系统没有出现虚拟网卡**：驱动文件缺失（如 Windows 缺 `wintun.dll` 或被杀毒隔离）、或内核报错退出。
3. **虚拟网卡已创建，但开启后全网断流或节点全超时**：路由表冲突、DNS 劫持失败、防火墙阻拦虚拟网卡，或形成**代理回环**。
4. **国内能通、海外不通，或部分应用异常**：`stack`（协议栈）兼容性、MTU 问题、或与 WSL/Docker/虚拟机网桥冲突。

## 二、五大常见根因

### 1. 缺乏提权或辅助服务（Service Mode）未正常工作
普通用户权限无法创建虚拟网卡或写入系统路由表。在 [Clash Verge Rev](/clients/clash-verge-rev/) 中，推荐通过“服务模式（Service Mode）”给内核提供长期提权，而不是每次都用管理员身份打开前端界面。如果服务未安装、未运行或版本与主程序不匹配，TUN 会直接启动失败。

### 2. 驱动被拦截或缺失（尤其 Windows）
Windows 下的 TUN 依赖 Wintun 驱动。如果杀毒软件拦截了驱动加载、或者旧版本 VPN 软件（如 WireGuard、OpenVPN、ZeroTier、某些游戏加速器）留下了冲突的虚拟网卡驱动，就会创建失败。

### 3. 路由回环与 `auto-route` 冲突
当 Clash 发出代理流量去连接远端服务器时，这股出站流量本身绝不能再被 TUN 虚拟网卡重新抓回去。如果 `auto-detect-interface` 识别错了出口物理网卡（例如同时插了网线、开了 Wi-Fi、又装了 VMware/Hyper-V/Docker 虚拟网卡），流量就会陷入死循环，直接全网超时。

### 4. DNS 未配合 `dns-hijack` 或配置冲突
TUN 模式下系统应用发出的 DNS 请求会经过虚拟网卡。如果未启用 `dns.enable: true` 或没有配置 `dns-hijack`，往往会出现能 ping 通 IP 但完全打不开任何域名的现象。

### 5. `stack` 协议栈兼容问题
Mihomo 支持 `system`、`gvisor`、`mixed` 三种 TUN 协议栈。部分杀毒软件防火墙或精简系统会拦截 `system` 栈的原始数据包处理，切换为 `mixed` 或 `gvisor` 往往就能立刻恢复。

## 三、按顺序执行的修复步骤

### 第一步：先关闭系统代理与冲突软件
1. 在测试 TUN 之前，关闭其他 VPN、企业远程办公软件、网游加速器和抓包工具。
2. 在 Clash 中暂时关闭「系统代理」（排除两者同时开启时的混淆干扰，定位清楚 TUN 本身是否正常）。

### 第二步：修复服务模式与权限
- **Windows（Clash Verge Rev）**：
  1. 进入「设置 -> 系统设置 -> 服务模式」，查看状态是否为已安装且运行中。
  2. 如果状态异常，点击“卸载服务”，等待几秒后重新“安装服务”。
  3. 若仍失败，确认安装目录不在受限路径，并暂时以管理员权限运行一次客户端完成服务注册。
- **macOS**：
  1. 确保应用位于 `/Applications`。
  2. 在客户端重新安装辅助工具（Helper / Service），按提示输入系统登录密码授权。
- **Linux**：
  1. 确认内核或服务模式具备 `CAP_NET_ADMIN` 能力（例如检查是否通过 `setcap` 正确赋权，或使用客户端自带的系统服务）。

### 第三步：核查安全软件与虚拟网卡驱动
1. 打开 Windows 安全中心或第三方杀毒软件，检查是否拦截了 `verge-mihomo.exe`、`clash-verge-service.exe` 或 `wintun` 相关文件。
2. 打开“设备管理器 -> 网络适配器”，排查是否存在带黄色感叹号的未知网卡或大量残留的旧 VPN 网卡。
3. Windows Defender 防火墙中确认 Clash 内核被允许通过“专用”和“公用”网络。

### 第四步：调整 TUN 核心参数（协议栈与严格路由）
打开客户端的 TUN 设置，或在配置/覆写中尝试以下稳妥组合：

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
```

调整思路：
- 如果 `system` 栈导致断网或卡顿 -> 切换到 `mixed` 或 `gvisor`。
- 如果开启 `strict-route: true` 后局域网共享、虚拟机或本地服务连不上 -> 先改回 `false`。
- 如果多网卡环境下 `auto-detect-interface` 选错了网卡，可在配置中排查并临时禁用多余的虚拟网卡测试。

### 第五步：确保 DNS 与 TUN 协同工作
检查配置中是否包含 `dns.enable: true`，并确认 `enhanced-mode` 与 `nameserver` 设置正确。如果开启 TUN 后只能连 IP 打不开域名，请直接结合 [Clash DNS 泄漏或域名解析异常如何排查](/guide/troubleshooting/33-clash-dns-leak-check/) 排查。

### 第六步：查看内核报错日志
如果开关仍然自动跳回关闭，立刻打开客户端 `Logs` 或服务日志，搜索 `tun`、`wintun`、`operation not permitted`、`permission denied`、`interface` 等关键词，按报错精准修复。日志分析方法详见 [Clash 如何排查网络连接异常和日志错误](/guide/troubleshooting/38-clash-log-diagnostics/)。

## 四、不同操作系统的 TUN 差异

- **Windows**：最常见问题是服务模式损坏、第三方安全软件拦截 Wintun 驱动，以及与 Hyper-V/WSL2/Docker Desktop 共享虚拟网络时的路由抢占。遇到 WSL2 断网时，检查 `strict-route` 与 Windows 网卡跃点数。
- **macOS**：常见于系统更新后辅助工具权限失效，需要重新卸载并安装 Helper；多网卡（Wi-Fi + 扩展坞网口）切换后，有时需要重启一次 TUN 让默认出口重新绑定。
- **Linux**：除权限问题外，要特别留意 `NetworkManager` 与 `systemd-resolved` 的配合；部分发行版的 `nftables`/`iptables` 策略会阻拦来自 `utun`/`Meta` 接口的转发流量，必要时检查防火墙规则。
- **移动端（Android / iOS）**：移动系统一次只允许激活一个 VPN 隧道（系统级限制）。如果 TUN/VPN 启动失败，先确认手机里是否还有另一个安全软件、广告拦截器或公司 VPN 正在占用系统的 VPN 通道。

## 五、预防 TUN 启动失败

1. **大版本更新后顺手重启或重装服务模式**：很多“更新后 TUN 开不了”只是旧服务二进制和当前主程序不匹配。
2. **明确自己是否真的需要 TUN**：如果你日常只在浏览器里访问网页，稳定的「系统代理」开销更低、更少和游戏/内网/虚拟机冲突；只有需要接管终端、特定桌面程序或 UDP 流量时再开启 TUN。
3. **正常退出前关闭 TUN**：避免强制杀进程导致异常路由表残留。

## 六、常见问题（FAQ）

**Q1：TUN 模式和系统代理可以同时开吗？**  
技术上可以，但大多数场景下没有必要。同时开启会让浏览器等遵循系统代理的软件先走代理端口，其他软件走虚拟网卡，排查问题时会增加干扰。日常建议二选一。

**Q2：开启 TUN 后打游戏延迟变高或掉线怎么办？**  
游戏通常对 UDP 丢包和路由跳数极为敏感，且部分国服游戏反作弊系统可能对虚拟网卡敏感。建议先关闭 TUN 改用系统代理，或者在配置中使用 `route-exclude-address` / 分流规则绕过游戏流量。

**Q3：关闭 Clash 后上不了网，是不是 TUN 留下的？**  
如果是残留路由导致的断网，重启电脑通常能彻底清空临时路由表；同时也要检查系统“代理”设置里是否残留了 `127.0.0.1` 的手动代理地址。

如需对照普通系统代理故障，可查看 [Clash 系统代理失效怎么办](/guide/troubleshooting/35-clash-system-proxy-broken/) 与 [Clash 更新后无法使用怎么办](/guide/troubleshooting/37-clash-broken-after-update/)。
