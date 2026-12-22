# 2027clashtizi.blog｜FAQ 问题库审计报告（V3.0）

- **审计日期**：2026-12-22
- **静态可抓取独立路由**：6 个（`/faq/` + 5 个分类子页）
- **交互式检索组件（`src/data/faq.ts`）**：102 条问答

## 独立静态 FAQ 页面明细

| 页面路径 | 主题 | 题目数 | 静态 HTML 可抓取 |
| --- | --- | --- | --- |
| `/faq/install/` | Clash 安装与客户端 | 20 | 是 |
| `/faq/subscription/` | Clash 订阅与导入 | 25 | 是 |
| `/faq/configuration/` | Clash 配置、规则与 DNS | 25 | 是 |
| `/faq/connection/` | Clash 节点与连接故障 | 25 | 是 |
| `/faq/platform/` | Clash 基础与跨平台兼容 | 20 | 是 |
| **合计** | **全覆盖 Clash 核心场景** | **115** | **100%** |

## Schema 说明
- 按 `schema` 技能核查：Google 已于 **2026-05-07** 下线 FAQPage 富结果展示，因此本站不以“获取 Google FAQ 富结果”为目的，而是优先确保 115 条问答在静态 HTML 中完全可见、结构清晰，便于 Bingbot、Googlebot 与 AI 搜索准确引用。
