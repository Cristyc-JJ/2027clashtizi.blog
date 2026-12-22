# 2027clashtizi.blog｜SEO 基线审计报告（V3.0 升级前）

- **审计日期**：2026-12-22
- **站点域名**：`https://2027clashtizi.blog`
- **实际已读取/调用的技能与脚本**：
  - `bing-blog-seo`（已读取 `SKILL.md`，已实际运行 `scripts/check.mjs`、`scripts/overlap.mjs`）
  - `seo-audit`（已读取 `SKILL.md`）
  - `schema`（已读取 `SKILL.md`，注意：Google 已于 2026-05-07 下线 FAQPage 富结果展示、于 2024-11 下线 SearchAction 站内搜索框，但 Schema.org 语义仍可用于匹配可见内容与 Bing / AI 理解）
  - 本地脚本 `scripts/audit-content.mjs`
- **缺失/未接入的外部工具**：Google Search Console、Bing Webmaster Tools、付费爬虫/关键词工具（按规则不使用付费 API）。

## 基线核心指标（升级前实测）

| 审计项 | 基线结果 | 说明 |
| --- | --- | --- |
| 已索引页面数量（GSC/Bing） | 未连接后台，暂无数据 | 严禁伪造已收录数 |
| 全站 Markdown 源页面数 | 47 | 含首页、榜单、12 品牌、9 客户端、15 篇教程、AI/工具/FAQ/搜索/关于 |
| 全站构建 HTML 数量 | 48 | 含 `404.html`（47 个正式收录页全部进入 `sitemap.xml`） |
| 重复 Title | 0 | 无重复 |
| 缺失 Description | 0 | 无缺失 |
| H1 结构问题 | 0 | 除首页自定义外其余均唯一 H1 |
| Canonical 缺失 | 0 | 全部页面均已输出自引用 Canonical |
| Sitemap 覆盖率 | 47 / 47（100%） | `sitemap.xml` 正常生成 |
| Robots 问题 | 0 | `Allow: /`、`Disallow: /pagefind/`、已声明 Sitemap |
| 孤立页 / 死链 | 0 / 0 | `bing-blog-seo/scripts/check.mjs` 返回 `reachable: 47`、`findings: 0` |
| 图片 Alt 缺失 | 0 | 全部 `<img>` 均具备 `alt` |
| JSON-LD 块总数 | 96 | 缺少 `TechArticle`、`SoftwareApplication`、`ItemList`、`FAQPage`（语义） |
| 内容重复风险 | 低 | 仅 2 处品牌/客户端底部共用提示短句 |
| 正文 ≥5000 有效汉字文章数 | **0** | 现有 15 篇教程均为 300–635 汉字精简版，**亟需深度扩充** |
| 独立 FAQ 子页面 | 仅 `/faq/` 单页（交互筛选） | 缺少 `/faq/install/` 等可静态抓取的分类独立页 |
| IndexNow 配置 | 未配置 | 需后续补充说明与密钥占位 |
| 构建与 404 | 构建通过 | `vitepress build` + `pagefind`（7,642 词） |

## 升级优先项

1. **P0（内容资产）**：新增 **50 篇**原创 Clash 专题文章（A–F 六组），大幅提升内容深度、长尾覆盖与主题权威度；按真实有效汉字逐篇审计并落盘 `reports/content-word-count.md`。
2. **P0（FAQ 静态架构）**：新建 `/faq/install/`、`/faq/subscription/`、`/faq/configuration/`、`/faq/connection/`、`/faq/platform/` 5 个独立分类静态页面，总数达到 **110+ 条**真实 Clash 问答。
3. **P1（结构化数据）**：升级 `config.ts` 注入 `TechArticle`、`SoftwareApplication`、`ItemList` 及匹配可见内容的 `FAQPage`。
4. **P1（关键词与内链）**：建立 `reports/keyword-url-map.md`，消除同站关键词内耗并完善知识网络与侧边栏导航。
5. **P2（收录准备）**：输出 `reports/indexing-readiness.md`、`reports/final-seo-audit.md`、`reports/launch-checklist.md`。
