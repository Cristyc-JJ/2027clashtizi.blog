import fs from 'node:fs'
import path from 'node:path'

// Helper to write brand and client markdown pages from our TypeScript data files
const root = process.cwd()

const airports = [
  { id: 'jilianyun', name: '极连云', slug: 'jilianyun', registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5', focus: '关注低门槛月付试水与标准 Clash YAML 订阅兼容性核对' },
  { id: 'guangnianti', name: '光年梯', slug: 'guangnianti', registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz', focus: '重点核查套餐计费周期、重置日与优惠码实际扣减金额' },
  { id: 'sujie', name: '速界', slug: 'sujie', enName: 'SpeedWorld', registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY', focus: '关注流量档位、高倍率节点标注与桌面/移动端同时在线限制' },
  { id: 'kuaili', name: '快狸', slug: 'kuaili', registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU', focus: '关注新手机场上手门槛、一键导入支持及工单售后入口' },
  { id: 'kexinyun', name: '可信云', slug: 'kexinyun', registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx', focus: '关注节点地区覆盖、稳定性反馈渠道及是否支持 AI 平台常用地区出口' },
  { id: 'yunjiexian', name: '云界线', slug: 'yunjiexian', registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT', focus: '关注大流量套餐单价折算、限速策略与多协议兼容性' },
  { id: 'dalaoyun', name: '大佬云', slug: 'dalaoyun', registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf', focus: '关注流媒体与大文件传输时的流量倍率消耗规则' },
  { id: 'huanqiuti', name: '环球梯', slug: 'huanqiuti', registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF', focus: '关注海外 AI 与跨区站点所需的地区节点分布' },
  { id: 'shandianshu', name: '闪电鼠', slug: 'shandianshu', registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9', focus: '关注月付试用入口与高峰期实际体验（以自身宽带为准）' },
  { id: 'liulianyun', name: '榴莲云', slug: 'liulianyun', registerUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v', focus: '关注流量重置周期、设备并发限制以及备用订阅搭配建议' },
  { id: 'shenxing', name: '神行加速', slug: 'shenxing', registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO', focus: '关注线路协议支持范围与是否兼容 Mihomo / sing-box 内核' },
]

for (const a of airports) {
  const dir = path.join(root, 'docs', 'brands', a.slug)
  fs.mkdirSync(dir, { recursive: true })
  const displayName = a.enName ? `${a.name} ${a.enName}` : a.name
  const md = `---
title: ${displayName} 品牌档案｜Clash订阅核验与注册入口
description: ${displayName} 独立品牌档案：保留项目指定注册入口，明确标注已核验与待核验字段，不编造价格、流量或测速评分。
---

# ${displayName} 品牌档案

> **资料透明度说明**：本站对 **${a.name}** 的未核验商业字段（价格、流量、节点数量、协议与设备数）统一标记为 **资料待核验**，不提供虚构评分或未经核实的测速截图。请在注册入口查看官方后台实时信息。

<AirportProfile id="${a.id}" />

## 下单前建议重点核查

针对 **${a.name}**，建议注册登录后优先确认以下事项：

- ${a.focus}；
- 是否直接提供标准 **Clash / Mihomo YAML 订阅链接**（减少经过第三方转换的风险）；
- 是否有可低成本试水的月付或体验方案；
- 节点名称中是否清晰标注了流量倍率（例如 \`1x\`、\`2x\`）及维护公告渠道。

## Clash 导入快速指引

1. 在 ${a.name} 后台复制 Clash / Mihomo 订阅链接；
2. 打开 [Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/) 或 [Stash](/clients/stash/)；
3. 进入「订阅 / Profiles」粘贴链接导入并激活配置；
4. 开启「规则模式」并测试常用站点；若出现超时或报错，请查阅 [节点无法连接与超时排查](/knowledge/troubleshooting/connection-failed/)。

## 相关链接

- [返回 2027 Clash 机场推荐总榜](/clash-airport-ranking/)
- [查看主推品牌：边缘节点 EdgeNova 专题](/clash-airport-ranking/edgenova/)
- [查看全部 12 家品牌档案](/brands/)
`
  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf8')
}

const clients = [
  { slug: 'clash-verge-rev', name: 'Clash Verge Rev', status: '活跃维护', kernel: 'Mihomo (Clash Meta)', platforms: 'Windows / macOS / Linux', url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases', tip: 'Windows 选 x64-setup.exe；Apple Silicon Mac 选 aarch64.dmg；Intel Mac 选 x64.dmg。', logo: '/images/logos/clash-verge-rev.png', summary: '目前桌面端最活跃的开源 Clash 图形客户端，内置 Mihomo 内核，支持规则覆写、TUN 虚拟网卡与自动更新订阅。' },
  { slug: 'clash-legacy', name: 'Clash 原版（归档说明）', status: '已停止维护（归档）', kernel: 'Dreamacro Clash Core', platforms: '内核归档说明', url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases', tip: '原版仓库及旧版 GUI 已停止维护，新用户请直接改用 Clash Verge Rev 或 FlClash。', logo: '/images/logos/clash-logo.png', summary: 'Clash 规则分流生态的起源内核项目，本站保留官方图标作科普识别，日常使用请迁移至活跃维护的 Mihomo 客户端。' },
  { slug: 'shadowrocket', name: 'Shadowrocket（小火箭）', status: '付费应用', kernel: '独立全协议引擎', platforms: 'iOS / iPadOS', url: 'https://apps.apple.com/us/app/shadowrocket/id932747118', tip: '国区商店已下架，需使用美区、港区或台区 Apple ID 在 App Store 官方购买下载。', logo: '/images/logos/shadowrocket.jpg', summary: 'iPhone 与 iPad 上广泛使用的规则代理客户端，协议兼容性强且省电稳定。' },
  { slug: 'stash', name: 'Stash', status: '付费应用', kernel: 'Clash 规则兼容内核', platforms: 'iOS / macOS / tvOS', url: 'https://apps.apple.com/app/stash-rule-based-proxy/id1596063349', tip: '需通过外区 App Store 官方购买下载，原生兼容 Clash YAML 语法与覆写。', logo: '/images/logos/clash-logo.png', summary: '面向 Apple 生态的 Clash 规则兼容客户端，适合习惯桌面端策略组与 YAML 覆写体验的用户。' },
  { slug: 'v2rayn', name: 'v2rayN', status: '活跃维护', kernel: 'Xray / Mihomo / sing-box', platforms: 'Windows / macOS / Linux', url: 'https://github.com/2dust/v2rayN/releases', tip: 'Windows 新手建议下载含核心的 desktop 压缩包并解压至全英文路径。', logo: '/images/logos/v2rayn.png', summary: '老牌开源多内核桌面客户端，轻量稳定，兼容通用 Base64 订阅与多核心切换。' },
  { slug: 'v2rayng', name: 'v2rayNG', status: '活跃维护', kernel: 'Xray-core', platforms: 'Android', url: 'https://github.com/2dust/v2rayNG/releases', tip: '主流安卓手机选 arm64-v8a.apk；不确定架构选 universal.apk。', logo: '/images/logos/v2rayng.png', summary: '安卓端经典轻量开源客户端，支持分应用代理与通用订阅管理。' },
  { slug: 'sing-box', name: 'sing-box', status: '活跃维护', kernel: 'sing-box', platforms: 'Android / iOS / macOS / Windows / Linux', url: 'https://github.com/SagerNet/sing-box/releases', tip: 'Android 端为 SFA，iOS/macOS 需外区商店下载；配置语法为 JSON，与 Clash YAML 不直接通用。', logo: '/images/logos/sing-box-sfa.png', summary: '高性能现代代理平台与原生态客户端，内存占用控制优秀，支持 SRS 二进制规则集。' },
  { slug: 'hiddify', name: 'Hiddify', status: '活跃维护', kernel: 'sing-box', platforms: 'Windows / macOS / Android / iOS / Linux', url: 'https://github.com/hiddify/hiddify-app/releases', tip: 'Windows 选 Setup-x64.exe，Android 选 arm64.apk，首次使用把区域预设设为中国 (cn)。', logo: '/images/logos/hiddify.svg', summary: '开源全平台代理客户端，界面清爽简洁，对新手与现代新协议都很友好。' },
  { slug: 'karing', name: 'Karing', status: '活跃维护', kernel: 'sing-box', platforms: 'Windows / macOS / Android / iOS', url: 'https://github.com/KaringX/karing/releases', tip: '桌面与 Android 通过 GitHub Releases 获取，iOS 需通过外区 App Store 下载。', logo: '/images/logos/karing.png', summary: '基于 sing-box 的全平台客户端，兼容 Clash 与通用订阅解析，内建中文上手向导。' },
]

for (const c of clients) {
  const dir = path.join(root, 'docs', 'clients', c.slug)
  fs.mkdirSync(dir, { recursive: true })
  const md = `---
title: ${c.name} 下载与使用教程｜支持平台、内核与订阅导入
description: ${c.name}（${c.platforms}）官方下载入口、内核维护状态、选包提示、机场订阅导入步骤与常见问题排查。
---

# ${c.name}

<div class="cdl-note" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:16px 0;">
  <img src="${c.logo}" alt="${c.name} 图标" style="width:48px;height:48px;object-fit:contain;border-radius:10px;background:#fff;border:1px solid var(--cdl-line);padding:4px;" />
  <div style="flex:1;min-width:200px;">
    <strong>${c.name}</strong> · <span class="cdl-badge cdl-badge--blue">${c.kernel}</span> · <span class="cdl-badge ${c.status === '活跃维护' ? 'cdl-badge--verified' : c.status === '付费应用' ? 'cdl-badge--blue' : 'cdl-badge--pending'}">${c.status}</span>
    <p style="margin:6px 0 0;font-size:13px;color:var(--cdl-muted);">支持平台：${c.platforms}</p>
  </div>
  <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="cdl-btn cdl-btn--primary cdl-btn--sm">前往官方下载入口 ↗</a>
</div>

## 1. 软件简介

${c.summary}

## 2. 选包与下载提醒

${c.tip}

> 安全提示：请务必从官方 GitHub Releases 或正规 App Store 获取安装包，切勿使用来源不明的第三方破解包或网盘压缩包。

## 3. 导入机场订阅通用步骤

1. 在已购买的机场后台复制与客户端内核匹配的订阅链接（优先检查 [2027 Clash 机场推荐榜](/clash-airport-ranking/)）；
2. 在 ${c.name} 中打开「订阅 / Profiles / 添加配置」入口；
3. 粘贴链接并拉取更新，确认节点列表加载成功；
4. 选中配置后切换至「规则模式」，开启系统代理或 VPN 开关即可测试访问。

## 4. 常见问题与延伸阅读

- [Clash 订阅导入与更新完整教程](/knowledge/subscription/import-and-update/)
- [节点无法连接与超时排查](/knowledge/troubleshooting/connection-failed/)
- [返回客户端下载中心](/clients/)
`
  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf8')
}

console.log(`Generated ${airports.length} brand pages and ${clients.length} client pages.`)
