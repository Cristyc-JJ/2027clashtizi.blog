---
title: Clash如何设置指定网站走代理或直连？
description: 手把手教你用最安全、更新订阅不被覆盖的方式，在 Clash / Mihomo 中设置指定网站、子域名、IP 或桌面程序走代理、直连或指定地区节点，附 YAML 覆写模板与排错清单。
---

# Clash如何设置指定网站走代理或直连？

日常使用中，你一定会遇到这两种需求：
1. **强制直连**：某个国内冷门网站、公司 OA、网银或下载站被规则误判走了代理，打不开或者狂耗流量。
2. **强制代理 / 指定地区**：某个海外新站点、开发文档或 AI 服务（详见[AI 工具网络访问与分流指南](/ai/network-guide/)）没被收录进规则，或者必须走美国/日本节点才能正常访问。

这篇文章只讲**能长期生效、更新订阅也不会被覆盖**的实用做法。如果你想系统理解各种规则语法，可同时阅读[Clash规则模式完整教程：DOMAIN、IP-CIDR和GEO规则](/guide/rules/19-clash-rules-domain-cidr-geo/)。

---

## 一、第一步先别急着改配置：先找准“真实域名”

一个网站往往不只加载浏览器地址栏里的那一个主域名。比如你打开 `a.example.com`，它背后的 API 接口、图片资源和登录校验可能分别位于 `api.example.com`、`cdn.example-static.net`、`auth.example.org`。

**准确抓出目标域名的最简单方法**：
1. 打开 Clash 客户端的「连接（Connections）」页面，先点一次清空或记住当前状态。
2. 回到浏览器刷新你要设置的网页。
3. 在「连接」页面的搜索框输入网站关键字，记下所有出现的相关域名，同时看清它们**当前命中的是哪一条规则、走的是哪个节点**。

> **小技巧**：如果同一个主站下的多个子域名都要统一分流，直接用 `DOMAIN-SUFFIX,example.com,...`（域名后缀）就能一次全部覆盖，不需要逐条写 `DOMAIN`。

---

## 二、绝对不要犯的错：直接改机场订阅原文件

如果你直接打开订阅生成的 YAML 文件往 `rules:` 里加两行保存，当下确实生效了，但**下次你一点“更新订阅”，客户端重新下载覆盖原文件，你辛苦加的规则会全部消失。**

正确做法是使用客户端的 **「覆写 / 扩展配置（Merge / Prepend Rules）」** 功能，把你的自定义规则**插入到 `rules:` 最前面**（优先级最高，不会被订阅里的旧规则截胡）。

---

## 三、实战方法 1：用 YAML 覆写插入自定义规则（推荐）

在 [Clash Verge Rev](/clients/clash-verge-rev/) 中，可以右键你的订阅配置 → 「扩展配置（Merge / 覆写）」，使用 `prepend-rules`（在原订阅规则列表最顶部插入）：

```yaml
prepend-rules:
  # === 1. 指定网站强制直连 ===
  # 精确单个子域名走直连
  - DOMAIN,sso.company-example.com,DIRECT
  # 整个主域名及所有子域名走直连
  - DOMAIN-SUFFIX,my-nas-example.cn,DIRECT
  - DOMAIN-SUFFIX,cn-download-example.com,DIRECT

  # === 2. 指定网站强制走默认代理组 ===
  # 注意：末尾的代理组名必须与你订阅里的实际组名完全一致！
  - DOMAIN-SUFFIX,new-tool-example.com,节点选择

  # === 3. 指定网站走特定业务/地区代理组 ===
  - DOMAIN-SUFFIX,openai.com,AI服务
  - DOMAIN-SUFFIX,anthropic.com,AI服务

  # === 4. 指定某个 IP 或网段直连（记得加 no-resolve） ===
  - IP-CIDR,203.0.113.10/32,DIRECT,no-resolve
  - IP-CIDR,192.168.100.0/24,DIRECT,no-resolve

  # === 5. 彻底屏蔽某个烦人的广告/统计域名 ===
  - DOMAIN-SUFFIX,ads-tracker-example.com,REJECT
```

### 为什么用 `prepend-rules` 而不是 `append-rules`？
Clash 规则是**自上而下首次命中即止**。
- 如果用 `append-rules` 把规则加在文件最末尾，它会排在 `MATCH,节点选择` 甚至 `GEOIP,CN,DIRECT` 的**后面**，永远不会被执行到！
- 用 `prepend-rules` 把规则放在最顶部，你的个人规则拥有**最高优先级**，能稳稳覆盖订阅自带的旧规则。

> **重要提醒**：上面示例中的 `节点选择`、`AI服务` 只是示例名称。粘贴前，请打开你的「代理」面板，把组名替换为你订阅里**一字不差**的真实代理组名（包括是否有 Emoji 或空格）。否则加载配置时会报错 `proxy [...] not found`。

---

## 四、实战方法 2：在 Mihomo 完整配置中直接写自定义规则

如果你是自己维护本地 YAML 配置文件（不是纯托管订阅），直接把自定义规则放在 `rules:` 列表最上方即可，确保位置在 `GEOSITE`、`GEOIP` 和 `MATCH` 之前：

```yaml
rules:
  # --- 个人自定义最高优先级规则 ---
  - DOMAIN-SUFFIX,my-bank-example.cn,DIRECT
  - DOMAIN-SUFFIX,docs-example.dev,节点选择
  - IP-CIDR,10.20.0.0/16,DIRECT,no-resolve

  # --- 客户端进程分流（需开启 TUN 模式） ---
  # Windows 示例（带 .exe）
  - PROCESS-NAME,qbittorrent.exe,DIRECT
  # macOS / Linux 示例（不带 .exe）
  - PROCESS-NAME,git,节点选择

  # --- 常规基础分流规则 ---
  - GEOSITE,private,DIRECT
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT,no-resolve
  - MATCH,节点选择
```

---

## 五、实战方法 3：图形界面直接点选（不同客户端）

- **Clash Verge Rev / Clash Nyanpasu（Windows / macOS）**：
  - 打开「订阅 / Profiles」→ 右键当前订阅 → 「编辑规则」或「扩展配置」，即可通过可视化表单添加前置规则（`Prepend`），本质上会自动生成上面同样的 `prepend-rules` 逻辑。
- **Android（Clash Meta for Android / FlClash）**：
  - 在配置覆写页面添加前置规则；如果只是想让**整个 App** 完全绕过 Clash 直连（比如银行、政务 App），直接使用「应用分流（分应用代理）」把该 App 排除掉更省事。
- **iOS（Stash / Shadowrocket / Egern）**：
  - 在配置覆写或「规则」菜单中手动新增规则，同样记得选择插入到列表顶部（前置规则），避免被兜底规则截胡。

---

## 六、常见场景速查表

| 需求场景 | 推荐规则写法 | 注意事项 |
| :--- | :--- | :--- |
| 某国内网站误走代理想直连 | `DOMAIN-SUFFIX,example.cn,DIRECT` | 覆盖主域名和所有子域名 |
| 某公司内网域名连不上 | `DOMAIN-SUFFIX,corp.internal,DIRECT` | 若开启 Fake-IP，还需同步加入 `fake-ip-filter`（见[DNS 教程](/guide/rules/24-clash-dns-settings/)） |
| 某海外网站打不开想强制代理 | `DOMAIN-SUFFIX,example.com,节点选择` | 确保 `节点选择` 与你配置里的组名一致 |
| 某下载软件不要消耗机场流量 | `PROCESS-NAME,下载器.exe,DIRECT` | 需开启 [TUN 模式](/guide/rules/25-clash-tun-mode-deep/) 才准确生效 |
| 屏蔽某域名所有连接 | `DOMAIN-SUFFIX,tracker.example.com,REJECT` | 可用来屏蔽高频遥测或弹窗广告 |

---

## 七、加完规则后还是没生效？按这 5 步检查

1. **是否处于「规则模式（Rule）」？**
   切到了「全局（Global）」或「直连（Direct）」模式时，所有自定义规则都会被跳过。详见[Clash如何设置直连、代理与全局分流？](/guide/rules/23-clash-routing-strategies/)。
2. **规则有没有保存并重新应用（重载）？**
   修改完覆写规则后，必须点击保存并在订阅列表确认配置已重新激活。
3. **规则位置是不是被更靠前的规则截胡了？**
   打开「连接」面板刷新网页，搜索该域名，看「规则」一列到底命中了哪一条。如果命中了别人家的 `RULE-SET` 或 `GEOSITE`，说明你的规则没有放到最顶部（`prepend-rules`）。
4. **是不是漏掉了关联的子域名/API 域名？**
   很多现代网页主站直连了，但鉴权或接口域名还走代理（或反之）。在「连接」面板里把刷新时出现的全部关联域名一起看一遍。
5. **是不是浏览器缓存或旧连接在作怪？**
   - 在「连接」面板关闭该域名的旧连接（HTTP/2、QUIC 长连接会复用之前的路径）。
   - 如果还是表现异常，可参考[配置类常见问题](/faq/configuration/)和[连接类常见问题](/faq/connection/)做进一步排查。

---

## 八、常见问题（FAQ）

**Q1：我想让某个网站固定走“美国节点”，而不是“节点选择”里的当前节点，怎么办？**
最稳妥的做法是先确认配置里有没有一个名为 `美国自动` 或 `美国节点` 的代理组（没有的话按[Clash如何设置代理组？](/guide/rules/21-clash-proxy-groups/)新建一个），然后把规则末尾的目标写成该组名，例如：`DOMAIN-SUFFIX,example.com,美国自动`。尽量不要把规则直接写死到某个单一节点名（例如 `美国 01`），因为节点改名或下线后规则会直接报错。

**Q2：能不能把 `DOMAIN-SUFFIX` 写成带 `https://` 的完整网址，比如 `https://www.example.com/path`？**
**不能！** Clash 规则只能匹配**域名**或 **IP**，不能包含协议头（`http://`、`https://`）和路径（`/path`）。正确写法是只留域名：`DOMAIN-SUFFIX,example.com,DIRECT`。

**Q3：同一个网站的某个子域名走直连，其余子域名走代理，怎么写？**
把更精确的 `DOMAIN` 规则放在上面，把范围更广的 `DOMAIN-SUFFIX` 放在下面：
```yaml
prepend-rules:
  - DOMAIN,download.example.com,DIRECT
  - DOMAIN-SUFFIX,example.com,节点选择
```

**Q4：用了 `DIRECT` 后，这个网站的访问记录还会出现在 Clash 的「连接」页面吗？**
如果流量经过了 Clash（系统代理或 TUN 模式），它会依然出现在「连接」页面，只不过策略（Chains）一列会显示为 `DIRECT`，并且不消耗你的机场订阅流量。

---

## 延伸阅读

- [Clash 知识库首页](/knowledge/)
- [Clash规则模式完整教程：DOMAIN、IP-CIDR和GEO规则](/guide/rules/19-clash-rules-domain-cidr-geo/)
- [Clash DNS设置详解：配置方法与常见问题](/guide/rules/24-clash-dns-settings/)
- [Clash TUN模式是什么？启用条件与故障处理](/guide/rules/25-clash-tun-mode-deep/)
