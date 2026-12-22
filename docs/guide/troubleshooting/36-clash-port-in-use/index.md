---
title: Clash出现端口占用错误怎么办？
description: 全面排查 Clash 报错 address already in use、Only one usage of each socket address 的原因，提供 Windows、macOS、Linux 定位与结束占用进程的命令及端口修改方案。
---

# Clash出现端口占用错误怎么办？

当你启动 Clash 或切换配置时，日志或弹窗出现类似 `bind: Only one usage of each socket address`、`address already in use` 或“端口已被占用”，含义非常明确：**Clash 尝试在本地监听的某个端口（混合端口、HTTP 端口、SOCKS 端口、控制端口或 DNS 端口），已经被另一个正在运行的进程抢先占用了。**

## 一、Clash 默认会用到哪些本地端口？

排查之前，先分清报错的到底是哪一个端口，避免找错对象：

| 端口用途 | 常见默认端口 | YAML 字段 |
| --- | --- | --- |
| 混合代理端口（HTTP+SOCKS） | `7897`（Verge Rev） / `7890` | `mixed-port` |
| 独立 HTTP 代理端口 | `7890` | `port` |
| 独立 SOCKS5 代理端口 | `7891` | `socks-port` |
| 外部控制 API 端口 | `9097` / `9090` | `external-controller` |
| 内置 DNS 监听端口 | `53` / `1053` / `7874` | `dns.listen` |

只要上述任何一个端口被抢占，内核都可能报错或启动失败。

## 二、常见根因拆解

### 1. 上一个 Clash / 内核进程没有完全退出
最常见的原因。软件崩溃、覆盖升级、或强制关闭界面后，后台残留了旧的 `verge-mihomo.exe`、`clash-meta` 或 `clash.exe`，它自己占着 `7897` 和 `9097` 不放，导致新启动的实例报端口占用。

### 2. 多开了其他代理软件
v2rayN、Shadowrocket（桌面版）、Surge、Clash for Windows 旧版、或者某些网游加速器默认也可能占用 `7890`、`7891`、`1080` 等常见端口。

### 3. 开发服务、Docker 或系统服务占用了对应端口
特别是 `9090`（Prometheus 等常用监控端口）、`53`（Linux `systemd-resolved` 或 Windows ICS/虚拟机 DNS）、`7890`（本地开发代理）。此外，Windows 的 Hyper-V / WSL2 有时会**动态保留一段 TCP 端口范围**，即使任务管理器里看不到进程，也会报错无法绑定！

### 4. 客户端配置重复监听同一端口
在 YAML 或 Merge 覆写中，同时把 `mixed-port` 和 `port`（或 `socks-port`）写成了同一个数字，等于“自己和自己抢端口”。

## 三、按顺序执行的排查与修复步骤

### 第一步：查出到底是谁占用了端口（分平台命令）

将下面命令中的 `7897` 替换为你日志中实际报错的端口号。

**Windows（PowerShell 或 CMD）：**
```powershell
netstat -ano | findstr :7897
```
记下最后一列的 PID（进程号），再查询对应程序名：
```powershell
tasklist /fi "PID eq 你的PID"
```

**macOS / Linux：**
```bash
lsof -i :7897
```
如果系统没有 `lsof`，Linux 也可用：
```bash
ss -tulpn | grep 7897
```

### 第二步：根据查询结果决定“结束进程”还是“更换端口”
- **如果占用者是残留的 Clash / Mihomo 进程**：直接在任务管理器或命令行结束该 PID（Windows：`taskkill /F /PID 你的PID`；macOS/Linux：`kill -9 你的PID`），然后重新打开 Clash。
- **如果占用者是另一款代理软件**：退出不需要的那一款，只保留一个主力客户端。
- **如果占用者是正常的系统服务或开发工具**（如 `systemd-resolved` 占 `53` 端口、监控服务占 `9090` 端口）：**不要强杀系统服务**，改为给 Clash 换一个空闲端口即可。

### 第三步：排查 Windows 隐藏坑——“动态保留端口范围”
如果在 Windows 上 `netstat` 完全查不到任何进程占用，但 Clash 依然提示 `bind: An attempt was made to access a socket in a way forbidden by its access permissions` 或端口不可用，很可能是被 **Hyper-V / WinNAT** 划进了系统保留范围。

在 PowerShell（管理员）中执行：
```powershell
netsh interface ipv4 show excludedportrange protocol=tcp
```
如果 `7897` 或 `9097` 落在了输出结果里的某一段区间内，就说明端口是被系统机制而非用户进程锁定的。此时有两种处理方式：
- **最推荐、零风险的做法**：直接把 Clash 的端口改到保留区间之外（例如 `17897`、`27890` 或 `37890`），无需重启服务或影响 WSL2/Docker；
- **进阶做法**（仅在必须使用原端口时）：临时重启 WinNAT 服务释放动态范围（管理员 PowerShell 执行 `net stop winnat` 后再 `net start winnat`），不过系统重启后动态范围仍可能再次变化，因此改用高位端口更一劳永逸。

### 第四步：常见端口的针对性处理场景
不同端口报错时，修复重点并不相同：
- **`mixed-port`（如 `7897` / `7890`）被占用**：最常见于多开代理客户端或旧内核未退出。先按第一步查 PID 清理旧进程；若确实需要同时保留两个工具，给它们分别分配不同端口（例如一个用 `7897`，另一个用 `17897`）。
- **`external-controller`（如 `9097` / `9090`）被占用**：常见于本地开发监控工具（如 Prometheus）或旧版 Clash 残留。该端口只负责客户端界面与内核之间的本地通信，改成任意空闲高位端口（如 `19097`）即可恢复控制面板、延迟测速和日志显示，不会影响代理本身。
- **`dns.listen`（如 `53` / `1053`）被占用**：Linux 桌面发行版上的 `systemd-resolved` 默认会监听 `127.0.0.53:53`，macOS 与 Windows 上的共享网络或虚拟机服务有时也会占用 `53` 端口。**不要轻易关闭系统 DNS 服务**，而是将 Clash 配置中的 `dns.listen` 修改为非特权端口（如 `0.0.0.0:1053` 或 `127.0.0.1:7874`），再由 TUN 的 `dns-hijack` 接管转发即可。

### 第五步：安全修改 Clash 端口
1. 在 [Clash Verge Rev](/clients/clash-verge-rev/) 中进入「设置 -> 系统设置 / Clash 设置」，修改 **混合端口（Mixed Port）** 或 **外部控制端口（External Controller）** 为一个未占用的高位端口（推荐 `10000`～`50000` 之间，例如 `17897`）。
2. 检查你的配置文件/覆写脚本，确保没有把 `mixed-port` 和 `port`/`socks-port` 重复设为同一个数值。
3. 保存后重启 Clash 内核，并确认「系统代理」已自动同步为新端口（否则参考 [Clash 系统代理失效怎么办](/guide/troubleshooting/35-clash-system-proxy-broken/) 重新开关一次）。

### 第六步：清理旧端口的外部引用
更换端口后，记得同步更新曾经写死旧端口的地方：
- 终端环境变量（`HTTP_PROXY` / `HTTPS_PROXY`）；
- 浏览器扩展（如 Proxy SwitchyOmega）；
- Git、pip、npm、VS Code 等开发工具的自定义代理配置。

## 四、操作系统差异速查

| 平台 | 高频端口冲突源 | 推荐默认规避方案 |
| --- | --- | --- |
| Windows | 残留内核进程、Hyper-V/WSL2 保留端口段、多开代理 | 优先 `mixed-port` 改用 `17897` 等高位端口 |
| macOS | 旧辅助工具/代理客户端残留 | 核对 `lsof -i :端口` 后清理或改端口 |
| Linux | `systemd-resolved` 占用 `53` 端口、`9090` 冲突 | `dns.listen` 改为 `0.0.0.0:1053`，API 改用 `9097` |
| 移动端 | 一般无明显本地端口冲突 | 若同时开多个本地代理/抓包 App，退出其中一个即可 |

## 五、预防端口冲突的习惯

1. **只使用一个 `mixed-port`**：现代 Clash/Mihomo 已经用 `mixed-port` 同时兼容 HTTP 和 SOCKS5，不需要再额外开启重复的 `port` 和 `socks-port`。
2. **避免 `7890`、`1080`、`9090` 这类高频撞车端口**，在自定义或遇到 Hyper-V 保留段时直接选高位端口。
3. **升级软件前先正常退出客户端**，减少僵尸内核进程留存的概率。

## 六、常见问题（FAQ）

**Q1：提示 `9097` 或 `9090` 端口被占用，会影响上网吗？**  
`9097`/`9090` 是 `external-controller`（界面控制与 API）端口。一旦被占用，GUI 界面将无法控制内核、无法测速或查看日志/连接列表，严重时内核会直接启动失败，因此必须清理或更换。

**Q2：为什么我每次重启电脑后都要重新杀一次旧进程？**  
多半是因为设置了多个自启动的代理客户端，或者同时启用了 Clash 的“开机自启”和手动快捷方式/服务模式导致的重复拉起。在系统“启动应用”中只保留一项即可。

**Q3：把 `allow-lan: true` 打开会导致端口占用错误吗？**  
不会直接导致“冲突”，但如果此前已经有一个进程绑定了 `0.0.0.0:7897`，而新进程尝试绑定 `127.0.0.1:7897` 或 `0.0.0.0:7897`，同样会触发冲突错误。

如果解决端口占用后依然无法连接，请回到 [Clash 连接失败完整诊断指南](/guide/troubleshooting/27-clash-connection-failed/) 继续排查下一层。
