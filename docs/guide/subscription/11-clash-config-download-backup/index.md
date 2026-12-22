---
title: Clash配置文件如何下载、导入和备份？
description: 详解 Clash YAML 配置文件的手动下载、本地离线导入、增量备份与多设备迁移方案，附带实用的 PowerShell/Bash 备份脚本与敏感信息保护提醒。
---

# Clash配置文件如何下载、导入和备份？

很多人平时只习惯把订阅链接贴进客户端，却忽略了一个非常实用的习惯：**定期把可用的 Clash YAML 配置文件下载到本地并做好备份**。当机场主域名临时失联、订阅接口抽风、重装系统或者更换新电脑时，一份干净的本地备份能让你在几十秒内恢复连接，不用手忙脚乱重新折腾规则和策略组。

## 一、订阅链接和本地配置文件有什么区别？

简单理解：

- **订阅链接（Remote Profile）**：一个会实时返回节点与规则的 HTTPS 地址，优点是可以随时自动更新节点 IP 和增减地区；缺点是依赖订阅服务器在线，断网或域名被封时无法重新拉取。
- **本地配置文件（Local YAML）**：把服务器返回的 YAML 文本保存成电脑上的一个 `.yaml` 文件。它不依赖订阅域名即可离线加载，也方便你自己修改 `rules`、`dns` 或做版本对比；缺点是机场更换节点后它不会自己更新，需要定期同步。

在实际使用中，最好的策略是**远程订阅为主、本地 YAML 备份为辅**：平时用远程订阅保持节点最新，每次大改分流规则或换机前顺手备份一份本地文件。关于不同客户端如何加载订阅，可以先看 [Clash订阅导入完整教程](/guide/subscription/09-clash-sub-import-all-os/)。

## 二、如何正确下载 Clash 配置文件

### 方法一：直接从客户端目录导出（最推荐）

如果你已经在 [Clash Verge Rev](/clients/clash-verge-rev/) 中正常使用某个订阅，最省事的方式就是直接复制客户端已经缓存下来的完整配置文件，这样不用担心 `User-Agent` 不对或网络被拦。

1. 在 Clash Verge Rev 中进入 **「订阅（Profiles）」**；
2. 右键点击当前正在使用的配置卡片；
3. 选择 **「打开文件（Open File）」** 或在订阅页顶部点击配置目录图标；
4. 将对应的 `.yaml` 文件另存到你的安全备份文件夹（例如 `Documents/Clash-Backups/`），并按 `日期-机场名.yaml` 重命名。

### 方法二：使用命令行拉取并校验

如果客户端暂时无法启动，或者你想把下载过程自动化，可以在终端中用 `curl` 带上 Clash 标识头直接拉取：

```bash
# macOS / Linux：下载并校验非空后再保存为带日期的备份
DATE=$(date +%Y-%m-%d)
OUT="$HOME/Documents/Clash-Backups/airport-${DATE}.yaml"
mkdir -p "$(dirname "$OUT")"

curl -f -L -A "clash-verge/v2.0" --connect-timeout 15 \
  "https://your-provider.example.com/sub?token=YOUR_TOKEN" \
  -o "$OUT" && ls -lh "$OUT"
```

```powershell
# Windows PowerShell：下载配置文件到备份目录
$date = Get-Date -Format "yyyy-MM-dd"
$dir = "$HOME\Documents\Clash-Backups"
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$out = "$dir\airport-$date.yaml"

curl.exe -f -L -A "clash-verge/v2.0" --connect-timeout 15 `
  "https://your-provider.example.com/sub?token=YOUR_TOKEN" -o "$out"
Get-Item $out | Select-Object Name, Length, LastWriteTime
```

下载完成后，建议快速打开文件前 30 行看一眼，确认包含 `proxies:` 和 `proxy-groups:`，而不是 HTML 报错页面或 Base64 乱码。

## 三、如何把备份的 YAML 文件重新导入客户端

不同平台导入本地 YAML 的路径非常清晰：

- **Windows / macOS（Clash Verge Rev）**：进入 **「订阅」** → 点击 **「新建（New）」** → 类型选择 **`Local`** → 填写名称并选择本地 `.yaml` 文件（也可以直接把文件拖到订阅页面空白区域）→ **单击新生成的卡片激活**。
- **Android（Mihomo 内核客户端）**：把 `.yaml` 文件传到手机存储 → 打开客户端 **「配置」** → 右上角 `+` → 选择 **「从文件导入（File）」** → 选取该文件并保存选中。
- **iOS（[Stash](/clients/stash/) / [Shadowrocket](/clients/shadowrocket/)）**：通过隔空投送（AirDrop）或 iCloud Drive 将文件传到手机「文件」App，选择“用 Stash 打开”即可作为本地配置导入。

如果你导入本地文件后出现语法报错，可以对照 [Clash YAML配置文件错误如何修复？](/guide/subscription/15-clash-yaml-error-fix/) 逐行排查缩进和字段拼写。

## 四、真正值得备份的三类数据

只备份机场节点 YAML 其实还不够。如果你平时花了不少时间调教规则、覆写和客户端偏好，建议把整个配置目录打包备份：

| 备份对象 | 说明 | 重要性 |
| --- | --- | --- |
| 订阅 YAML 文件 | 包含当前可用节点、策略组与分流规则 | 高（断网应急必需） |
| 覆写 / 扩展脚本（Merge/Script） | 你自定义添加的直连域名、DNS 覆写与规则集 | 高（重装最容易丢） |
| 订阅 URL 清单（纯文本笔记） | 记录所有在用机场的后台网址、到期时间与订阅链接 | 中高（注意加密存放） |

在 Windows 和 macOS 上，可以用一条命令把 Clash Verge Rev 的核心配置目录打包成带时间戳的压缩包：

```bash
# macOS 一键备份 Clash Verge Rev 核心配置
BACKUP_DIR="$HOME/Documents/Clash-Backups"
SRC="$HOME/Library/Application Support/io.github.clash-verge-rev.clash-verge-rev"
mkdir -p "$BACKUP_DIR"
tar -czf "$BACKUP_DIR/verge-backup-$(date +%Y%m%d).tar.gz" -C "$SRC" profiles profiles.yaml verge.yaml 2>/dev/null || true
```

```powershell
# Windows PowerShell 一键备份 Clash Verge Rev 核心配置
$src = "$env:APPDATA\io.github.clash-verge-rev.clash-verge-rev"
$dst = "$HOME\Documents\Clash-Backups\verge-backup-$(Get-Date -Format 'yyyyMMdd').zip"
New-Item -ItemType Directory -Force -Path (Split-Path $dst) | Out-Null
Compress-Archive -Path "$src\profiles", "$src\profiles.yaml", "$src\verge.yaml" -DestinationPath $dst -Force
```

> 安全提醒：`profiles.yaml` 与订阅 YAML 文件里包含你的订阅 token 以及节点密码/UUID。**切勿把未加密的备份上传到公开网盘、GitHub 公开仓库或发到公共群聊。**

## 五、备份文件的命名与轮换建议

为了避免时间久了文件夹里躺着几十个分不清谁是谁的 `config (1).yaml`，推荐采用统一的命名规范：

```text
Clash-Backups/
├── airport-a/
│   ├── airport-a-2026-11-01.yaml
│   └── airport-a-2026-12-01.yaml
├── overrides/
│   └── custom-dns-merge.yaml
└── full-archives/
    └── verge-backup-20261201.zip
```

每次机场大调整节点、或者你修改了全局覆写规则后备份一份即可，通常保留最近 2–3 个版本，旧的及时清理。如果你还在同时使用多家机场，可以配合 [Clash如何管理多个配置文件？](/guide/subscription/17-clash-manage-profiles/) 建立清晰的多配置结构。

## 六、备份安全自查清单

在把备份存进密码管理器、加密压缩包或私人硬盘之前，花十秒核对这三项：

1. **是否开启了加密**：使用 `7-Zip` / `AES-256` 压缩包或本地加密磁盘镜像存放包含 token 的文件；
2. **是否定期演练恢复**：每季度随机抽一份备份文件拖进测试配置里验证能否正常解析，避免真要用时才发现文件损坏；
3. **订阅泄露后的止损**：如果不小心把备份发给了别人，立刻登录机场后台点击 **「重置订阅地址」**，旧备份里的节点密码和 token 会随之失效。

## 七、延伸阅读

- [Clash订阅更新失败怎么办？](/guide/subscription/12-clash-sub-update-failed/)
- [Clash如何添加多个机场订阅？](/guide/subscription/13-clash-multiple-subscriptions/)
- [Clash如何删除失效订阅和重复配置？](/guide/subscription/14-clash-clean-invalid-subs/)
- [配置常见问题](/faq/configuration/) | [客户端总览](/clients/)

## 常见问题（FAQ）

**Q1：本地导入的备份配置能用多久？**  
只要机场后端没有更换服务器 IP、端口、UUID 或传输密码，本地 YAML 就能一直正常工作。一旦机场调整了节点参数，你需要重新拉取或重新备份一次。

**Q2：为什么我备份出来的 `.yaml` 文件在别的新电脑上导入提示找不到 `rule-providers`？**  
很多现代配置会使用远程规则集（`rule-providers`），第一次在新电脑上启动时需要联网把 `.mrs` 或 `.yaml` 规则文件下载到缓存目录。确保新设备能短暂联网拉取规则集，或把 `providers` 缓存目录一并拷贝过去。

**Q3：备份的时候可以把 `cache.db` 和日志文件一起打包吗？**  
不需要。`cache.db`、日志目录以及内核运行临时文件通常体积较大且包含历史状态，重装后客户端会自动重建；备份 `profiles`、`profiles.yaml` 和核心设置文件就足够了。

**Q4：有没有推荐的安全存放方式？**  
最稳妥的是存放在带主密码的密码管理器（如 Bitwarden/KeePass 附件）或本地加密压缩包里。如果只是临时在电脑和手机间传输，优先使用局域网直传或 AirDrop，传输完毕后及时删除中转文件。
