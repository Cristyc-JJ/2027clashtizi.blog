---
title: Clash如何设置自动更新订阅？
description: 详解在 Clash Verge Rev、Android 与 iOS 客户端中合理设置订阅自动更新间隔、更新通道（直连/代理）与 `proxy-providers` 定时刷新参数，避免频繁请求触发限流。
---

# Clash如何设置自动更新订阅？

机场节点并不会永远一成不变：IP 可能会因为被封禁而轮换、某些地区可能会扩容新增专线、老旧协议也可能会逐步下线。如果一直不更新订阅，客户端里存着的节点就会慢慢“老化”失联；但如果更新得过于频繁，又容易触发机场服务器的频率限制（`429`）。本文介绍如何在四大平台把自动更新设置得既省心又稳妥。

## 一、自动更新间隔设多少最合适？

客户端里的自动更新单位通常有两种：图形界面里多为 **分钟**，而手写 YAML 的 `proxy-providers` 里则是 **秒**。这是最容易写错的一个地方：

| 推荐场景 | 分钟（GUI 界面） | 秒（YAML `interval`） | 说明 |
| --- | --- | --- | --- |
| 日常主力机场（推荐） | `1440` | `86400` | 每 24 小时更新一次，兼顾及时与低风控 |
| 节点变动较频繁的机场 | `720` | `43200` | 每 12 小时更新一次 |
| 稳定备用 / 按量机场 | `4320`～`10080` | `259200`～`604800` | 每 3–7 天更新一次，减少无效请求 |
| 不建议的激进设置 | `< 60` | `< 3600` | 容易触发机场 WAF 限流或临时封 token |

记住一句话：**绝大多数人把自动更新设为 `1440` 分钟（每天一次）就是最优解。** 如果某天机场发公告刚更换了入口 IP，直接手动点一次刷新按钮即可，完全没必要让客户端每小时去敲一次服务器。

## 二、Windows / macOS（Clash Verge Rev）设置步骤

在 [Clash Verge Rev](/clients/clash-verge-rev/) 中，每张订阅卡片都可以独立设置自己的自动更新规则：

1. 打开 Clash Verge Rev，进入左侧 **「订阅（Profiles）」**；
2. 找到目标订阅卡片，**鼠标右键 → 「编辑信息（Edit Info）」**；
3. 在弹出的窗口中，找到以下关键选项：
   - **更新间隔（Update Interval）**：填写 `1440`（单位为分钟；填写 `0` 则表示关闭自动更新，仅手动刷新）；
   - **通过代理更新（Use Proxy）**：根据你当前网络环境决定。如果机场订阅域名在国内直连顺畅，保持关闭（直连更稳，不依赖当前节点好坏）；如果直连总是超时，再开启此选项。
   - **系统代理/默认 UA**：除非机场明确要求自定义 User-Agent，否则保持默认即可。
4. 点击 **「保存（Save）」** 立即生效。

如果你想进一步排查自动更新一直失败的问题，可以对照 [Clash订阅更新失败怎么办？](/guide/subscription/12-clash-sub-update-failed/) 逐项检查通道与域名。

## 三、Android（Mihomo 内核客户端）设置步骤

安卓客户端由于受到系统后台休眠和省电策略影响，自动更新稍微多一步注意：

1. 打开客户端 → 进入 **「配置（Profiles）」**；
2. 点击对应配置右侧的 **更多菜单（`⋮`） → 「编辑（Edit）」**；
3. 找到 **「自动更新（Auto Update）」** 选项，填写 `1440`（分钟）并勾选启用；
4. 点击右上角保存按钮。

**安卓保活提示**：部分安卓手机（尤其是小米、华为、OPPO、vivo 等国产 ROM）会在息屏一段时间后强行冻结后台任务，导致自动更新错失执行时机。只要平时你每天会打开一次客户端或连网，软件在下次唤醒时通常会补一次更新；如果你非常依赖后台静默刷新，记得在系统电池设置中放开该应用的后台限制。

## 四、iOS（Shadowrocket / Stash）设置步骤

受限于 iOS 系统严格的后台执行机制，苹果设备上的自动更新表现与桌面端略有不同：

### 1. Shadowrocket（小火箭）

1. 打开 [Shadowrocket](/clients/shadowrocket/) → 切换到底部 **「设置（Settings）」**；
2. 找到 **「订阅（Subscribe）」** 选项；
3. 开启 **「打开时更新（Update on Open）」** 或 **「后台自动更新（Update in Background）」**；
4. 个人更推荐只开启 **「打开时更新」**，既省电又能保证每次打开软件时拉取到最新节点。

### 2. Stash

1. 打开 [Stash](/clients/stash/) → 进入 **「配置（Profiles）」**；
2. 点击目标配置右侧的设置图标/编辑按钮；
3. 将 **「自动更新间隔」** 设为 `24 小时`（或 `1440 分钟`），按需开启或关闭「通过代理更新」；
4. 如果你同时在 macOS 和 iOS 使用 Stash 并开启了 iCloud 同步，只需在一台设备上更新即可，避免两台设备同时频繁请求同一个订阅接口。

## 五、手写 YAML：在 `proxy-providers` 与 `rule-providers` 中设置自动更新

如果你是用 [Clash如何添加多个机场订阅？](/guide/subscription/13-clash-multiple-subscriptions/) 里的 `proxy-providers` 方案来合并多机场，或者自己维护了外部规则集（`rule-providers`），自动更新频率是直接写在 YAML 里的（注意单位是**秒**）：

```yaml
proxy-providers:
  main_airport:
    type: http
    url: "https://provider.example.com/sub?token=YOUR_TOKEN"
    # 86400 秒 = 24 小时
    interval: 86400
    path: ./providers/main_airport.yaml
    # 仅在需要时用节点健康检查
    health-check:
      enable: true
      interval: 300
      url: https://www.gstatic.com/generate_204

rule-providers:
  reject_list:
    type: http
    behavior: domain
    format: mrs
    url: "https://example.com/rules/reject.mrs"
    # 规则集通常 24~48 小时更新一次足够
    interval: 86400
    path: ./ruleset/reject.mrs
```

**区分两个易混淆的 `interval`**：

- 外层 `provider` 下的 `interval: 86400`：控制多久去机场**重新拉取一次订阅文件**（单位：秒，建议 43200–86400）；
- 内层 `health-check` 下的 `interval: 300`：控制多久对本地已有的节点做一次**连通性/延迟测速**（单位：秒，建议 300–600）。

## 六、什么时候应该关闭自动更新？

虽然大多数情况推荐开启自动更新，但下面三种场景建议**手动关闭**（设为 `0`）：

1. **你自己深度修改过某个配置文件且没用 Merge 覆写**：自动更新会直接覆盖掉你的手工修改；
2. **订阅即将过期且你不打算续费**：避免过期后每次打开软件都弹出更新失败提示，最好直接按 [Clash如何删除失效订阅和重复配置？](/guide/subscription/14-clash-clean-invalid-subs/) 清理掉；
3. **你正在机场大故障期间使用本地稳定备份**：防止自动更新把还能用的缓存或临时修复后的配置又刷回报错状态。

## 七、延伸阅读

- [Clash订阅更新失败怎么办？](/guide/subscription/12-clash-sub-update-failed/)
- [Clash配置文件如何下载、导入和备份？](/guide/subscription/11-clash-config-download-backup/)
- [Clash如何管理多个配置文件？](/guide/subscription/17-clash-manage-profiles/)
- [订阅常见问题](/faq/subscription/)

## 常见问题（FAQ）

**Q1：设置自动更新为 `1440` 分钟后，是不是每天固定凌晨某一点更新？**  
不一定。多数客户端是从你**上次成功更新的时间**往后推算 1440 分钟；如果到点时电脑处于关机或休眠状态，客户端通常会在你下次开机打开软件时自动补执行这次更新。

**Q2：开启了自动更新，会把我自己添加的「全局 Merge 覆写规则」冲掉吗？**  
不会。Clash Verge Rev 的覆写/扩展配置（Merge/Script）是独立保存的，每次订阅更新完之后，客户端会自动把你的覆写重新叠加到新配置上。

**Q3：为什么我的自动更新总是提示成功，但机场后台说我最近没有拉取新订阅？**  
请核对是否误导入了本地（`Local`）配置而非远程（`Remote`）配置，或者是不是使用了带有缓存的第三方订阅转换地址（转换后端有时会缓存旧订阅几小时）。

**Q4：手机端一直开着自动更新会很费流量吗？**  
不会。一份 Clash YAML 配置文件通常只有几十 KB 到几百 KB，哪怕每天更新一次，一个月消耗的流量也只有几 MB，完全可以忽略不计。
