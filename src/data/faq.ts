export interface FaqEntry {
  category: string
  q: string
  a: string
  link?: string
}

export const FAQ_CATEGORIES = [
  'Clash基础问题',
  'Clash客户端下载',
  'Clash安装问题',
  'Clash订阅问题',
  'Clash规则配置',
  'Clash节点问题',
  'Clash网络故障',
  'Clash机场选择',
  'Clash套餐与流量',
  'Clash AI与流媒体',
]

export const FAQ_ITEMS: FaqEntry[] = [
  // 1. Clash基础问题 (11)
  { category: 'Clash基础问题', q: 'Clash 是什么？', a: 'Clash 是一种基于规则分流的代理核心软件，能够根据域名、IP 和地理位置自动决定流量走直连还是代理节点。', link: '/knowledge/basics/what-is-clash/' },
  { category: 'Clash基础问题', q: 'Clash 本身自带翻墙节点吗？', a: '不自带。Clash 只是本地客户端/内核工具，需要配合机场服务商提供的订阅链接或自建节点才能使用。' },
  { category: 'Clash基础问题', q: 'Clash 和 Clash Verge Rev 是什么关系？', a: '原版 Clash 核心已归档停止维护；Clash Verge Rev 是社区持续维护的图形客户端，内置兼容且更现代的 Mihomo（Clash Meta）内核。', link: '/knowledge/basics/clash-vs-verge-rev/' },
  { category: 'Clash基础问题', q: '什么是 Mihomo（Clash Meta）内核？', a: 'Mihomo 是目前最活跃的 Clash 生态开源内核，延续了 YAML 配置语法并新增对 VLESS Reality、Hysteria2 等协议的支持。' },
  { category: 'Clash基础问题', q: 'Clash 和梯子、机场有什么区别？', a: '“梯子”是网络代理服务的口语统称，“机场”指提供多节点订阅的服务商，而 Clash 是运行在电脑或手机上的客户端软件。' },
  { category: 'Clash基础问题', q: '2027clashtizi.blog 是 Clash 官方网站吗？', a: '不是。本站是独立第三方中文教程与机场资料整理平台，与 Clash 开源项目及任何客户端作者没有官方隶属关系。' },
  { category: 'Clash基础问题', q: '什么是 Clash 订阅链接？', a: '订阅链接是机场后台分配的 HTTPS 地址，客户端拉取后会自动生成节点列表、策略组和分流规则。', link: '/knowledge/basics/subscription-and-yaml/' },
  { category: 'Clash基础问题', q: 'YAML 配置文件是什么？', a: 'YAML 是 Clash 使用的文本配置格式，用缩进记录代理节点、代理组、DNS 和分流规则。' },
  { category: 'Clash基础问题', q: '为什么不能直接下载来路不明的“破解版 Clash”？', a: '代理客户端会接管设备网络流量，第三方修改版可能夹带木马或窃取订阅与账号凭据，务必从 GitHub 官方 Releases 或正规商店获取。' },
  { category: 'Clash基础问题', q: '新手电脑端用什么客户端最稳妥？', a: 'Windows 与 macOS 优先推荐仍在活跃维护的 Clash Verge Rev 或 FlClash。', link: '/clients/clash-verge-rev/' },
  { category: 'Clash基础问题', q: '什么是规则分流？', a: '规则分流指国内网站和局域网直连、海外受限域名走代理，既能保持国内访问速度也能节省机场流量。' },

  // 2. Clash客户端下载 (10)
  { category: 'Clash客户端下载', q: 'Windows 电脑在 GitHub 下载页选哪个文件？', a: '主流 64 位 Windows 电脑下载包含 x64-setup.exe 的安装包即可。' },
  { category: 'Clash客户端下载', q: 'Mac 电脑怎么区分 arm64 和 x64 安装包？', a: 'M1 / M2 / M3 / M4 芯片 Mac 选 aarch64.dmg（arm64），老款 Intel 芯片 Mac 选 x64.dmg。' },
  { category: 'Clash客户端下载', q: 'Android 手机 APK 怎么选架构？', a: '绝大多数近五年安卓手机选 arm64-v8a.apk；不确定时下载 universal.apk 通用包。' },
  { category: 'Clash客户端下载', q: 'iPhone / iPad 能安装 Clash Verge Rev 吗？', a: '不能，Clash Verge Rev 面向桌面端。iOS 推荐使用 Shadowrocket、Stash、Karing 或 Hiddify。', link: '/clients/' },
  { category: 'Clash客户端下载', q: '为什么国区 App Store 搜不到小火箭和 Stash？', a: '相关代理应用未在中国大陆区商店上架，需要使用美区、港区或台区等外区 Apple ID 登录下载。' },
  { category: 'Clash客户端下载', q: 'Linux 系统可以使用哪些 Clash 客户端？', a: 'Clash Verge Rev、FlClash 和 v2rayN 均提供 Linux 桌面端发布包。' },
  { category: 'Clash客户端下载', q: 'Clash for Windows 还能继续用吗？', a: '原项目早已停止维护，缺少安全更新和新协议支持，建议迁移至 Clash Verge Rev。' },
  { category: 'Clash客户端下载', q: 'Hiddify 和 Karing 适合新手吗？', a: '适合。两者均基于 sing-box 内核且提供简体中文与跨平台统一界面，并兼容常见订阅格式。' },
  { category: 'Clash客户端下载', q: 'Stash 和 Shadowrocket 有什么区别？', a: 'Stash 原生兼容 Clash YAML 语法与覆写，界面更贴近桌面 Clash；Shadowrocket 更轻量且支持更广泛的单节点协议格式。' },
  { category: 'Clash客户端下载', q: 'v2rayN 和 Clash Verge Rev 哪个更推荐？', a: '偏好 Clash 规则体系与现代图形界面选 Clash Verge Rev；习惯轻量多核心与 Base64 通用订阅可选 v2rayN。' },

  // 3. Clash安装问题 (10)
  { category: 'Clash安装问题', q: 'Windows 安装 Clash Verge Rev 提示缺少 WebView2 怎么办？', a: '安装 Microsoft Edge WebView2 运行时即可解决，或下载客户端带依赖的完整安装版。' },
  { category: 'Clash安装问题', q: 'Windows 杀毒软件误报怎么处理？', a: '确认安装包来自官方 GitHub Releases 并校验来源后，可在安全中心按需添加信任或排除目录。' },
  { category: 'Clash安装问题', q: 'macOS 打开提示“应用已损坏”怎么解决？', a: '常见于未公证的开源软件。可在系统设置“隐私与安全性”允许运行，或确认官网指引后解除隔离属性。' },
  { category: 'Clash安装问题', q: '客户端需要安装到 C 盘吗？', a: '不一定，建议安装在全英文、无空格的目录路径，减少核心进程启动异常。' },
  { category: 'Clash安装问题', q: 'Android 安装 APK 提示“未知来源”怎么办？', a: '确认安装包来源安全后，在系统设置中临时允许当前浏览器或文件管理器安装未知应用。' },
  { category: 'Clash安装问题', q: '装完客户端后必须开启服务模式吗？', a: '仅在需要 TUN 虚拟网卡模式接管全局/终端流量时才需要安装并启用服务模式。' },
  { category: 'Clash安装问题', q: '升级客户端前需要卸载旧版本吗？', a: '同系列版本通常可直接覆盖安装，但升级前建议先备份现有订阅链接与本地自定义覆写。' },
  { category: 'Clash安装问题', q: '电脑同时装了两个代理客户端会冲突吗？', a: '同时运行会争抢系统代理端口和 TUN 网卡，同一时间请只开启一个代理软件。' },
  { category: 'Clash安装问题', q: 'iOS 安装小火箭后第一次连接提示添加 VPN 配置要允许吗？', a: '需要允许。iOS 系统代理能力通过系统 VPN 扩展接口工作。' },
  { category: 'Clash安装问题', q: '安装后浏览器插件 SwitchyOmega 还需要吗？', a: '普通用户开启客户端自带的系统代理即可，无需再叠加代理插件以免路由冲突。' },

  // 4. Clash订阅问题 (11)
  { category: 'Clash订阅问题', q: 'Clash 订阅链接怎么导入？', a: '复制机场后台的 Clash/Mihomo 订阅链接，进入客户端「订阅/Profiles」粘贴并点击导入，再选中激活该配置。', link: '/knowledge/subscription/import-and-update/' },
  { category: 'Clash订阅问题', q: '导入订阅提示 invalid yaml 或格式错误怎么办？', a: '可能复制成了 Base64 通用订阅或链接被截断；请确认在机场后台点击的是 Clash/Mihomo 专用订阅按钮。' },
  { category: 'Clash订阅问题', q: '多久更新一次订阅合适？', a: '通常建议开启每 24 小时自动更新一次，或遇到节点失效、机场发通知迁移时手动更新。' },
  { category: 'Clash订阅问题', q: '订阅链接可以发给朋友一起用吗？', a: '不建议。大多数机场会限制同时在线设备数与异常 IP，共享可能导致封号或流量被迅速耗尽。' },
  { category: 'Clash订阅问题', q: '更换新机场后怎么清理旧订阅？', a: '在客户端配置列表先激活新订阅，确认可用后再删除旧配置，避免误删唯一可用配置。' },
  { category: 'Clash订阅问题', q: '订阅更新失败显示 timeout 怎么办？', a: '检查本地网络与系统时间，必要时切换为“通过代理更新订阅”或使用手机热点重试。' },
  { category: 'Clash订阅问题', q: '什么是订阅转换？有安全风险吗？', a: '订阅转换是把一种格式的链接转成另一种。公开第三方转换后端可能记录你的订阅信息，能直接用原生 Clash 订阅就尽量不要经第三方转换。' },
  { category: 'Clash订阅问题', q: '多个机场订阅可以同时保存在一个客户端吗？', a: '可以。在 Profiles 中添加多条订阅并分别命名，随时点击切换当前启用项即可。', link: '/knowledge/subscription/backup-and-convert/' },
  { category: 'Clash订阅问题', q: '订阅链接泄露了怎么办？', a: '立即登录机场后台使用“重置订阅链接/Reset URL”功能，旧链接会立即失效。' },
  { category: 'Clash订阅问题', q: '手机和电脑能用同一条订阅链接吗？', a: '通常可以，只要同时在线设备数不超过该套餐的限制即可。' },
  { category: 'Clash订阅问题', q: '导入订阅后看不到节点列表？', a: '确认订阅是否已选中激活（高亮），以及客户端内核版本是否支持该机场使用的协议。' },

  // 5. Clash规则配置 (10)
  { category: 'Clash规则配置', q: '规则模式、全局模式、直连模式有什么区别？', a: '规则模式按规则分流（推荐日常）；全局模式让所有流量走代理（排查问题用）；直连模式全部不走代理。', link: '/knowledge/rules/modes-and-dns/' },
  { category: 'Clash规则配置', q: '日常使用应该开规则模式还是全局模式？', a: '绝大多数场景都推荐“规则模式”，既保证国内访问速度又不浪费机场流量。' },
  { category: 'Clash规则配置', q: '什么是 TUN 模式？什么时候需要开启？', a: 'TUN 通过创建虚拟网卡接管系统绝大多数 TCP/UDP 流量，适合命令行终端、桌面 IDE、游戏等不遵循系统代理的程序。', link: '/knowledge/rules/tun-mode-guide/' },
  { category: 'Clash规则配置', q: 'Fake-IP 和 Redir-Host 有什么区别？', a: 'Fake-IP 解析响应快、能降低 DNS 泄露风险，是现代 Clash Verge Rev / Mihomo 的常用默认模式。' },
  { category: 'Clash规则配置', q: '为什么开了系统代理，国内网银或内网打不开？', a: '可在绕过列表添加对应内网网段，或改用规则模式检查相关域名是否被误判走代理。' },
  { category: 'Clash规则配置', q: '策略组里的 Auto / 自动选择好用吗？', a: '自动选择会根据延迟定期切节点，适合普通浏览；使用 Claude、ChatGPT 等风控敏感服务时建议手动固定单地区节点。' },
  { category: 'Clash规则配置', q: '修改规则后更新订阅被覆盖怎么办？', a: '应使用客户端提供的“覆写/Override”或“扩展脚本”功能，而不是直接手改拉取下来的远端配置。' },
  { category: 'Clash规则配置', q: '混合端口 mixed-port 默认是多少？', a: '常见默认端口是 7890 或 7897（以你客户端设置页显示的实际端口为准）。' },
  { category: 'Clash规则配置', q: '终端如何临时走 Clash 代理？', a: '在 Bash 设置 `export HTTPS_PROXY=http://127.0.0.1:7897`，在 PowerShell 设置 `$env:HTTPS_PROXY="http://127.0.0.1:7897"`（端口按实际修改）。' },
  { category: 'Clash规则配置', q: '为什么需要关闭“局域网连接”开关？', a: '在公共 Wi-Fi 下开启允许局域网连接可能让他人蹭用你的代理端口，仅在家里需要给其他设备共享时再开启。' },

  // 6. Clash节点问题 (10)
  { category: 'Clash节点问题', q: '节点延迟显示很低，为什么打开网页却很慢？', a: '延迟测试仅反映握手或 HTTP 响应耗时，实际下载还取决于出口带宽、丢包率及晚高峰负载。' },
  { category: 'Clash节点问题', q: '节点显示 Timeout 一定是机场挂了吗？', a: '不一定，可能是本地系统时间误差过大、客户端版本过旧、路由器防火墙或运营商波动导致的。' },
  { category: 'Clash节点问题', q: '节点名称里的 0.5x、1x、2x 是什么意思？', a: '这是流量倍率。比如 2x 表示消耗 1GB 实际流量会在套餐里扣除 2GB。' },
  { category: 'Clash节点问题', q: 'IPLC / IEPL 专线和普通中转节点有什么区别？', a: '专线通常走跨境点对点通道，晚高峰稳定性和丢包控制相对更好，但具体体验仍取决于服务商带宽冗余。' },
  { category: 'Clash节点问题', q: '为什么有些节点地区显示香港，打开网站却识别成别处？', a: '目标网站的 IP 地理数据库更新频率不同，或机场采用广播/落地分离出口所致。' },
  { category: 'Clash节点问题', q: '节点怎么选最适合日常浏览？', a: '通常优先选择延迟较低、负载适中且倍率合理的港/台/日/新/美节点。' },
  { category: 'Clash节点问题', q: '为什么晚上 8 点到 11 点容易变慢？', a: '这是跨境出口晚高峰时段，可切换备用线路或错峰选择负载较低的地区节点。' },
  { category: 'Clash节点问题', q: '测速显示绿色数字，却依然打不开 Google？', a: '检查是否已开启「系统代理」或「TUN 模式」，并确认节点未被目标网站风控拦截。' },
  { category: 'Clash节点问题', q: '节点越多是不是机场就越好？', a: '并非如此。稳定性、协议兼容性、带宽冗余和售后透明度比单纯堆砌节点数量更重要。' },
  { category: 'Clash节点问题', q: '应该经常一键全量测速吗？', a: '不需要频繁全量测速，测速本身也会产生额外请求并可能触发部分服务商限流。' },

  // 7. Clash网络故障 (10)
  { category: 'Clash网络故障', q: '开启代理后所有网页（包括国内）都断网怎么办？', a: '先关闭系统代理与 TUN 恢复上网，再检查客户端内核是否正常启动及端口是否被其他程序占用。', link: '/knowledge/troubleshooting/connection-failed/' },
  { category: 'Clash网络故障', q: '系统时间不准会导致无法连接吗？', a: '会。多数加密代理协议依赖 TLS/时间戳校验，请开启系统“自动设置时间”并保证误差在 60 秒内。' },
  { category: 'Clash网络故障', q: '浏览器提示 DNS_PROBE_FINISHED_NXDOMAIN 怎么排查？', a: '刷新系统 DNS 缓存，或检查 Clash 的 DNS 模块配置是否存在上游解析超时。' },
  { category: 'Clash网络故障', q: 'TUN 模式无法启动怎么办？', a: '确认已安装服务模式或以管理员权限启动客户端，并关闭冲突的杀毒软件虚拟网卡或旧版 VPN。' },
  { category: 'Clash网络故障', q: '退出 Clash 后电脑上不了网怎么办？', a: '大概率是异常退出导致系统代理未自动关闭。进入系统网络设置手动关闭代理开关即可恢复。' },
  { category: 'Clash网络故障', q: '订阅配置文件报错无法加载怎么处理？', a: '核对报错行号，若为远端订阅，尝试重新拉取或更换兼容 Mihomo 内核的客户端。', link: '/knowledge/troubleshooting/subscription-error/' },
  { category: 'Clash网络故障', q: '手机切换到 5G 后连不上怎么办？', a: '尝试重启代理开关或切换节点；部分运营商对特定端口/协议存在差异。' },
  { category: 'Clash网络故障', q: '网页图片加载不全但文字能打开？', a: '常见于 CDN 域名分流不一致或 DNS 污染，尝试切换到规则模式下的稳定节点并清空浏览器缓存。' },
  { category: 'Clash网络故障', q: 'Git clone 或 npm install 走不了代理怎么办？', a: '开启 TUN 模式，或在当前终端显式配置 HTTP_PROXY / HTTPS_PROXY。' },
  { category: 'Clash网络故障', q: '如何确认本地代理端口确实在监听？', a: 'Windows 可用 `netstat -ano | findstr 7897` 检查，macOS/Linux 可用 `lsof -i :7897` 核实。' },

  // 8. Clash机场选择 (10)
  { category: 'Clash机场选择', q: 'Clash 机场怎么选择才不容易踩坑？', a: '重点核查：是否提供标准 Clash/Mihomo 订阅、是否支持低门槛月付试水、套餐与倍率是否透明、以及是否有明确维护渠道。', link: '/knowledge/selection/how-to-choose-clash-airport/' },
  { category: 'Clash机场选择', q: '本站推荐的 12 家机场都有哪些？', a: '包括边缘节点（主推）、极连云、光年梯、速界、快狸、可信云、云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速。', link: '/clash-airport-ranking/' },
  { category: 'Clash机场选择', q: '为什么边缘节点排在第一位？', a: '边缘节点（EdgeNova）是本站唯一重点商业主推品牌，我们在榜单与专题页均明确披露了商业合作属性，不会将商业主推伪装成独立测速排名。', link: '/clash-airport-ranking/edgenova/' },
  { category: 'Clash机场选择', q: '没有核验过的机场参数为什么不直接写数字？', a: '本站坚持真实资料原则，无法核实的套餐价格、流量、协议与节点数量统一标注“资料待核验”，绝不编造虚假数据。' },
  { category: 'Clash机场选择', q: '新手适合一上来就买大额年付吗？', a: '不推荐。首次使用建议先选月付或低门槛体验方案，确认与自己宽带和客户端兼容后再考虑长周期。', link: '/knowledge/selection/monthly-vs-yearly/' },
  { category: 'Clash机场选择', q: '如何识别虚假的机场测速宣传？', a: '警惕没有标注测试时间/地点/本地宽带环境、动辄宣称“全天候跑满千兆永不跑路”的夸张宣传。' },
  { category: 'Clash机场选择', q: '什么是 Clash 兼容机场？', a: '指后台直接提供标准 Clash / Mihomo YAML 订阅链接、导入后可直接使用规则与策略组的机场服务。' },
  { category: 'Clash机场选择', q: '商业主推和客观评测有什么区别？', a: '商业主推反映本站的推广排序与合作关系；客观资料仅展示已核验参数和待核验清单，两者必须分开呈现。' },
  { category: 'Clash机场选择', q: '为什么建议同时留一个备用订阅？', a: '任何单一网络服务都有可能临时维护或波动，重要办公/开发场景保留低成本备用能提升容错。' },
  { category: 'Clash机场选择', q: '购买前最应该先问或先查什么？', a: '先查：月付入口、流量重置规则、高倍率节点标注、设备数量限制和退款/工单说明。' },

  // 9. Clash套餐与流量 (10)
  { category: 'Clash套餐与流量', q: '边缘节点的 15 元/月和约 5.9 元/月是什么关系？', a: '15 元/月是限时体验月付套餐；约 5.9 元/月是 45GB/月年付套餐叠加优惠券后的折算参考价格，不是月付单价。', link: '/clash-airport-ranking/edgenova/' },
  { category: 'Clash套餐与流量', q: '45GB/月流量大概够干什么？', a: '足够日常文字检索、AI 对话、收发邮件与轻量代码开发；若每天看 4K 视频或下载大型模型文件，则需要更大流量。' },
  { category: 'Clash套餐与流量', q: '怎么比较不同机场的套餐性价比？', a: '不要只看总价，应统一折算为“每 100GB 实际可用流量（考虑倍率）成本”并结合付款周期风险比较。', link: '/knowledge/selection/plan-and-multiplier/' },
  { category: 'Clash套餐与流量', q: '按量付费和不限时流量包有什么区别？', a: '按量/不限时包适合低频备用用户；常规月付/年付适合每天稳定使用的用户，通常按月重置流量。' },
  { category: 'Clash套餐与流量', q: 'Clash 机场优惠码怎么使用？', a: '在注册后选择套餐进入结算页时，找到“优惠码/Coupon”输入框填入并点击验证，确认金额扣减后再付款。' },
  { category: 'Clash套餐与流量', q: '没用完的月付流量会结转到下个月吗？', a: '绝大多数月付/年付周期套餐都会在账单日清零重置，不结转。具体以商家条款为准。' },
  { category: 'Clash套餐与流量', q: '为什么后台显示的流量比我感觉的用得快？', a: '常见原因：看高清视频、系统/IDE 在后台大体积更新、误开了全局模式或使用了高倍率节点。' },
  { category: 'Clash套餐与流量', q: '流量重置周期是按自然月还是购买日？', a: '多数按购买日对应日期循环重置，也有部分按自然月 1 号重置，下单前请看清说明。' },
  { category: 'Clash套餐与流量', q: '低价年付套餐有哪些潜在风险？', a: '长周期锁定资金，若后续线路质量下滑或服务调整，退订成本较高。' },
  { category: 'Clash套餐与流量', q: '如何控制日常流量消耗？', a: '保持规则模式确保国内视频与下载直连，并在大文件下载时留意当前选中节点的倍率。' },

  // 10. Clash AI与流媒体 (10)
  { category: 'Clash AI与流媒体', q: '为什么用香港节点经常打不开 ChatGPT 或 Gemini？', a: '因为部分海外 AI 平台未对香港地区开放服务。建议为 AI 域名单独分流到美/日/新/台等支持地区节点。', link: '/ai/network-guide/' },
  { category: 'Clash AI与流媒体', q: 'Claude 频繁封号或弹窗验证怎么降低风险？', a: '尽量固定单一支持地区出口，避免频繁跨国切换节点，并减少多人共用的高风险机房 IP。' },
  { category: 'Clash AI与流媒体', q: 'DeepSeek、Kimi 等国产 AI 需要走代理吗？', a: '不需要。国内版应保持在 Clash 规则模式的直连列表中，速度更快且不浪费机场流量。' },
  { category: 'Clash AI与流媒体', q: 'Cursor / Claude Code 等 AI 编程工具连不上怎么办？', a: '桌面 IDE 和终端 CLI 往往不遵循浏览器/系统代理，建议开启 Clash TUN 模式或配置终端代理变量。' },
  { category: 'Clash AI与流媒体', q: '为什么会频繁遇到 Cloudflare “验证你是人类”？', a: '通常是当前节点 IP 共享人数多、被标记为高风险访问源，更换负载较低的节点通常能缓解。' },
  { category: 'Clash AI与流媒体', q: 'Netflix 只能看到自制剧怎么办？', a: '说明当前出口 IP 未通过该地区非自制剧版权校验，可切换其他标注支持的节点或以实时测试为准。' },
  { category: 'Clash AI与流媒体', q: 'YouTube 4K 卡顿怎么排查？', a: '先在客户端查看当前节点延迟与速率，再避开晚高峰拥堵节点或检查本地带宽限制。' },
  { category: 'Clash AI与流媒体', q: 'AI 工具和流媒体分流需要单独买两个机场吗？', a: '通常不需要。只要机场提供多地区节点，在 Clash 规则里为 AI 和流媒体设置独立策略组即可。' },
  { category: 'Clash AI与流媒体', q: 'Telegram 桌面版一直 Connecting 怎么解决？', a: '在 Telegram 设置的代理选项中填入 Clash 本地 SOCKS5/HTTP 端口，或直接开启 TUN 模式。' },
  { category: 'Clash AI与流媒体', q: '本站的 AI 工具中心提供官方下载链接吗？', a: '提供。我们在 /ai/ 工具库中整理了 23 款主流 AI 产品的官方访问地址、本地归档真实图标与网络使用提示。', link: '/ai/' },
]
