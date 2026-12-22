# 2027clashtizi.blog｜关键词与 URL 映射表（V3.0）

> 原则：**一个核心搜索意图对应一个主要 URL**，商业词由独立商业专题承接，排障词由对应排查教程承接，客户端词由客户端专页承接，杜绝同站关键词内耗。

## 一、核心商业与栏目页映射

| 目标关键词 | 搜索意图 | 承接 URL |
| --- | --- | --- |
| Clash、2027 Clash梯子推荐、Clash机场推荐 | 品牌总入口 / 导航 + 商业 | `/` |
| 2027 Clash机场推荐、Clash机场排行榜、Clash兼容机场 | 商业选购 / 榜单对比 | `/clash-airport-ranking/` |
| 边缘节点、EdgeNova、15元月付机场 | 品牌商业专题 | `/clash-airport-ranking/edgenova/` |
| 12 家机场品牌档案 | 品牌词查询 | `/brands/` 及 `/brands/<slug>/` |
| Clash客户端下载、Clash Verge Rev下载 | 软件下载 | `/clients/` 及 `/clients/<slug>/` |
| Clash FAQ、Clash常见问题 | 问答索引 | `/faq/` 及 5 个分类子页 |
| Clash使用教程、Clash配置教程 | 知识中心总览 | `/knowledge/` |
| AI 工具 Clash 分流 | AI 使用场景 | `/ai/`、`/ai/network-guide/` |

## 二、50 篇新增专题文章 URL 映射（`/guide/<group>/<slug>/`）

| 编号 | 组别 | 核心关键词 | URL |
| --- | --- | --- | --- |
| 01 | A | Clash是什么 | `/guide/basics/01-what-is-clash-complete/` |
| 02 | A | Clash新手入门教程 | `/guide/basics/02-clash-beginner-start/` |
| 03 | A | Clash和Mihomo区别 | `/guide/basics/03-clash-vs-mihomo/` |
| 04 | A | Clash Verge Rev教程 | `/guide/basics/04-clash-verge-rev-guide/` |
| 05 | A | Clash配置文件YAML | `/guide/basics/05-clash-yaml-config/` |
| 06 | A | Clash订阅链接 | `/guide/basics/06-clash-subscription-link/` |
| 07 | A | Clash节点延迟倍率 | `/guide/basics/07-clash-nodes-multiplier/` |
| 08 | A | Clash全局规则直连区别 | `/guide/basics/08-clash-modes-difference/` |
| 09 | B | Clash订阅导入教程 | `/guide/subscription/09-clash-sub-import-all-os/` |
| 10 | B | Clash订阅导入失败 | `/guide/subscription/10-clash-sub-import-failed/` |
| 11 | B | Clash配置文件下载备份 | `/guide/subscription/11-clash-config-download-backup/` |
| 12 | B | Clash订阅更新失败 | `/guide/subscription/12-clash-sub-update-failed/` |
| 13 | B | Clash添加多个订阅 | `/guide/subscription/13-clash-multiple-subscriptions/` |
| 14 | B | Clash删除失效订阅 | `/guide/subscription/14-clash-clean-invalid-subs/` |
| 15 | B | Clash YAML错误修复 | `/guide/subscription/15-clash-yaml-error-fix/` |
| 16 | B | Clash自动更新订阅 | `/guide/subscription/16-clash-auto-update-sub/` |
| 17 | B | Clash管理多个配置文件 | `/guide/subscription/17-clash-manage-profiles/` |
| 18 | B | Clash订阅转换 | `/guide/subscription/18-clash-sub-converter/` |
| 19 | C | Clash规则模式DOMAIN IP-CIDR | `/guide/rules/19-clash-rules-domain-cidr-geo/` |
| 20 | C | Clash切换节点 | `/guide/rules/20-clash-switch-nodes/` |
| 21 | C | Clash代理组设置 | `/guide/rules/21-clash-proxy-groups/` |
| 22 | C | Clash自动选择与故障切换 | `/guide/rules/22-clash-urltest-fallback/` |
| 23 | C | Clash直连代理全局分流 | `/guide/rules/23-clash-routing-strategies/` |
| 24 | C | Clash DNS设置 | `/guide/rules/24-clash-dns-settings/` |
| 25 | C | Clash TUN模式 | `/guide/rules/25-clash-tun-mode-deep/` |
| 26 | C | Clash指定网站走代理直连 | `/guide/rules/26-clash-custom-site-rules/` |
| 27 | D | Clash连接失败 | `/guide/troubleshooting/27-clash-connection-failed/` |
| 28 | D | Clash节点全部超时 | `/guide/troubleshooting/28-clash-all-nodes-timeout/` |
| 29 | D | Clash Verge Rev无法启动 | `/guide/troubleshooting/29-verge-rev-wont-launch/` |
| 30 | D | Clash配置文件解析失败 | `/guide/troubleshooting/30-clash-config-parse-error/` |
| 31 | D | Clash无法更新订阅 | `/guide/troubleshooting/31-clash-cannot-update-sub/` |
| 32 | D | Clash连上打不开网页 | `/guide/troubleshooting/32-clash-connected-no-web/` |
| 33 | D | Clash DNS泄漏排查 | `/guide/troubleshooting/33-clash-dns-leak-check/` |
| 34 | D | Clash TUN启动失败 | `/guide/troubleshooting/34-clash-tun-start-failed/` |
| 35 | D | Clash系统代理失效 | `/guide/troubleshooting/35-clash-system-proxy-broken/` |
| 36 | D | Clash端口占用错误 | `/guide/troubleshooting/36-clash-port-in-use/` |
| 37 | D | Clash更新后无法使用 | `/guide/troubleshooting/37-clash-broken-after-update/` |
| 38 | D | Clash日志错误排查 | `/guide/troubleshooting/38-clash-log-diagnostics/` |
| 39 | E | Windows Clash Verge Rev | `/guide/clients/39-windows-verge-rev-full/` |
| 40 | E | macOS Clash客户端 | `/guide/clients/40-macos-clash-full/` |
| 41 | E | Android Clash兼容客户端 | `/guide/clients/41-android-clash-clients/` |
| 42 | E | iPhone Shadowrocket Clash | `/guide/clients/42-ios-shadowrocket-clash/` |
| 43 | E | V2RayN与Clash区别 | `/guide/clients/43-v2rayn-vs-clash/` |
| 44 | E | Stash和Clash怎么选 | `/guide/clients/44-stash-vs-clash/` |
| 45 | E | sing-box与Mihomo区别 | `/guide/clients/45-singbox-vs-mihomo/` |
| 46 | F | 2027 Clash机场推荐 | `/guide/airports/46-2027-clash-airport-guide/` |
| 47 | F | Clash机场订阅怎么选 | `/guide/airports/47-clash-airport-sub-selection/` |
| 48 | F | Clash机场兼容性判断 | `/guide/airports/48-clash-airport-compatibility/` |
| 49 | F | Clash导入后判断是否正常 | `/guide/airports/49-verify-airport-after-import/` |
| 50 | F | Clash新手机场推荐指南 | `/guide/airports/50-clash-beginner-airport-guide/` |
