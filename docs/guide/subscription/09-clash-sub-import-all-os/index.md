---
title: Clash订阅导入完整教程：Windows、macOS、Android与iOS
description: 涵盖 Windows、macOS、Android 与 iOS 四大平台的 Clash 订阅链接导入实操指南，包含 Clash Verge Rev、Shadowrocket 与 Stash 的配置步骤、格式校验与常见报错处理。
---

# Clash订阅导入完整教程：Windows、macOS、Android与iOS

无论是刚接触代理工具的新手，还是刚从旧版 Clash 内核迁移到 Mihomo（原 Clash.Meta）生态的用户，正确导入机场订阅都是完成科学上网配置的第一步。不同操作系统、不同客户端对订阅格式的识别逻辑、文件存放路径以及激活流程存在明显差异。本文将围绕 Windows、macOS、Android 与 iOS 四大平台，给出可直接照做的完整操作路径、命令行验证方式与常见问题排查思路。

## 一、导入订阅前的三项基础确认

在把订阅链接粘贴进客户端之前，建议先花一分钟核对以下三点，可以避开八成以上的导入报错：

1. **确认链接协议类型**：主流机场后台通常会同时提供「Clash / Mihomo 订阅」「V2Ray / Base64 通用订阅」「Sing-box 订阅」和「Shadowrocket 订阅」。Clash Verge Rev、Clash Meta for Android、Stash 等客户端需要的是返回 YAML 文本的 **Clash 订阅链接**，而不是 Base64 编码节点串。
2. **确认链接未被截断或转义**：通过聊天工具转发订阅链接时，URL 中的 `&`、`?` 或 `=` 偶尔会被自动转义或换行截断。建议直接从机场面板点击「复制链接」后立刻导入。
3. **确认客户端内核支持当前协议**：如果机场节点使用了 VLESS Reality、Hysteria2 或 AnyTLS 等较新协议，必须使用基于 Mihomo 内核的现代客户端（例如 [Clash Verge Rev](/clients/clash-verge-rev/)、Stash 或最新版的 [Shadowrocket](/clients/shadowrocket/)），停止维护的旧版 Clash 内核会直接报错或跳过节点。

你可以在终端里用一条简单的 `curl` 命令提前检查订阅地址是否能返回合法的 YAML 头部（注意把示例链接替换为自己的真实链接，不要把个人带 token 的链接贴给陌生网站）：

```bash
# 查看响应状态码、订阅流量头信息与前 20 行内容
curl -i -L -A "clash-verge/v2.0" "https://your-provider.example.com/api/v1/client/subscribe?token=YOUR_TOKEN" | head -n 25
```

正常情况下，你会看到 `HTTP/2 200`（或 `HTTP/1.1 200`），响应头可能包含 `subscription-userinfo`（剩余流量与到期时间），正文开头则会出现 `mixed-port:`、`proxies:`、`proxy-groups:` 或 `dns:` 等 YAML 关键字。

## 二、Windows 平台导入步骤（Clash Verge Rev）

在 Windows 10/11 上，推荐优先使用维护活跃、原生集成 Mihomo 内核的 [Clash Verge Rev](/clients/clash-verge-rev/)。

1. **安装与首次启动**：从官方 Release 下载对应架构的安装包（常见 64 位电脑选择 `x64-setup.exe`），安装完成后启动程序。
2. **进入订阅管理页**：点击左侧导航栏的 **「订阅（Profiles）」**，可以看到顶部的远程链接输入框和「导入（Import）」按钮。
3. **粘贴并拉取配置**：将机场后台复制的 Clash 订阅链接粘贴到输入框，点击 **「导入」**。如果机场服务器在国内直连不稳定，可以先切换到手机热点完成第一次拉取，或参考 [Clash订阅链接导入失败怎么办？](/guide/subscription/10-clash-sub-import-failed/)。
4. **激活配置卡片**：这是新手最容易漏掉的一步。导入成功后，订阅列表会出现一张新卡片，**必须用鼠标左键单击该卡片**，看到卡片边框高亮或显示为当前选中状态，内核才会加载其中的节点。
5. **开启系统代理并验证**：前往左侧 **「代理（Proxies）」** 页面确认节点列表已正常显示，再回到 **「设置（Settings）」** 开启 **「系统代理（System Proxy）」**，即可开始正常使用。

Windows 下的配置文件默认保存在当前用户目录的隐藏文件夹中，便于需要时手动备份或排查：

```powershell
# 在 PowerShell 中快速打开 Clash Verge Rev 配置目录
explorer "$env:APPDATA\io.github.clash-verge-rev.clash-verge-rev\profiles"
```

## 三、macOS 平台导入步骤（Clash Verge Rev / Stash）

macOS（Intel 与 Apple Silicon M 系列芯片通用）上的导入流程与 Windows 高度一致，主要区别在于系统权限和配置文件路径。

### 1. 使用 Clash Verge Rev（桌面端首选）

1. 下载 `.dmg` 安装包（M1/M2/M3/M4 芯片选 `aarch64`，Intel 芯片选 `x64`），拖入「应用程序」文件夹。
2. 首次打开若遇到 macOS 提示“无法验证开发者”，请在终端执行一次属性清理或前往「系统设置 → 隐私与安全性」点击仍要打开：

```bash
# 移除下载应用的隔离属性（仅限从官方渠道获取的安装包）
xattr -cr "/Applications/Clash Verge.app"
```

3. 打开软件 → 左侧 **「订阅」** → 粘贴订阅 URL → 点击 **「导入」** → **单击卡片激活**。
4. 若后续需要使用 TUN 虚拟网卡接管终端或桌面应用流量，首次开启时系统会弹出管理员密码框以安装 Service Mode 服务，输入开机密码授权即可。

macOS 端的配置目录位于用户 `Library` 下：

```bash
open "$HOME/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev/profiles"
```

### 2. 使用 Stash for macOS

如果你同时使用 iOS 端的 [Stash](/clients/stash/)，也可以在 macOS 上通过 iCloud 同步配置。打开 Stash → 点击侧边栏 **「配置（Profiles）」** → **「从 URL 下载」** → 粘贴订阅链接并命名保存，随后点选启用即可。

## 四、Android 平台导入步骤（Mihomo / Clash Meta 内核客户端）

安卓阵营目前常见选择包括基于 Mihomo 内核的 Clash Meta for Android（CMFA）以及界面统一的跨平台客户端。不同 App 菜单命名略有差异，但核心步骤完全一致：

1. **打开配置页面**：启动客户端后点击首页的 **「配置（Profiles）」**。
2. **新建远程配置**：点击右上角 `+` 号，选择 **「从 URL 导入（URL）」**。
3. **填写基本信息**：
   - **名称**：建议写成 `机场名-用途`，方便后续管理多份订阅；
   - **URL**：粘贴完整的 Clash / Mihomo 订阅链接；
   - **自动更新**：建议填 `1440`（分钟），即每 24 小时自动同步一次节点变化。
4. **保存并选中**：点击右上角保存图标，等待下载完成。回到「配置」列表后，**点选圆圈单选框激活该配置**。
5. **启动服务**：返回首页，点击 **「已停止 / 点此启动」**，首次启动时安卓系统会弹出 VPN 连接请求，点击「确定」授予权限。

> 提示：部分国产安卓 ROM 的后台省电策略会频繁杀掉代理进程。导入并启动成功后，建议在系统「应用管理 → 电池」中为客户端开启“允许后台活动 / 无限制”，避免锁屏后断连。

## 五、iOS 平台导入步骤（Shadowrocket / Stash）

受限于 App Store 分区与系统机制，iOS 端不能直接运行桌面版 Clash Verge Rev，而是使用 [Shadowrocket](/clients/shadowrocket/)（小火箭）或 [Stash](/clients/stash/) 来兼容机场订阅。

### 1. Shadowrocket（小火箭）

1. 复制机场后台的订阅链接（小火箭对通用 Base64 订阅与 Clash 订阅的节点部分均有良好兼容性，优先复制后台标注为「Shadowrocket 订阅」或「通用订阅」的地址）。
2. 打开 Shadowrocket，点击右上角 **`+`** 号。
3. 将 **「类型（Type）」** 修改为 **`Subscribe`**。
4. 在 **「URL」** 栏粘贴订阅链接，在 **「备注（Remarks）」** 填写易于辨识的名称，点击右上角 **「保存」**。
5. 软件会自动拉取节点列表，回到首页选择一个延迟合理的节点，打开顶部连接开关即可。首次开启同样需要允许 iOS 添加 VPN 配置。

### 2. Stash（原生 Clash YAML 生态）

Stash 对 Mihomo/Clash 的分流规则、策略组（`proxy-groups`）、`rule-providers` 兼容性极佳，适合习惯桌面端规则体系的用户：

1. 在机场后台复制 **「Clash / Stash 订阅链接」**；
2. 打开 Stash → 切换到底部 **「首页」** 或 **「配置」** 标签 → 点击 **「当前配置」** 右侧切换按钮；
3. 选择 **「下载配置 / 从 URL 导入」**，粘贴链接并保存；
4. 下载完成后在列表中点击该配置使其显示绿色对勾，返回首页开启代理开关。

## 六、四大平台导入差异速查表

| 平台 | 推荐客户端 | 订阅类型要求 | 是否需要手动激活配置 | 常见权限弹窗 |
| --- | --- | --- | --- | --- |
| Windows | Clash Verge Rev | Clash / Mihomo YAML | 是（单击卡片） | 防火墙放行、TUN 服务权限 |
| macOS | Clash Verge Rev / Stash | Clash / Mihomo YAML | 是（单击卡片/列表） | Gatekeeper 校验、管理员密码 |
| Android | Mihomo 内核客户端 | Clash / Mihomo YAML | 是（选中单选框） | VPN 连接请求、后台保活 |
| iOS | Shadowrocket / Stash | 通用或 Clash YAML | Stash 需点选启用 | 添加 VPN 配置、Face ID/密码 |

## 七、订阅管理与后续进阶

成功完成首次导入后，如果你想让多设备、多机场的使用体验更稳定，建议接着了解以下主题：

- 导入失败或提示超时：查看 [Clash订阅链接导入失败怎么办？](/guide/subscription/10-clash-sub-import-failed/)；
- 担心订阅地址临时失联：学习 [Clash配置文件如何下载、导入和备份？](/guide/subscription/11-clash-config-download-backup/)；
- 想要自动同步节点变化：参考 [Clash如何设置自动更新订阅？](/guide/subscription/16-clash-auto-update-sub/)；
- 需要筛选稳定服务商：浏览 [Clash 机场排行榜](/clash-airport-ranking/) 与 [客户端总览](/clients/)。

## 常见问题（FAQ）

**Q1：同一条订阅链接可以同时导入到电脑和手机吗？**  
大多数机场允许同一账号在多台设备上导入同一条订阅，但会限制**同时在线设备数（IP 数）**或**峰值速率**。只要没有超出套餐允许的在线数，多端导入没有问题；如果发现频繁掉线，请在机场后台核对设备数限制。

**Q2：为什么我点击「导入」后提示成功，但「代理」页里一个节点都没有？**  
最常见原因是导入后没有**单击激活该配置卡片**；其次是机场套餐已到期、流量耗尽，或者返回的配置里使用了当前客户端内核不支持的新协议。更多排查步骤可查看 [订阅常见问题](/faq/subscription/)。

**Q3：把订阅链接导入后，机场后台重置了订阅地址会怎样？**  
重置订阅后旧链接中的 token 会立即失效，客户端下次更新时会报 `401`、`403` 或 `404` 错误。此时只需删除失效配置，重新复制新链接导入即可。

**Q4：iOS 上已经买了 Shadowrocket，还有必要买 Stash 吗？**  
如果只是日常选节点上网、用基础分流规则，Shadowrocket 完全够用；如果你深度依赖 Clash 的复杂策略组、自定义 YAML 覆写或希望与桌面端 Clash Verge Rev 共用同一份配置文件，Stash 的规则体验会更一致。
