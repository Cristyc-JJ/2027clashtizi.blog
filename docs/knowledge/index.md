---
title: Clash 知识中心｜基础、安装、订阅、规则、排障与选购主题目录
description: 主题研究目录式 Clash 多级知识库，不同类别采用独立视觉结构：基础知识专题、安装步骤流、订阅管理、规则与 TUN 图解、故障诊断与机场选购决策。
---

# Clash 知识中心（主题研究目录）

> **V3.0 专题库已上线**：查看新增的 **[50 篇 Clash 完整实战专题索引 →](/guide/)** 与 **[115 题静态分类 FAQ 中心 →](/faq/)**。

本知识中心按不同学习阶段采用**独立的信息组织方式**，每篇教程均围绕具体问题给出可执行步骤与常见错误解法。

<div class="cdl-note" style="background:var(--cdl-ink);color:#fff;margin:20px 0;">
  <span class="cdl-tape">A · 基础知识核心专题</span>
  <h2 style="border:none;padding-top:10px;margin:6px 0;color:#fff;">先搞懂 Clash 生态再动手配置</h2>
  <p style="margin:0 0 12px;color:rgba(255,255,255,0.78);font-size:14px;">原版 Clash 已停止维护，当前桌面端推荐内置 Mihomo 内核的活跃客户端。以下三篇帮你在 5 分钟内建立正确概念：</p>
  <ul style="margin:0;padding-left:18px;line-height:2;">
    <li><a href="/knowledge/basics/what-is-clash/" style="color:var(--cdl-yellow);font-weight:700;">Clash 是什么与 Mihomo 内核演进说明 →</a></li>
    <li><a href="/knowledge/basics/clash-vs-verge-rev/" style="color:var(--cdl-yellow);font-weight:700;">Clash 与 Clash Verge Rev 到底有什么区别 →</a></li>
    <li><a href="/knowledge/basics/subscription-and-yaml/" style="color:var(--cdl-yellow);font-weight:700;">Clash 订阅链接与 YAML 配置文件是什么 →</a></li>
  </ul>
</div>

## B. 全平台安装步骤流

1. **Windows 10/11**：[Windows 安装 Clash Verge Rev 完整步骤](/knowledge/install/windows-clash-verge-rev/)（含 `x64-setup.exe` 与 WebView2 说明）
2. **macOS**：[macOS 安装 Clash 客户端与权限设置](/knowledge/install/macos-clash-setup/)（区分 `aarch64.dmg` 与 `x64.dmg`）
3. **手机端**：[Android 与 iOS 客户端选择与安装要点](/knowledge/install/mobile-client-guide/)（FlClash / v2rayNG / 小火箭 / Stash）

## C. 订阅管理与安全备份

<div class="cdl-two-col" style="margin:14px 0;">
  <a href="/knowledge/subscription/import-and-update/" class="cdl-dashed" style="text-decoration:none;color:inherit;">
    <strong style="display:block;font-size:16px;">导入、更新与更换订阅</strong>
    <span style="font-size:13px;color:var(--cdl-muted);">复制 Clash/Mihomo 链接、设置 24h 自动更新与切换步骤 →</span>
  </a>
  <a href="/knowledge/subscription/backup-and-convert/" class="cdl-dashed" style="text-decoration:none;color:inherit;">
    <strong style="display:block;font-size:16px;">多订阅管理与转换安全注意</strong>
    <span style="font-size:13px;color:var(--cdl-muted);">主力+备用订阅共存、备份覆写与第三方转换风险 →</span>
  </a>
</div>

## D. 规则模式与 TUN 图解

- [规则模式 / 全局模式 / 直连模式与 DNS 设置](/knowledge/rules/modes-and-dns/)
- [TUN 虚拟网卡与终端代理配置指南（含 PowerShell / Bash 示例）](/knowledge/rules/tun-mode-guide/)

## E. 故障诊断入口

| 症状代码 | 常见问题 | 排查指南 |
| --- | --- | --- |
| `E01 / E02` | 节点无法连接、延迟绿字但打不开网页、Timeout | [节点无法连接与超时排查流程](/knowledge/troubleshooting/connection-failed/) |
| `E03 / E06` | `invalid yaml`、403/404、协议不识别报错 | [订阅更新失败与 YAML 配置文件报错排查](/knowledge/troubleshooting/subscription-error/) |

## F. 机场选购决策指南

- [Clash 机场怎么选择（6 项必查避坑清单）](/knowledge/selection/how-to-choose-clash-airport/)
- [机场套餐价格与流量倍率怎么比较](/knowledge/selection/plan-and-multiplier/)
- [月付与年付区别与首次购买注意事项](/knowledge/selection/monthly-vs-yearly/)
