---
title: Clash如何添加多个机场订阅？
description: 详解在 Clash Verge Rev、Android 与 iOS 客户端中添加并切换多个机场订阅的方法，对比独立配置切换与 Proxy-Providers 合并两种方案的优缺点与 YAML 示例。
---

# Clash如何添加多个机场订阅？

只用一个机场，最怕遇到突发维护、节点抽风或者月底流量提前见底。很多有经验的用户都会同时保留两家或更多机场订阅：一家作主力日常使用，另一家作低倍率备胎或专线应急。在 Clash 生态中，添加多个机场订阅主要有**两种做法**：最简单的「多配置文件独立切换」，以及更进阶的「用 `proxy-providers` 合并到同一份配置里」。本文把这两种方法都讲透，并给出可直接使用的 YAML 模板。

## 一、方案对比：独立切换 vs 合并管理

在动手之前，先根据你的使用习惯选对方案：

| 对比维度 | 方案 A：多配置卡片独立切换 | 方案 B：`proxy-providers` 合并配置 |
| --- | --- | --- |
| 上手难度 | 极低（新手友好） | 中等（需编辑基础 YAML） |
| 切换方式 | 在订阅页单击另一张卡片 | 在代理页不同策略组之间直接选节点 |
| 规则一致性 | 各用各家机场的规则 | 统一使用你自己的一套分流规则 |
| 故障隔离 | 一家配置写坏不影响另一家 | 需做好 provider 错误排查 |
| 适用场景 | 一主一备、偶尔手动切换 | 多家机场同时在线、按业务分流 |

如果你的需求只是“主力挂了能切到备用”，方案 A 已经完全够用；如果你想实现“AI 工具走机场 A、流媒体走机场 B、自动故障转移”，那就非常值得学一下方案 B。

## 二、方案 A：在客户端里添加多张订阅卡片（推荐新手）

### 1. Windows / macOS（[Clash Verge Rev](/clients/clash-verge-rev/)）

1. 打开 Clash Verge Rev，进入左侧 **「订阅（Profiles）」**；
2. 像导入第一个订阅一样，把第二家机场的 Clash 订阅链接粘贴到顶部输入框并点击 **「导入」**；
3. 导入后列表中会并排出现两张独立卡片，**右键卡片 → 「编辑信息」**，把名字改成一眼能分清的格式（例如 `A机场-主力月付`、`B机场-按量备用`）；
4. **哪张卡片需要生效，就左键单击哪张卡片**。切换到备用机场后，左侧「代理」页面的节点列表会自动刷新为备用机场的节点；
5. 建议把两家机场的自动更新周期错开（或都设为 `1440` 分钟），避免需要应急时发现备用配置还是几个月前的旧节点。

### 2. Android（Mihomo 内核客户端）

在安卓客户端中点击 **「配置」** → 右上角 `+` → 再次从 URL 导入第二条订阅。保存后列表会出现多条配置项，需要切换时直接点击对应条目的单选圆圈，再回到首页重启一次代理开关（部分客户端支持热重载，无需手动断连）。

### 3. iOS（[Shadowrocket](/clients/shadowrocket/) 与 [Stash](/clients/stash/)）

- **Shadowrocket**：可以同时添加多条 `Subscribe` 记录。小火箭会把所有订阅拉取下来的节点展示在同一个首页列表里，但按订阅备注分组显示，切换时直接点选另一组里的节点即可，不需要整体切配置。
- **Stash**：支持在「配置」列表中保存多份远程 YAML，点选哪一份就激活哪一份，逻辑与桌面端 Clash Verge Rev 基本一致。

## 三、方案 B：使用 `proxy-providers` 在同一份配置里合并多个机场

Mihomo 内核原生支持 `proxy-providers` 字段，它允许你把多家机场的订阅 URL 当作独立的“节点池”引入同一份本地主配置里，从而在不频繁切换配置文件的情况下，同时调度所有机场的节点。

下面是一个最小可用、结构清晰的合并配置示例（请将 `url` 替换为你的真实订阅链接）：

```yaml
mixed-port: 7890
allow-lan: false
mode: rule
log-level: info

# 引入两家不同机场作为独立节点池
proxy-providers:
  provider_main:
    type: http
    url: "https://provider-a.example.com/sub?token=TOKEN_A"
    interval: 86400
    path: ./providers/provider_main.yaml
    health-check:
      enable: true
      interval: 300
      url: https://www.gstatic.com/generate_204
    override:
      additional-prefix: "[A] "

  provider_backup:
    type: http
    url: "https://provider-b.example.com/sub?token=TOKEN_B"
    interval: 86400
    path: ./providers/provider_backup.yaml
    health-check:
      enable: true
      interval: 300
      url: https://www.gstatic.com/generate_204
    override:
      additional-prefix: "[B] "

# 策略组：按场景自由引用不同节点池
proxy-groups:
  - name: "节点选择"
    type: select
    use:
      - provider_main
      - provider_backup

  - name: "主力优选"
    type: url-test
    use:
      - provider_main
    interval: 300
    tolerance: 50

  - name: "自动容灾"
    type: fallback
    proxies:
      - "主力优选"
    use:
      - provider_backup
    interval: 300

rules:
  - GEOIP,LAN,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,节点选择
```

这个配置有三个非常实用的细节：

1. **`additional-prefix` 自动加前缀**：两家机场很可能都有叫 `香港 01` 的节点，如果不加 `[A] ` / `[B] ` 前缀，合并后不仅分不清来源，甚至会因为节点重名引发冲突。
2. **`path` 单独存放缓存文件**：每个 `provider` 指定不同的 `./providers/*.yaml`，方便单独排查哪家订阅拉取失败。
3. **`fallback` 自动容灾组**：当主力机场全部节点测速不可用时，流量会自动滑向 `provider_backup` 备用池，不需要你手动切配置。

## 四、添加多个订阅时的常见坑点

- **误以为导入即叠加**：在 Clash Verge Rev 里导入第二条订阅**不会**自动把两组节点合在一起，只有激活的那个配置生效；想叠加节点必须用 `proxy-providers` 或 [Clash订阅转换](/guide/subscription/18-clash-sub-converter/)。
- **节点池里混入公告假节点**：很多机场会在订阅顶部放“剩余流量：XX GB”“官网地址”等提示节点，使用 `proxy-providers` 时可以加上 `exclude-filter` 过滤掉它们，避免被 `url-test` 或 `fallback` 选中。
- **配置文件越堆越多**：测试过的过期订阅、重复导入的副本要及时清理，可参考 [Clash如何删除失效订阅和重复配置？](/guide/subscription/14-clash-clean-invalid-subs/)。

```yaml
# 在 provider 中过滤掉提示性假节点
exclude-filter: "(?i)剩余|到期|套餐|官网|重置|流量"
```

## 五、相关阅读

- [Clash如何管理多个配置文件？](/guide/subscription/17-clash-manage-profiles/)
- [Clash订阅更新失败怎么办？](/guide/subscription/12-clash-sub-update-failed/)
- [Clash 机场排行榜](/clash-airport-ranking/)（挑选互补的主力与备用服务商）
- [订阅常见问题](/faq/subscription/)

## 常见问题（FAQ）

**Q1：把多个机场合并到同一份配置后，会不会更耗流量？**  
平时不会，因为业务流量只会走你当前选中的那个节点。唯一会多出一点点流量的是 `health-check` 健康检查请求（每 5 分钟对节点发一次极小的 204 测速包），正常使用可以忽略不计；如果用的是按量计费的备用机场，可以把它的 `health-check.interval` 调大到 `1800` 或按需关闭。

**Q2：两家机场订阅格式不一样，一个 Clash 一个通用 Base64，能用 `proxy-providers` 合并吗？**  
Mihomo 内核对 `proxy-providers` 支持解析 Clash YAML 以及部分 Base64/URI 列表，但稳定性最好、报错最少的方式还是两边都使用机场提供的 Clash / Mihomo 订阅链接。

**Q3：切换配置文件时，正在打开的网页或终端会断一下吗？**  
会的。切换配置卡片会重载内核规则与策略组，长连接（如 SSH、下载任务）可能会短暂断开；而使用 `proxy-providers` 在策略组内切换节点影响相对更小。

**Q4：同时有两家机场，如何搭配最省钱又省心？**  
常见且实用的组合是：**1 家口碑稳、流量够用的月付/季付作主力 + 1 家不限时按量付费（或低门槛小包）作备用**。这样既不用每个月付双份月租，又能在主力维护时随时有节点救急。
