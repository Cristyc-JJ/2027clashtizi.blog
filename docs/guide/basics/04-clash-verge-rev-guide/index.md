---
title: Clash Verge Rev是什么？2027完整安装与使用教程
description: 详解Clash Verge Rev的功能定位、Mihomo内核架构、Windows/macOS/Linux下载安装步骤、订阅导入、系统代理与TUN模式配置、覆写脚本示例及常见问题排查。
---

# Clash Verge Rev是什么？2027完整安装与使用教程

**直接回答**：**Clash Verge Rev** 是目前桌面端（Windows、macOS、Linux）最活跃的开源代理图形客户端之一，它基于 Tauri 轻量框架构建，默认内置 **Mihomo（原 Clash Meta）** 内核（与已归档的 `Dreamacro/Clash` 原版内核不同）。它负责提供订阅管理、节点测速、模式切换、规则覆写、系统代理与 TUN 虚拟网卡开关等界面功能，是目前替代已停更 Clash for Windows 的主流桌面选择。

如果你需要快速进入工具下载页，可以直接访问 [Clash Verge Rev 客户端专页](/clients/clash-verge-rev/)。下面按原理、准备、安装、进阶配置与排错五个部分完整展开。

## 一、为什么 2027 年桌面端首选 Clash Verge Rev

原版 Clash for Windows 停止维护后，桌面用户曾面临界面老旧、内核不兼容新协议、安全修复缺失等问题。Clash Verge Rev 在原 Clash Verge 基础上继续活跃迭代，具备几个对普通用户和开发者都很实用的特性：

1. **轻量低占用**：基于 Tauri（WebView + Rust）而非重型 Electron，日常驻留后台的内存占用显著低于老式桌面客户端。
2. **默认搭载 Mihomo 内核**：开箱即可支持 VLESS Reality、Hysteria2、TUIC、Shadowsocks、Trojan、VMess 等主流协议与 `GEOSITE`、`mrs` 规则集。
3. **非破坏性配置覆写（Merge / Script）**：无需直接改动机场下发的原始 YAML 文件，就能叠加自己的分流规则、DNS 或端口设置，订阅自动更新后自定义内容依然保留。
4. **原生支持系统代理与 TUN 服务模式**：日常网页走系统代理，命令行/游戏/容器流量可按需切换 TUN 虚拟网卡。

如果你想进一步理解客户端和底层内核的关系，可搭配阅读 [Clash和Mihomo有什么区别？](/guide/basics/03-clash-vs-mihomo/)。

## 二、安装前准备

- **确认系统与架构**：
  - Windows 10/11（64 位 `x64` 或 `ARM64`），推荐系统已安装 WebView2 运行时（Windows 11 默认自带）。
  - macOS 12+（区分 `aarch64` Apple Silicon 与 `x64` Intel）。
  - Linux（常见发行版可选 `.deb`、`.rpm` 或 `.AppImage`）。
- **核对下载来源**：务必从官方开源仓库或可信索引（如 [客户端下载中心](/clients/)）获取，切勿使用搜索引擎广告位里的“高速破解版”“官方中文付费版”。
- **准备有效订阅**：若还没有可用节点，可参考 [2027 Clash 机场推荐榜](/clash-airport-ranking/) 挑选支持 Clash/Mihomo 订阅的方案。

## 三、分步骤安装与首次配置教程

### 步骤 1：按平台完成安装

- **Windows**：
  1. 下载 `Clash.Verge_x.x.x_x64-setup.exe`（安装包）或便携版；新手推荐安装版，权限与服务模式更省心。
  2. 双击安装，建议使用默认英文目录，完成后启动程序。
  3. 遇到 Windows 防火墙弹窗时允许访问网络。
- **macOS**：
  1. 下载对应芯片的 `.dmg` 文件并把 `Clash Verge` 拖入 `/Applications`。
  2. 若首次启动提示“已损坏”或“无法验证开发者”，在系统 **隐私与安全性** 中允许打开；必要时可在终端解除隔离属性（请确保安装包来源可靠）：

```bash
# macOS 解除可信下载包的 Quarantine 属性（仅对官方来源安装包使用）
sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"
```

- **Linux（以 Debian/Ubuntu 为例）**：

```bash
# 安装 .deb 包并自动补齐依赖
sudo apt install ./clash-verge_*_amd64.deb
```

### 步骤 2：确认内核与基础设置

打开 Clash Verge Rev，进入左侧 **设置（Settings）**：

1. **语言（Language）**：可切换为简体中文。
2. **混合端口（Mixed Port）**：默认通常为 `7897`（如果本机已有软件占用该端口，可在设置中改为其他未占用端口如 `7898`）。
3. **Clash 内核（Clash Core）**：确认选择的是 `Mihomo`（不是旧版原版内核）。
4. **开机自启 / 静默启动**：建议先完成首次连接测试后再按需开启。

### 步骤 3：导入订阅并激活

1. 进入左侧 **订阅（Profiles）**。
2. 把你的订阅 URL 粘贴到顶部输入框，点击 **导入（Import）**。
3. 看到新卡片出现后，**单击该卡片激活**。
4. 右键该卡片可进入“编辑信息”，建议将 **自动更新间隔** 设为 `1440` 分钟（24 小时）。

关于订阅链接的结构、User-Agent 与更新异常排查，见 [Clash订阅链接是什么？](/guide/basics/06-clash-subscription-link/)。

### 步骤 4：选择模式与节点

1. 进入左侧 **代理（Proxies）**。
2. 顶部模式选择 **规则（Rule）**（三种模式的详细差异见 [全局、规则、直连模式对比](/guide/basics/08-clash-modes-difference/)）。
3. 在主策略组里点击测速图标，选择延迟正常的节点。

### 步骤 5：开启系统代理（推荐）或 TUN 模式（按需）

- **日常首选——系统代理（System Proxy）**：在 **设置** 页打开“系统代理”开关即可接管浏览器与多数桌面应用。
- **进阶场景——TUN 模式（虚拟网卡）**：如果遇到某些桌面端软件、游戏客户端或 WSL/终端工具不读取系统代理，可以：
  1. 在 **设置** 中先安装并启用 **服务模式（Service Mode）**（Windows 会申请管理员权限注册后台服务，macOS 会请求系统密码）；
  2. 服务模式变为绿色运行状态后，再打开 **TUN 模式** 开关。

注意：**不要无故同时乱改系统 DNS 和多个代理软件的虚拟网卡**，否则容易出现局域网打印机连不上或 DNS 回环。

## 四、进阶技巧：用“全局扩写 / Merge”安全添加自定义规则

Clash Verge Rev 最值得掌握的进阶功能是 **覆写（Merge / 扩写配置）**。比如你想强制让某个公司内网域名直连、让某个开发域名走代理，可以直接在 **订阅 → 全局扩展配置** 中写入 YAML 片段，而不用直接修改机场订阅原文：

```yaml
# 示例：Clash Verge Rev 全局扩展规则（Merge 写法）
prepend-rules:
  # 公司内网域名强制直连
  - DOMAIN-SUFFIX,internal.corp.local,DIRECT
  # 指定开发文档域名走主策略组 PROXY
  - DOMAIN-SUFFIX,example-docs.dev,PROXY

append-rules:
  # 兜底示例（仅当原订阅没有 MATCH 时才需要）
  - MATCH,PROXY
```

使用 `prepend-rules` 的好处是：规则会被插入到订阅规则列表的**最前面**，优先级最高，而且下次订阅自动更新时不会被覆盖。更多 YAML 语法细节见 [Clash配置文件详解](/guide/basics/05-clash-yaml-config/)。

## 五、不同操作系统下的体验差异

| 平台 | 支持情况 | 常见操作差异 |
| --- | --- | --- |
| Windows | 官方完整支持 | TUN 模式依赖 Service Mode；建议排除在杀毒软件实时扫描外 |
| macOS | 官方完整支持 | 区分 Apple Silicon 与 Intel；关闭系统代理时若提示密码属正常权限流程 |
| Linux | 官方支持（deb/rpm/AppImage） | 部分桌面环境（如 GNOME/KDE）会自动写入系统代理，无桌面环境建议用环境变量 |
| Android / iOS | **无** Clash Verge Rev | 移动端请改用 FlClash、Clash Meta for Android、Stash 或 Shadowrocket |

移动端选型详见 [客户端下载中心](/clients/) 与 [平台与客户端 FAQ](/faq/platform/)。

## 六、真实使用场景

- **场景 1：日常办公切换不同环境**
  在“订阅”页可以同时保存工作订阅与个人备用订阅，一键切换激活卡片即可，不需要删除再重新导入。
- **场景 2：临时排查某个网站到底走了哪条规则**
  打开左侧 **连接（Connections）** 页面，实时搜索目标域名，可以看到它命中的具体规则（如 `DOMAIN-SUFFIX`、`GEOIP`）、出站策略组、当前节点和上传/下载流量。

## 七、常见错误与排查

1. **错误：Windows 开启 TUN 模式提示“服务未运行”或开关自动弹回**
   - 原因：未安装 Service Mode 或权限不足。
   - 修复：在 **设置 → 服务模式** 先点击安装并确认状态为已安装/运行中，再尝试开启 TUN；若仍失败，以管理员身份运行一次客户端重新安装服务。
2. **错误：订阅导入成功后，节点页依然是空的**
   - 原因：导入后没有点击激活该配置卡片，或拉取下来的配置本身存在语法错误。
   - 修复：先单击激活卡片；再打开左侧 **日志（Logs）** 页面查看红色 `error` 行，常见原因与修复见 [配置排错 FAQ](/faq/configuration/)。
3. **错误：启动后提示 `bind: address already in use`（端口被占用）**
   - 原因：另一个代理程序或上一次未完全退出的内核占用了 `7897` 端口。
   - 修复：在任务管理器/活动监视器结束残留进程，或在 **设置** 中把混合端口改为 `7898` 并重启内核。
4. **错误：系统代理已开启但网页还是直连**
   - 原因：浏览器扩展（如 Proxy SwitchyOmega）覆盖了系统设置，或 Windows 代理白名单包含了该域名。
   - 修复：停用冲突扩展，并在 **系统代理 → 代理绕过（Bypass）** 中检查是否误加了通配符。

## 八、常见问题解答（FAQ）

### Q1：Clash Verge Rev 是免费的吗？
是的。Clash Verge Rev 是开源免费客户端，它本身不收费也不内置任何节点。如果有人以“Clash Verge Rev 激活码/会员”名义收费，通常是第三方打包欺诈。

### Q2：Clash Verge Rev 需要自己手动更新 Mihomo 内核吗？
通常不需要。每个 Clash Verge Rev 正式版本都会打包一个经过测试的 Mihomo 内核，正常随客户端更新即可；只有需要特定内核新特性时才建议手动切换。

### Q3：升级 Clash Verge Rev 会丢失我原有的订阅吗？
正常覆盖安装不会丢失本地配置目录中的订阅和覆写规则。不过在大版本跨代升级前，仍建议顺手备份一下自己的订阅链接和自定义脚本。

### Q4：Clash Verge Rev 可以和浏览器插件同时使用吗？
可以，但建议让浏览器插件的策略选择“系统代理”或仅在特定域名规则下使用，避免双重代理造成冲突。

## 下一步阅读

- 零基础流程：[Clash新手入门教程：从下载安装到首次成功连接](/guide/basics/02-clash-beginner-start/)
- 深入理解配置：[Clash配置文件是什么？YAML结构、字段和常见写法](/guide/basics/05-clash-yaml-config/)
- 订阅更新说明：[Clash订阅链接是什么？获取、导入和更新完整教程](/guide/basics/06-clash-subscription-link/)
