---
title: sing-box 下载与使用教程｜支持平台、内核与订阅导入
description: sing-box（Android / iOS / macOS / Windows / Linux）官方下载入口、内核维护状态、选包提示、机场订阅导入步骤与常见问题排查。
---

# sing-box

<div class="cdl-note" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:16px 0;">
  <img src="/images/logos/sing-box-sfa.png" alt="sing-box 图标" style="width:48px;height:48px;object-fit:contain;border-radius:10px;background:#fff;border:1px solid var(--cdl-line);padding:4px;" />
  <div style="flex:1;min-width:200px;">
    <strong>sing-box</strong> · <span class="cdl-badge cdl-badge--blue">sing-box</span> · <span class="cdl-badge cdl-badge--verified">活跃维护</span>
    <p style="margin:6px 0 0;font-size:13px;color:var(--cdl-muted);">支持平台：Android / iOS / macOS / Windows / Linux</p>
  </div>
  <a href="https://github.com/SagerNet/sing-box/releases" target="_blank" rel="noopener noreferrer" class="cdl-btn cdl-btn--primary cdl-btn--sm">前往官方下载入口 ↗</a>
</div>

## 1. 软件简介

高性能现代代理平台与原生态客户端，内存占用控制优秀，支持 SRS 二进制规则集。

## 2. 选包与下载提醒

Android 端为 SFA，iOS/macOS 需外区商店下载；配置语法为 JSON，与 Clash YAML 不直接通用。

> 安全提示：请务必从官方 GitHub Releases 或正规 App Store 获取安装包，切勿使用来源不明的第三方破解包或网盘压缩包。

## 3. 导入机场订阅通用步骤

1. 在已购买的机场后台复制与客户端内核匹配的订阅链接（优先检查 [2027 Clash 机场推荐榜](/clash-airport-ranking/)）；
2. 在 sing-box 中打开「订阅 / Profiles / 添加配置」入口；
3. 粘贴链接并拉取更新，确认节点列表加载成功；
4. 选中配置后切换至「规则模式」，开启系统代理或 VPN 开关即可测试访问。

## 4. 常见问题与延伸阅读

- [Clash 订阅导入与更新完整教程](/knowledge/subscription/import-and-update/)
- [节点无法连接与超时排查](/knowledge/troubleshooting/connection-failed/)
- [返回客户端下载中心](/clients/)
