# 2027clashtizi.blog｜Google 与 Bing 收录准备清单（V3.0）

- **状态说明**：本轮仅完成本地工程与上线准备，**未部署生产环境、未连接 GSC/Bing 后台、未主动提交 URL**。严禁声称已收录。

## 已在本地工程准备就绪
1. `robots.txt`：`Allow: /`、`Disallow: /pagefind/`、已声明 `Sitemap: https://2027clashtizi.blog/sitemap.xml`。
2. `sitemap.xml`：VitePress 自动生成，覆盖全站全部正式 HTML 页面。
3. 自引用 `canonical`：所有页面由 `transformHead` 统一输出 `https://2027clashtizi.blog/...`。
4. 结构化数据（JSON-LD）：首页 `WebSite` + `Organization`；专题与教程 `TechArticle`；客户端专页 `SoftwareApplication`；排行榜 `ItemList`；全站非首页 `BreadcrumbList`。
5. 静态 HTML 可抓取性：所有 50 篇新专题与 115 条静态 FAQ 均直接输出在静态 HTML 中，不依赖客户端 JS 才可见。
6. Apache `.htaccess`：已配置 `DirectoryIndex`、尾斜线 301、404 页面、Gzip/Deflate、静态资源缓存与安全响应头。
7. Pagefind 全文中文检索：构建阶段自动生成 `/pagefind/` 索引。

## 上线后需站长亲自完成的操作
1. 将 `docs/.vitepress/dist/`（含 `.htaccess`）上传至正式 Apache 站点根目录并启用有效 HTTPS 证书。
2. 登录 **Google Search Console** 添加资源 `https://2027clashtizi.blog`，完成 DNS TXT 或 HTML 文件验证后提交 `sitemap.xml`。
3. 登录 **Bing Webmaster Tools** 导入或验证站点，提交 `sitemap.xml`。
4. （可选）如需启用 **IndexNow**，生成一个随机密钥文件置于 `docs/public/<key>.txt`，仅在部署完成且获准提交后向 `https://api.indexnow.org/indexnow` 推送变更 URL。
5. 上线后第 7 天检查抓取状态（Site Scan / URL Inspection），第 28 天观察核心词曝光与点击。
