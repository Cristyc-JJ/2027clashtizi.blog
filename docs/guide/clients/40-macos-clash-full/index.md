---
title: macOS Clash客户端安装、配置与使用指南（2027版）
description: 全面介绍 macOS（Apple Silicon M 系列与 Intel）安装 Clash Verge Rev 等 Mihomo 客户端的步骤、绕过损坏提示、与 Stash/Karing/Hiddify 对比、增强模式与权限配置。
---

# macOS Clash客户端安装、配置与使用指南

在 macOS 上寻找 Clash 客户端时，很多用户会遇到两个常见困惑：第一，老教程里推荐的 ClashX / ClashX Pro 和 Clash for Windows 早就停止更新归档了，现在应该用哪款？第二，从 GitHub 下载的 `.dmg` 安装包首次打开时，系统经常提示「已损坏，无法打开」或「无法验证开发者」。

这篇指南将从 macOS 生态演进讲起，帮你区分原版归档工具、基于 **Mihomo（Clash Meta）内核** 的现代开源客户端以及 App Store 里的第三方兼容应用，并完整演示安装、权限授权、订阅配置、增强模式与故障排查。想快速查看所有平台下载入口，可随时回到[客户端下载中心](/clients/)或[跨平台选择常见问题](/faq/platform/)。

## 一、macOS 客户端生态现状：三类工具怎么选

macOS 的代理客户端生态比 Windows 更分散，主要可以分为以下三类：

| 类型 | 代表软件 | 内核与架构 | 费用与获取方式 | 适用人群 |
| --- | --- | --- | --- | --- |
| 原版归档生态 | ClashX、Clash for Windows (macOS) | 原版 Clash 核心 | 已停止维护归档 | 仅存历史参考，不建议新装 |
| Mihomo 开源生态 | Clash Verge Rev、FlClash | Mihomo (Clash Meta) | 免费开源（GitHub Releases） | 追求免费、活跃更新与桌面规则掌控力的用户 |
| 第三方兼容/独立生态 | Stash、Karing、Hiddify、sing-box | 独立 Clash 兼容核 / sing-box / 多核 | Stash 为付费买断；Karing/Hiddify 免费 | 需要苹果生态同步、原生 UI 或极简跨端体验的用户 |

如果你偏爱免费开源且功能全面的桌面端工具，首选 **[Clash Verge Rev](/clients/clash-verge-rev/)**；如果你同时拥有 iPhone/iPad 并希望使用 iCloud 同步配置、更贴近 macOS 原生审美的界面，可以考虑付费买断的 **[Stash](/clients/stash/)**（详细对比见[Stash 和 Clash 客户端如何选择？](/guide/clients/44-stash-vs-clash/)）；如果你想在多平台统一一套配置且不想研究太多 YAML 参数，**[Karing](/clients/karing/)** 或 **[Hiddify](/clients/hiddify/)** 也是值得了解的免费替代品。

## 二、选包提醒：分清 Apple Silicon 与 Intel 芯片

macOS 目前存在两种 CPU 架构，下载错安装包会导致无法运行或依赖 Rosetta 2 转译降低效率。

查看本机芯片的方法：点击屏幕左上角苹果图标 `` → **「关于本机」**：

- 如果「芯片」一栏显示 **Apple M1 / M2 / M3 / M4** 等字样：下载文件名包含 **`aarch64.dmg`** 的版本。
- 如果「处理器」一栏显示 **Intel Core**：下载文件名包含 **`x64.dmg`** 的版本。

确认架构后，直接前往官方 Releases 下载对应 `.dmg` 文件。切记不要使用陌生网站转载的安装包，更不要关闭整个 macOS 的 SIP（系统完整性保护）来运行所谓「破解版」。

## 三、安装与解决「已损坏 / 无法验证开发者」提示

将下载好的 `.dmg` 文件双击挂载，把 **Clash Verge** 图标拖拽到 `Applications`（应用程序）文件夹中。由于开源桌面应用通常未购买每年收费的苹果开发者签名证书，首次双击打开时，macOS Gatekeeper 往往会拦截并弹出警告。

### 解决方法一：系统设置放行（推荐新手）

1. 先点击警告框的「取消」或「完成」（不要点「移到废纸篓」）。
2. 打开 **「系统设置」→「隐私与安全性」**。
3. 向下滚动到「安全性」区域，找到提示「已阻止使用 Clash Verge，因为来自身份不明的开发者」的条目。
4. 点击右侧 **「仍要打开」**，输入开机密码或使用触控 ID 确认，即可正常启动。

### 解决方法二：终端移除隔离属性（提示「已损坏」时使用）

如果弹窗直接显示「应用已损坏，无法打开，你应该将它移到废纸篓」，通常是苹果的 Quarantine 隔离标记导致的，并非文件真的损坏。打开「终端（Terminal）」，执行以下命令（注意替换为你实际的应用名路径）：

```bash
sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"
```

回车后输入开机密码（输入时屏幕不会显示字符，输完直接按回车）。执行完毕后重新双击打开应用即可。

## 四、导入订阅、激活配置与基础设置

成功进入 Clash Verge Rev 界面后，基本流程与 Windows 一致，具体可参考以下步骤：

1. 在服务商后台复制 **Clash / Mihomo 订阅链接**（若还未选定服务商，可参阅[2027 Clash 机场推荐榜](/clash-airport-ranking/)）。
2. 左侧进入 **「订阅（Profiles）」**，粘贴链接并点击 **「导入」**。
3. 单击导入好的配置卡片使其高亮激活，再右键「编辑信息」设置自动更新周期（建议 12 或 24 小时）。
4. 切换左侧 **「代理（Proxies）」** 页，确保顶部模式为 **「规则（Rule）」**。
5. 回到 **「设置（Settings）」**，打开 **「系统代理（System Proxy）」**。首次开启时 macOS 可能提示输入密码以修改网络代理配置，允许即可。

### 菜单栏快捷键与托盘管理

macOS 用户的日常操作几乎都可以直接在屏幕右上角顶部菜单栏图标完成：无需打开主窗口，就能一键开关系统代理、切换 TUN 模式、切换规则/全局模式以及选择常用节点。如果在刘海屏 MacBook 上菜单栏图标被遮挡，可以适当精简不常用图标或调整排列顺序。

## 五、TUN 虚拟网卡模式与权限说明

在 macOS 上使用终端（如 `brew`、`git`、`pip`、`npm`、Docker）或部分桌面应用时，仅靠「系统代理」往往无法接管全部流量。这时就需要开启 **TUN 模式**。

### 配置流程

1. 在「设置」中找到 **「服务模式（Service Mode）」** 或权限安装入口，点击安装并输入管理员密码。
2. 安装完成后，开启 **「TUN 模式」** 开关。
3. 此时客户端会在 macOS 中建立 `utun` 虚拟网卡接口，把原本不读系统代理的 CLI 工具与 UDP 流量一并纳入分流规则。

### macOS 使用 TUN 的注意事项

- **与系统 VPN 配置共存问题**：如果同时开启了企业 VPN（如 Cisco AnyConnect、WireGuard、Tailscale）或 iCloud 专用代理（Private Relay），可能会产生路由优先级冲突。排障时建议先关闭其他 VPN 工具和专用代理，只保留单一接管入口。
- **终端临时代理替代方案**：如果你不想常驻 TUN 模式，也可以只开「系统代理」，然后在终端 `~/.zshrc` 里按需设置临时代理别名，仅在执行海外依赖拉取命令时手动导出 `http_proxy` 与 `https_proxy`（端口与 Clash Verge Rev 设置页中的混合端口保持一致）。
- **DNS 解析冲突**：如果连接公司内网域名失败，检查是否被 fake-ip 模式劫持，可将公司内网域名加入 Clash Verge Rev 的覆写直连规则或 `fake-ip-filter` 列表中。

## 六、macOS 常见问题排查

1. **退出软件后 Safari/Chrome 仍无法上网**：可能是异常强退导致系统网络设置里仍保留了 `127.0.0.1` 代理地址。进入「系统设置 → 网络 → 当前连接的 Wi-Fi / 以太网 → 详细信息 → 代理」，手动关闭网页代理（HTTP/HTTPS）和 SOCKS 代理即可恢复。
2. **「代理」页节点全部显示 Timeout**：先确认 Mac 系统日期时间是否为自动同步（时间误差过大会导致 TLS/Reality 校验失败）；其次确认是否开启了「直连」模式或订阅已过期。
3. **升级版本后配置丢失了吗？**：正常覆盖替换 `Applications` 里的 `.app` 不会删除用户数据（配置文件存放在用户目录的 Application Support 中）。但做大版本跨代升级前，仍建议先备份自定义覆写脚本。
4. **想了解其他苹果设备方案**：iPhone / iPad 无法直接安装桌面 `.dmg`，需要通过 App Store 获取工具，可继续阅读[iPhone Shadowrocket 与 Clash 订阅兼容性说明](/guide/clients/42-ios-shadowrocket-clash/)。如果你同时使用 Windows 电脑，也可以对照[Windows Clash Verge Rev 完整安装和使用教程](/guide/clients/39-windows-verge-rev-full/)保持双端配置思路一致。

## 七、总结

在 macOS 上，彻底告别已归档的老版 ClashX、改用 **Mihomo 内核的 Clash Verge Rev**，配合分清 `aarch64` / `x64` 架构与正确的 Gatekeeper 放行步骤，就能获得既免费开源又稳定顺畅的体验。如果更看重苹果生态颜值、原生 SwiftUI 体验以及 iPhone/Mac 多端 iCloud 同步，则可以进一步评估 Stash。
