---
title: Clash 与 Clash Verge Rev 有什么区别？一张表看懂选型
description: 对比 Clash 原版内核、旧版 Clash for Windows 与活跃维护的 Clash Verge Rev 在协议支持、安全性、界面和订阅兼容上的区别。
---

# Clash 与 Clash Verge Rev 到底有什么区别？从内核到桌面端的完整选型指南

**一句话直接结论：Clash 是早期开源代理核心的统称（现已归档停更，由活跃的 Mihomo 内核接棒），而 Clash Verge Rev 是目前 Windows、macOS、Linux 桌面端最常用的活跃图形客户端（GUI），它本身内置了更现代的 Mihomo 内核。** 你不需要先安装所谓的“Clash 原版”，也不需要额外找一个“Clash 驱动”——直接下载安装 Clash Verge Rev，它就是一个完整、开箱即用的桌面代理工具。

很多新手之所以卡在第一步，是因为搜索引擎结果里同时混杂着十几种似是而非的名字：Clash 原版、Clash Premium、Clash for Windows（CFW）、Clash Verge、Clash Verge Rev、Clash Nyanpasu、Mihomo……如果不把它们的**分层关系、技术栈差异、协议兼容边界和维护状态**理清楚，很容易下错早已停更的旧安装包，甚至踩进山寨修改包的陷阱。下面我们就从架构、功能、平台部署、迁移步骤、常见报错与安全校验几个维度做一次彻底拆解。

---

## 1. 核心差异全景对比表

为了避免把“核心引擎”和“图形外壳”混为一谈，下面的对比表同时列出 **原版 Clash Core**、**旧版 Clash for Windows**、**原版 Clash Verge（已停更）** 与 **Clash Verge Rev（当前活跃）** 四个常被提及的对象：

| 对比维度 | 原版 Clash Core | Clash for Windows（CFW） | Clash Verge（原版） | Clash Verge Rev（当前主流） |
| --- | --- | --- | --- | --- |
| **软件形态** | 无界面命令行代理内核 | 带界面的桌面客户端（GUI） | 带界面的桌面客户端（GUI） | 带界面的桌面客户端（GUI） |
| **维护状态** | 已归档，停止维护 | 已停更，停止发布与修复 | 原仓库已停止活跃迭代 | **社区接力活跃维护，持续发版** |
| **底层框架 / 技术栈** | Go 语言独立二进制 | Electron（Chromium + Node.js） | Tauri（Rust + 系统 WebView） | **Tauri 2（Rust + 系统 WebView）** |
| **内置默认内核** | 旧版 Dreamacro/Clash | 旧版 Clash / Premium | 旧版或早期 Meta 内核 | **Mihomo（原 Clash Meta）活跃内核** |
| **内存与体积特征** | 极低（纯内核进程） | 偏高（自带完整 Chromium 实例） | 较低（复用系统 WebView） | **较低（相比 Electron 更轻巧）** |
| **新协议支持** | 不支持 Reality、Hysteria2、TUIC | 不支持现代新协议 | 取决于停更前的内核版本 | **完整支持主流现代协议** |
| **MRS 二进制规则集** | 不支持 | 不支持 | 早期版本不完善 | **随 Mihomo 内核完整支持** |
| **TUN 虚拟网卡方案** | 基础/旧版方案 | 依赖旧版服务模式与 WinTun | 内置基础 TUN 开关 | **支持服务模式与现代 TUN 配置项** |
| **订阅扩展与覆写** | 手工改 YAML 文件 | Parsers（YAML/JS 解析器） | 基础 Merge 与 Script | **完善支持全局/单订阅 Merge 与 Script 覆写** |
| **适用平台** | 跨平台二进制 | Windows / macOS / Linux | Windows / macOS / Linux | **Windows / macOS / Linux** |
| **是否推荐新用户** | 不推荐 | 不推荐（仅作历史了解） | 不推荐 | **桌面端强烈推荐** |

从这张表能看出一个关键事实：**如果你是桌面端普通用户，真正的二选一从来不是“装 Clash 还是装 Clash Verge Rev”，而是“继续冒险使用已停更的旧软件，还是直接切换到活跃维护的 Clash Verge Rev”。**

---

## 2. 架构与底层实现：为什么 Clash Verge Rev 更适合今天的桌面环境？

### 第一层差异：Electron 与 Tauri 的技术栈代际

旧版 Clash for Windows 基于 **Electron** 构建，这意味着软件安装包里必须塞进一套完整的 Chromium 浏览器引擎和 Node.js 运行时。优点是前端界面一致性高，缺点也非常明显：哪怕你只是在后台挂着一个轻量代理托盘，它依然可能占用相对可观的内存；而且一旦上游停更，内嵌的 Chromium 与 Electron 安全漏洞永远不会再被修补。

Clash Verge Rev 采用 **Tauri + Rust** 架构：

- **Rust 后端负责系统级能力**：托盘图标、系统代理开关、配置文件读写、Sidecar 子进程托管、权限申请与本地通信都由 Rust 层承担，运行效率和安全性更高。
- **复用操作系统自带 WebView**：在 Windows 上调用 Microsoft Edge WebView2，在 macOS 上调用 WKWebView，在 Linux 上调用 WebKitGTK，无需为代理软件重复打包一整套浏览器内核，安装包体积更小、常驻内存占用更低。

### 第二层差异：Sidecar 内核解耦与版本切换

Clash Verge Rev 并不是把代理转发逻辑写死在界面代码里，而是通过 **Sidecar（伴生子进程）** 的方式启动和管控独立的 **Mihomo 内核**。这种设计带来三个很实用的工程优势：

1. **升级灵活**：客户端界面可以独立修复交互和系统兼容问题，而 Mihomo 内核也可以及时跟进新协议、DNS 修复和性能改进。部分情况下用户甚至可以在设置里按需切换 Release（稳定版）与 Alpha（测试版）内核，而不必重装整个软件。
2. **故障隔离**：即便图形界面因为 WebView 异常出现白屏，后台已经启动的内核或系统服务仍能保持清晰的状态边界，方便你单独查看内核日志定位问题。
3. **标准接口透明**：客户端通过本地 RESTful 控制器 API 与内核通信（例如切换节点、发起测速、拉取连接列表、实时查看日志），这与命令行版 Mihomo 完全遵循同一套接口规范。

### 第三层差异：服务模式（Service Mode）与权限最小化

在 Windows 或 macOS 上，普通桌面程序默认没有权限创建虚拟网卡（TUN）或修改底层路由表。如果每次开机都要求你用管理员权限启动整个图形客户端，不仅烦琐，而且不符合最小权限原则。

Clash Verge Rev 引入了独立的 **系统服务模式（Service Mode）**：你只需在设置里一次性安装并授权后台轻量服务进程，此后日常打开主界面依然是普通用户权限；只有在启用 TUN 模式时，才由后台服务代为创建虚拟网卡并接管内核进程。这样既避免了每次弹窗提权，也让路由接管更稳定。

---

## 3. 核心功能对比：为什么旧版 CFW 用户迁移后体验差异明显？

### 1. 协议代差：老内核直接“看不懂”新机场订阅

近两年网络传输协议迭代非常快，很多机场为了抗干扰、降延迟和提升弱网吞吐，已经从早期单一的 Shadowsocks、VMess 逐步过渡到 **VLESS Reality、Hysteria2、TUIC、AnyTLS** 等方案。

在旧版 Clash for Windows 或原版 Clash 内核里导入这类现代订阅时，常见症状有三种：

- 直接弹窗报错 `unsupported proxy type` 或 YAML 解析失败；
- 虽然“导入成功”，但打开代理列表发现节点少了一大半，新协议节点被静默丢弃；
- 所有节点测速全部超时，即便服务商后台明确显示线路正常。

而 Clash Verge Rev 内置的 Mihomo 内核对上述主流现代协议保持持续兼容，只要订阅本身格式正确，通常就能完整解析并正常连接。

### 2. 配置覆写机制：Merge（合并）与 Script（脚本）替代旧版 Parsers

老用户经常怀念 Clash for Windows 的 `Parsers` 功能，觉得迁移后不知道怎么给机场订阅追加自己的自定义分流规则。实际上，Clash Verge Rev 提供了更直观、可组合的**扩展配置机制**：

- **Merge（YAML 覆写）**：无需手工改动机场下发的原始订阅文件，只需写一小段 YAML 片段（例如追加自定义直连域名、修改默认端口、调整 DNS 上游），客户端在每次更新订阅后都会自动把它合并到生效配置中。
- **Script（JavaScript 脚本扩展）**：适合进阶用户按条件动态重排策略组、批量筛选地区节点、剔除高倍率节点或自动注入规则集。
- **全局扩展 vs 订阅专属扩展**：全局覆写对所有订阅生效，单订阅覆写只作用于某一个配置文件，多机场并存时互不污染。

下面是一段常见的 **Merge 覆写 YAML 示例**（仅演示写法，可在 Clash Verge Rev 的“扩展配置”或右键订阅的编辑扩展中使用）：

```yaml
# 示例：不改机场原订阅，追加自定义分流规则与本地安全设置
allow-lan: false

# 强制统一混合端口，避免与其他工具冲突
mixed-port: 7897

# 在机场原有规则最前方插入高优先级规则
prepend-rules:
  - DOMAIN-SUFFIX,local,DIRECT
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
```

> 提示：不同版本对 `prepend-rules` 与规则覆写语法的细节支持可能随前端与内核版本演进有所差异，如遇到未生效的情况，优先查阅当前客户端内置提示或使用 Script 脚本向 `config.rules` 头部 `unshift` 插入规则。

### 3. 运行模式与 TUN 体验

在较新的桌面系统上，越来越多的软件（例如部分 AI 桌面客户端、终端开发工具、游戏启动器、WSL2 或容器环境）并不遵循“系统代理”设置。Clash Verge Rev 在界面顶部直接提供**系统代理**与 **TUN 模式**独立开关，且在设置面板中开放了更清晰的虚拟网卡栈选择（如 `system`、`gvisor`、`mixed`），便于在兼容性和性能之间做权衡。关于 TUN 的深度排错与路由原理，可以配合阅读 [TUN 虚拟网卡模式完全指南](/knowledge/rules/tun-mode-guide/)。

### 4. DNS 与域名嗅探兼容

原版内核时代常见的“DNS 泄漏”“域名被污染后误判直连”“国内应用解析慢”等问题，在 Mihomo 生态下已经有了更完善的默认策略与可调参数。Clash Verge Rev 也允许用户在界面内直接检视当前生效的完整运行时配置（Runtime Config），一旦遇到分流不符合预期，不必瞎猜，直接打开运行配置核对最终合并结果即可。

---

## 4. 五大操作系统选型与部署差异

很多人会问：“既然 Clash Verge Rev 这么好用，是不是我手机和平板上也能装？”答案是 **不能**。它是一款专门面向桌面操作系统的客户端。不同平台的正确选型如下：

### Windows（10 / 11）

- **首选推荐**：Clash Verge Rev。提供安装版（NSIS）与便携版（Portable），x64 与 ARM64 架构分开发布。
- **部署要点**：Windows 10 老版本若启动白屏，通常是缺少 Microsoft Edge WebView2 运行时，补装官方 WebView2 即可；启用 TUN 前务必先在设置里安装并启动 **Service Mode（服务模式）**。
- **避坑提示**：部分杀毒软件（含 Windows Defender 在特定版本下）可能对代理内核或虚拟网卡驱动误报，建议从正规开源仓库获取安装包并校验文件哈希，避免随意关闭系统防护。详细步骤见 [Windows 安装 Clash Verge Rev 完整教程](/knowledge/install/windows-clash-verge-rev/)。

### macOS（Apple Silicon M 系列 / Intel）

- **首选推荐**：Clash Verge Rev（免费开源）或 [Stash](/clients/stash/)（App Store 付费，界面与苹果生态整合度更高）。
- **部署要点**：务必先确认芯片类型——M1/M2/M3/M4 选 `aarch64` / Apple Silicon 包，老款 Intel 芯片选 `x64` 包。首次打开未经过苹果公证的开源应用时，可能会提示“无法打开”或“已损坏”，需按规范在系统设置「隐私与安全性」中放行。
- **避坑提示**：macOS 上同时存在多张网络接口（Wi-Fi + 有线扩展坞 + 公司 VPN）时，切换网络后若出现短暂断流，可重启内核或重新开关一次系统代理。详细步骤见 [macOS 安装与权限设置](/knowledge/install/macos-clash-setup/)。

### Linux（Ubuntu / Debian / Arch / Fedora 等）

- **桌面环境首选**：Clash Verge Rev（提供 `.deb`、`.rpm`、`AppImage` 等格式）或 FlClash。
- **无图形界面服务器**：直接使用独立的 Mihomo 二进制文件配合 `systemd` 托管，无需强行安装桌面依赖。
- **部署要点**：不同桌面环境（GNOME、KDE、Hyprland）对系统托盘协议支持不同，若图标不显示，可检查是否缺少 AppIndicator 扩展。使用 AppImage 启动时若遇沙箱或 WebKitGTK 渲染异常，可优先改用发行版原生包格式。

### Android（安卓手机与平板）

- **正确替代方案**：Clash Meta for Android、FlClash 或 [Hiddify](/clients/hiddify/)。
- **为什么不是 Verge Rev**：移动端采用 Android `VpnService` 框架和触屏交互，与桌面 Tauri/系统代理架构完全不同。挑选原则同样是认准**活跃维护且支持 Mihomo 内核**。

### iOS / iPadOS（iPhone 与 iPad）

- **正确替代方案**：[Stash](/clients/stash/)、[Shadowrocket](/clients/shadowrocket/) 或 [Karing](/clients/karing/)。
- **关键提醒**：必须通过正规 App Store 下载（需外区 Apple ID）。网上凡是宣称“Clash Verge Rev 苹果版下载”的页面，都不是官方项目，切勿安装来路不明的描述文件或企业签包。更多跨端对照可查阅 [移动端客户端安装指南](/knowledge/install/mobile-client-guide/)。

---

## 5. 从旧版 Clash for Windows 平滑迁移到 Clash Verge Rev 的完整步骤

如果你电脑上目前还装着旧版 CFW，建议按以下顺序无痛切换，避免双客户端冲突：

1. **先备份现有订阅与自定义规则**：打开旧版客户端的 Profiles 页面，把正在使用的有效机场订阅链接复制到本地安全记事本；如果你曾写过自定义的 `Parsers` 规则或本地 YAML 片段，一并导出保存。
2. **记录关键本地端口与习惯设置**：例如你之前是否让浏览器插件、终端环境变量或 Git 绑定了 `7890` 端口。Clash Verge Rev 默认混合端口通常是 `7897`，迁移后要么改回你习惯的端口，要么同步更新终端环境变量。
3. **彻底退出旧版并清理系统代理**：在旧版 CFW 中关闭 `System Proxy` 和 `TUN Mode`，卸载可能残留的旧服务模式组件，然后完全退出程序。如有不再使用的计划，建议直接卸载旧版，防止开机自启抢端口。
4. **从可信渠道获取并校验 Clash Verge Rev**：通过项目官方开源仓库或 [Clash Verge Rev 客户端专题](/clients/clash-verge-rev/) 提供的指引核对版本与哈希，下载匹配系统和 CPU 架构的安装包完成安装。
5. **导入原生订阅并验证内核**：在「订阅」界面粘贴你的 Clash / Mihomo 订阅链接完成导入，确认选中后节点列表完整加载（尤其是以前老版看不到的 VLESS Reality 或 Hysteria2 节点）。
6. **按需迁移自定义覆写与开机选项**：把旧版 `Parsers` 里真正需要的几条规则精简迁移到 Verge Rev 的 Merge 或 Script 扩展配置中，保持运行模式为 `rule`，开启系统代理测试国内外站点分流是否正常。
7. **确认稳定后再开启服务模式 / TUN**：如果终端或桌面应用确实需要全局接管，再在设置里安装 Service Mode 并启用 TUN，逐项测试公司内网和常用工具是否兼容。

---

## 6. 日常使用中的界面核心模块与调优建议

切换到 Clash Verge Rev 后，花两分钟熟悉它的五个核心页面，日常排错效率会提升很多：

- **首页 / 概览**：集中展示当前运行模式、系统代理开关、TUN 开关以及当前选中订阅的流量与到期时间，适合日常一眼确认代理状态。
- **代理（Proxies）**：展示所有策略组与节点列表。排查问题时建议先在这里切换节点并观察真实网页连通性，而不是只盯着某一次延迟测速数值。
- **订阅（Profiles）**：管理多份机场订阅、更新频率以及专属扩展覆写。如果你有备用机场，记得明确区分“当前激活”的那一份，避免误改配置却以为没生效。
- **连接（Connections）**：这是排查分流是否准确的“显微镜”。每当某个网站打不开或异常耗费流量时，打开连接页搜索域名，就能立刻看到它命中的是哪一条规则、走的是直连还是哪个远端节点。
- **日志（Logs）**：遇到订阅更新失败、内核崩溃、DNS 超时或节点握手报错时，把日志级别临时切到 `info` 或 `debug`，复制关键报错行比反复盲目重装软件有用得多。

---

## 7. 实用诊断命令：快速排查端口、服务与进程冲突

当切换客户端或升级版本后出现“启动失败”“开了代理却没网”“端口被占用”时，用下面几条系统命令往往比反复重装更高效。

### Windows（PowerShell）

```powershell
# 1. 检查默认混合端口 7897 或旧端口 7890 是否被占用
Get-NetTCPConnection -LocalPort 7897,7890 -ErrorAction SilentlyContinue |
  Select-Object LocalAddress,LocalPort,State,OwningProcess

# 2. 查看占用端口的进程名称（将 PID 替换为上一步查到的 OwningProcess）
Get-Process -Id <PID> | Select-Object Id,ProcessName,Path

# 3. 检查 Clash Verge 相关进程是否在运行
Get-Process | Where-Object { $_.ProcessName -match "clash|verge|mihomo" } |
  Select-Object Id,ProcessName

# 4. 通过本地混合端口验证一次基础连通性
curl.exe -x http://127.0.0.1:7897 -I https://example.com
```

### macOS / Linux（Bash）

```bash
# 1. 检查 7897 与 7890 端口监听情况
lsof -nP -iTCP:7897 -sTCP:LISTEN 2>/dev/null || ss -tlnp | grep -E '7897|7890'

# 2. 查看是否残留旧版或重复的内核进程
ps aux | grep -iE 'clash|verge|mihomo' | grep -v grep

# 3. 查看是否存在 TUN 虚拟网卡接口（macOS 多为 utun*，Linux 多为 Meta/Mihomo/tun*）
ip addr show 2>/dev/null || ifconfig | grep -E '^[a-z0-9]+:'

# 4. 测试本地代理端口连通性
curl -x http://127.0.0.1:7897 -I https://example.com
```

---

## 8. 常见误区与高频故障排查表

| 误区或故障现象 | 真实原因 | 建议解决方案 |
| --- | --- | --- |
| “必须先装 Clash 原版，再装 Verge Rev” | 误把图形客户端当成需要底层预装的插件 | Verge Rev 是独立完整包，直接安装即可 |
| “网上的 CFW 中文汉化破解版更稳定” | 来源不明的修改包无法核验代码，极易植入劫持或木马 | 立即卸载停用，改用开源活跃客户端并重置订阅链接 |
| “安装 Verge Rev 后打开是白屏” | 常见于 Windows 缺少 WebView2 或显卡硬件加速异常 | 补装官方 WebView2 运行时，或确认系统图形驱动正常 |
| “提示端口 7897 已被占用，内核启动失败” | 残留旧进程、第二个代理客户端或 Docker/开发工具占用了端口 | 按上文命令定位进程结束冲突，或在设置里更换混合端口 |
| “开启 TUN 模式后弹出需要安装服务模式” | 普通权限进程无权创建虚拟网卡与改动系统路由 | 在设置内安装并激活 Service Mode 后再开启 TUN |
| “旧订阅导入后报错，但 CFW 以前能用” | 旧订阅包含早已被废弃或拼写不规范的字段，Mihomo 校验更严格 | 先更新机场订阅到新版 Clash/Mihomo 格式，或查看 [YAML 报错排查](/knowledge/troubleshooting/subscription-error/) |
| “软件升级后所有网站都打不开” | 系统代理残留指向旧端口，或内核配置重载中断 | 检查并重新开关一次系统代理，查看 Logs 日志里的具体报错行 |

---

## 9. 安全与隐私实践：如何避开山寨下载站与篡改风险

代理工具属于高敏感网络软件，搜索引擎里往往混杂着大量高仿下载站、假冒“中文官网”甚至捆绑木马的广告页。在下载和日常使用 Clash Verge Rev 时，建议严格守住下面四条底线：

1. **认准真实开源发布渠道**：只从可信的开源项目 Release 页面下载，警惕域名里刻意拼凑“clash-official-cn”“free-clash-download”等字样的第三方导航站。
2. **下载后核对 SHA-256 哈希值**：在 Windows PowerShell 中可执行 `Get-FileHash .\安装包文件名.exe -Algorithm SHA256`，与官方 Release 页面公布的校验值逐位比对，确认安装包在传输中未被篡改。
3. **默认保持 `allow-lan: false` 并保护外部控制器**：除非你明确需要在家庭受信内网共享代理，否则不要开启允许局域网连接；若配置了 `external-controller` 供面板连接，请务必搭配随机复杂的 `secret` 密码，不要把 `9090` / `9097` 之类控制端口裸露在公网或公司内网。
4. **切勿同时保留来源不明的旧包**：一旦完成迁移并验证稳定，就把来历不明的旧压缩包和破解修改版彻底删除，并顺手去机场后台重置一次可能曾泄露的订阅链接。

---

## 10. 常见问题解答（FAQ）

### Q1：Clash Verge Rev 和 Clash Verge（原版）是一回事吗？
不是同一个维护分支。原版 Clash Verge 在社区变动后停止了活跃迭代，**Clash Verge Rev** 是社区基于其开源基础接力维护的延续版本（Rev 即 Revision 修订之意），不仅升级到了 Tauri 2 架构、持续跟进 Mihomo 内核，还修复了大量跨平台兼容性、TUN 服务模式和界面交互问题。现在桌面端通常说的“Verge”，默认指的都是 **Clash Verge Rev**。

### Q2：Clash Verge Rev 内置的内核需要我自己手动下载替换吗？
**普通用户完全不需要。** 正式安装包已经内置了当前适配的稳定版 Mihomo 内核，装完直接导入订阅就能用。只有少数想抢先体验最新实验性协议修复、或排查特定内核 bug 的进阶用户，才会在设置界面手动切换内核版本或分支。

### Q3：为什么我的节点在 Clash Verge Rev 里显示成功，但速度没有比旧版 CFW 快？
客户端只负责本地调度与协议解析，**真正决定带宽上限、晚高峰稳定性和跨国延迟的是远端机场线路质量与本地宽带出口**。升级到 Clash Verge Rev 的核心收益是安全更新、更低内存占用以及支持 VLESS Reality、Hysteria2 等更抗干扰的新协议——如果你的节点本身就是老协议或线路拥塞，更换客户端不会凭空增加带宽。

### Q4：Clash Verge Rev 可以和 v2rayN、Hiddify 或公司 VPN 同时开着吗？
**不建议同时开启两个系统的“系统代理”或“TUN 虚拟网卡”。** 多个代理软件同时运行会争抢系统代理设置和默认路由，轻则规则失效，重则整机断网。如果确实需要在公司 VPN 环境下使用，建议把 Clash Verge Rev 保持在本地端口模式，仅为特定程序单独配置代理，避免开 TUN 覆盖企业路由表。

### Q5：旧版 Clash for Windows 的默认端口是 7890，Verge Rev 是 7897，影响使用吗？
对大多数只用系统代理的浏览器用户来说**没有任何影响**，软件会自动把系统代理指向当前设置的混合端口。唯一需要留心的是你以前手动配置过 `http://127.0.0.1:7890` 的程序（例如 Git、终端 `HTTP_PROXY` 环境变量、浏览器 SwitchyOmega 插件或 IDE 代理设置）：迁移后把端口同步改成 `7897`，或者在 Verge Rev 设置里改回 `7890` 即可。

### Q6：开启了系统代理，为什么关闭 Clash Verge Rev 之后网页就打不开了？
绝大多数情况是客户端在退出或遭遇系统强制关闭时，**没有来得及把操作系统的“使用代理服务器”开关还原为关闭状态**，导致浏览器还在傻傻地把所有请求发往已经退出的本地端口。解决办法很简单：打开 Windows「设置 → 网络和 Internet → 代理」（或 macOS 网络代理设置）把代理开关关掉，或者重新打开 Verge Rev 后通过托盘菜单正常退出。

### Q7：Clash Verge Rev 支持导入 V2Ray 或 Shadowsocks 的单节点链接（如 `ss://`、`vless://`）吗？
Clash 系客户端的核心工作模型是以 **YAML 配置文件（含节点、策略组、规则）** 为基础的。如果你手头只有零散的单条节点 URI 链接，通常需要先整理成标准 Mihomo YAML 节点段落，或者使用机场提供的原生 Clash/Mihomo 订阅接口导入。详见 [订阅链接与 YAML 配置文件详解](/knowledge/basics/subscription-and-yaml/)。

---

## 11. 相关教程与延伸阅读

- [Clash 是什么？从原版核心到 Mihomo 生态的清晰科普](/knowledge/basics/what-is-clash/)
- [Clash 订阅链接与 YAML 配置文件是什么？新手图解说明](/knowledge/basics/subscription-and-yaml/)
- [Clash Verge Rev 客户端专题与下载说明](/clients/clash-verge-rev/)
- [Windows 安装 Clash Verge Rev 完整步骤](/knowledge/install/windows-clash-verge-rev/)
- [macOS 安装与权限设置](/knowledge/install/macos-clash-setup/)
- [连接失败排查指南](/knowledge/troubleshooting/connection-failed/) 与 [常见问答总览](/faq/)
- [2027 Clash 机场推荐榜](/clash-airport-ranking/)
