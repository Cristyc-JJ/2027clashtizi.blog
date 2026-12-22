---
title: iPhone Shadowrocket与Clash订阅兼容性说明（2027版）
description: 详细解释 iPhone/iPad 上 Shadowrocket（小火箭）与 Clash/Mihomo 订阅的兼容性边界：哪些节点与字段能直接导入、哪些规则会丢失、何时该改用 Stash 或 Karing，以及美区 App Store 获取提醒。
---

# iPhone Shadowrocket与Clash订阅兼容性说明

由于苹果 iOS 系统的沙盒机制和 App Store 审核规则，iPhone 和 iPad 上**从来没有存在过「官方开源原版 Clash」**。在苹果移动设备上，用户接触最多的工具是 **Shadowrocket（俗称小火箭）**、**Stash**、**Karing**、**Hiddify** 以及 **sing-box** 等第三方兼容或独立内核应用。

很多新手买好了主打 Clash 生态的机场服务后，常会有一个疑问：**「我手里有 Clash 订阅链接，能不能直接塞进 Shadowrocket 里用？会不会丢失节点或者分流规则？」** 这篇文章就把 Shadowrocket 与 Clash/Mihomo 订阅的兼容性讲透，并给出不同需求下的选型建议。各平台完整入口可参考[客户端下载中心](/clients/)和[跨平台选择常见问题](/faq/platform/)。

## 一、先说结论：能用，但「节点兼容」≠「配置完全等价」

简单概括两者的关系：

- **节点列表层面**：现代版本的 [Shadowrocket](/clients/shadowrocket/) 兼容解析绝大多数常见的 Clash/Mihomo YAML 订阅链接，能直接把里面的节点（Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC 等）拉取出来正常连接。
- **规则与策略组层面**：**不等价**。Clash 的核心价值在于完整的 YAML 策略组、复杂的 `rule-providers`、脚本覆写和 `fallback/url-test` 逻辑；Shadowrocket 虽然能解析部分基础规则，但遇到 Mihomo 专有扩展语法或复杂多层嵌套规则时，往往只提取节点，或者需要改用它自己的一套模块（`.sgmodule`）与配置规则（`.conf`）。

因此，如果你只是想「快速导入节点、选一个可用线路、用现成默认分流上网」，Shadowrocket 足够好用且省心；但如果你非常看重机场精心编排的 Clash 分流规则、策略组切换和桌面/手机端高度一致的配置体验，**[Stash](/clients/stash/)** 会是更对口的选择。

## 二、生态区分：分清三类概念

在 iOS 上讨论兼容性时，一定要区分清楚下面三层：

1. **原版已归档 Clash**：指原桌面端和安卓端的开源核心，早已停止更新，iOS 从未有过官方版本。
2. **Mihomo（Clash Meta）生态**：当前主流 Clash 桌面与安卓客户端（如 Clash Verge Rev、FlClash、CMFA）所依赖的活跃内核，支持最新的传输协议与规则扩展。
3. **iOS 第三方应用**：
   - **Shadowrocket**：老牌独立工具，协议覆盖极广，价格相对较低，支持直接订阅节点链接或解析主流格式，但配置语法属于自己的体系（类似 Surge/Loon 风格的 conf 规则）。
   - **Stash**：定位为 iOS/macOS 平台对 Clash/Mihomo 配置兼容性最强的商业客户端，原生围绕 Clash YAML 设计。
   - **Karing / Hiddify / sing-box**：免费的多核或 sing-box 生态客户端，跨平台一致性好。

## 三、Shadowrocket 兼容 Clash 订阅的详细边界

下面这张表能帮你快速判断哪些内容可以直接迁移，哪些需要手动调整：

| 订阅元素 | Shadowrocket 处理情况 | 实际影响与建议 |
| --- | --- | --- |
| 常规节点（SS / VMess / Trojan / VLESS / Hysteria2 / TUIC） | 基本完整支持 | 确保 App 更新到 App Store 最新版本，新协议需新版本内核支持 |
| 机场通用订阅链接（非 Clash 专用） | 支持极佳 | 很多服务商专门提供「Shadowrocket 订阅」按钮，优先复制专用链接 |
| 直接粘贴 Clash YAML 订阅链接 | 多数可自动提取节点 | 适合服务商只提供一条统一 Clash 链接的情况；但可能忽略高级参数 |
| `proxy-groups`（多层策略组） | 部分映射，不保证完全一致 | 若依赖机场的多级 AI / 流媒体自动切换组，体验可能与桌面端不同 |
| `rule-providers`（外部规则集） | 无法 1:1 等价执行 | 建议搭配 Shadowrocket 自己的分流配置文件使用 |
| `script` / 覆写脚本 / 特殊 DNS 字段 | 不支持直接执行 | 需要改用 Shadowrocket 的模块或本地配置功能 |

### 实操建议：优先复制「专用订阅」而不是硬塞

登录你的服务商后台（选服务商可参阅[2027 Clash 机场推荐榜](/clash-airport-ranking/)），看看「一键导入 / 复制订阅」菜单里有没有单独的 **Shadowrocket（小火箭）** 或 **通用订阅** 选项。如果服务商提供了 Shadowrocket 专用链接，优先用专用链接，稳定性最好、节点参数匹配度最高。如果只提供了一个 Clash 订阅链接，再直接粘贴进 Shadowrocket 测试拉取。

## 四、在 iPhone 上导入订阅的正确步骤

1. **获取正版应用**：Shadowrocket 不在中国大陆区 App Store 上架，需要使用非国区 Apple ID（如美区）自行购买正版下载。**千万不要在第三方网站登录陌生人提供的共享 Apple ID 来下载应用**，避免触发 iCloud 锁机或隐私泄露风险。
2. **添加订阅**：
   - 打开 Shadowrocket，点击右上角 **`+`** 号。
   - **类型（Type）** 选择 **`Subscribe`**。
   - **URL** 粘贴复制好的订阅链接。
   - **备注（Remark）** 填写易识别的名称。
   - 点击右上角「保存」。
3. **开启自动更新**：进入底部 **「设置」→「订阅」**，打开 **「打开时更新」** 或后台自动更新，避免长期用旧节点列表。
4. **设置全局路由**：回到首页，在 **「全局路由」** 一栏中选择 **「配置（Config）」**（相当于 Clash 的规则分流模式），日常不要长期停留在「代理（全局）」，以免国内 App 访问变慢或耗费流量。
5. **首次连接授权**：选中一个节点，打开顶部连接开关，按系统提示允许添加 VPN 配置并验证面容/密码即可。

## 五、Shadowrocket、Stash、Karing 在 iPhone 上怎么选？

- **选 Shadowrocket**：预算敏感、只求稳定好用的「工具型」用户，或者需要导入各种杂项单节点链接（包括老协议与新协议混合）。
- **选 Stash**：希望把桌面端（Clash Verge Rev）精心调试好的 Clash YAML 配置和规则组原汁原味带到 iPhone 上，且需要 iPhone/iPad/Mac 通过 iCloud 无缝同步（可进一步阅读[Stash 和 Clash 客户端如何选择？](/guide/clients/44-stash-vs-clash/)）。
- **选 Karing / Hiddify**：不想付费购买 App、希望在 Windows / Android / iOS 之间免费统一使用体验的新手（查看 [Karing](/clients/karing/) 和 [Hiddify](/clients/hiddify/) 页面）。

## 六、iPhone 使用中的常见疑问

1. **导入 Clash 链接后只看到几个节点，或者报错**：先检查 Shadowrocket 是否为 App Store 最新版本；如果服务商有专门的 Shadowrocket 订阅转换按钮，切换过去重新导入。
2. **开启小火箭后微信图片慢或打车软件定位异常**：检查首页「全局路由」是不是误选成了「代理」；改为「配置」即可让国内主流流量直连。
3. **锁屏后偶尔断开**：iOS 会严格限制后台内存占用（尤其是同时打开多个大型游戏或相机后），如果规则集加载过大更容易被系统回收，适当精简不必要的外部规则模块可以明显改善稳定度。
4. **和桌面端一起看**：如果你电脑端使用 macOS 或 Windows，可以配合[macOS Clash 客户端安装、配置与使用指南](/guide/clients/40-macos-clash-full/)和[Windows Clash Verge Rev 完整安装和使用教程](/guide/clients/39-windows-verge-rev-full/)建立清晰的多端配置习惯。

## 七、总结

iPhone 上用 Shadowrocket 导入 Clash 订阅，**解决「连上节点」完全没问题，但不要期待它能 100% 复刻 Mihomo 内核的全部 YAML 规则与脚本能力**。最好的做法是：优先使用服务商提供的 Shadowrocket 专用订阅，把全局路由设为「配置」；如果你是重度 Clash 规则玩家并追求多端苹果生态同步，再考虑直接升级到 Stash。
