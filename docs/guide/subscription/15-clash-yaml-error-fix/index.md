---
title: Clash YAML配置文件错误如何修复？
description: 全面解析 Clash / Mihomo YAML 配置文件常见语法与结构错误，涵盖缩进 Tab 混用、冒号空格缺失、策略组引用断裂、端口占用与旧字段弃用，附快速校验方法。
---

# Clash YAML配置文件错误如何修复？

不管你是自己手写 `proxy-providers` 合并配置、修改分流规则，还是把机场给的配置文件拖进 [Clash Verge Rev](/clients/clash-verge-rev/) 时突然弹出一长串英文报错，只要看到 `yaml:`、`unmarshal` 或 `config validate failed`，本质上都是 YAML 语法或 Clash/Mihomo 配置结构出了问题。YAML 对格式非常严格，但它的规则其实很简单。掌握本文的排查方法后，90% 的配置报错都能在两分钟内修好。

## 一、先看懂报错行号与关键词

Clash/Mihomo 内核在校验失败时，通常会直接告诉你**第几行出了什么问题**。常见报错对照如下：

| 报错信息 | 常见原因 | 修复方式 |
| --- | --- | --- |
| `yaml: line 42: found character that cannot start any token` | 缩进混用了 `Tab` 键、特殊字符未加引号 | 把 Tab 替换成 2 个空格，包含特殊符号的值加双引号 |
| `yaml: line 18: mapping values are not allowed in this context` | 冒号 `:` 后面漏了空格，或缩进错了一层 | 检查本行与上一行的对齐，确保键值对写成 `key: value` |
| `cannot unmarshal !!str into ...` | 类型写错，比如需要列表却写成了单个字符串 | 给列表项加上 `- ` 前缀，或核对字段类型 |
| `proxy group [XXX]: proxy [YYY] not found` | 策略组引用了一个不存在或被改名的节点/组名 | 核对名称是否完全一致（含空格、emoji） |
| `dns.fallback: invalid` / `duplicate key` | 同一层级出现了重复字段名 | 合并或删除重复的键名 |
| `bind: address already in use` | 端口被其他程序或残留内核占用了 | 修改 `mixed-port` 或结束旧进程 |

## 二、YAML 语法的五条铁律

手改 Clash 配置文件时，只要守住这五条规则，基本不会触发语法报错：

1. **永远用空格缩进，禁用 Tab 键**：统一使用 **2 个空格**表示下一层级。在 VS Code 等编辑器右下角确认当前是 `Spaces: 2`，而不是 `Tabs`。
2. **冒号后面必须跟一个空格**：`mode: rule` 正确，`mode:rule` 错误。
3. **短横线列表符 `-` 后面必须跟一个空格**：`- DIRECT` 正确，`-DIRECT` 错误。
4. **包含特殊字符的字符串要加引号**：节点名或规则里如果出现 `: `、`#`、`*`、`&`、`%`、`[`、`]`、`{`、`}` 等 YAML 保留字符，务必用双引号包起来，例如 `name: "香港 01 #主力"`。
5. **注意中英文标点**：切勿把英文冒号 `:`、英文逗号 `,` 或英文引号 `"` 误打成中文全角符号（`：` `，` `“`）。

下面是一个典型“错误 vs 正确”的直观对比：

```yaml
# 错误示例：混用 Tab、冒号缺空格、特殊字符未加引号、引用名拼写不一致
proxy-groups:
	- name:节点选择
    type: select
    proxies:
      - 香港 #01
      - 自动选择

# 正确示例：统一 2 空格缩进、冒号与短横线后带空格、字符串加引号
proxy-groups:
  - name: "节点选择"
    type: select
    proxies:
      - "香港 #01"
      - "DIRECT"
```

## 三、用命令快速校验配置文件

不要每次改完都靠重启客户端“盲猜”。如果有 Python 或 Mihomo 内核命令行，可以直接在终端提前校验语法。

### 方法一：用 Python 校验基础 YAML 语法

```bash
python3 -c "import yaml, sys; yaml.safe_load(open(sys.argv[1], encoding='utf-8')); print('YAML 语法合法')" config.yaml
```

如果语法有错，它会立刻输出精确的行号（`line`）与列号（`column`）。

### 方法二：用 Mihomo 内核做完整配置语义校验（`-t` 参数）

基础 YAML 语法合法并不代表 Clash 字段一定写对（比如引用了不存在的策略组名）。如果你本机装有 `mihomo` 可执行文件，使用 `-t`（test）参数可以完成最权威的语义校验：

```bash
# macOS / Linux：仅测试配置合法性，不启动代理
mihomo -t -f ./config.yaml
```

```powershell
# Windows PowerShell：假设 mihomo.exe 在当前目录或安装目录
.\mihomo.exe -t -f .\config.yaml
```

看到 `configuration file ... test is successful` 就说明无论是 YAML 缩进还是节点/策略组引用关系，都已经 100% 通过校验。

## 四、Clash / Mihomo 独有的结构错误排查

除了通用 YAML 语法外，下面这四类错误在日常改配置时也非常常见：

### 1. 策略组死循环（Cycle）或引用断裂

如果 `节点选择` 引用了 `自动选择`，而 `自动选择` 又反过来引用了 `节点选择`，内核会直接拒绝启动。同样，如果你手动删掉了一个名叫 `香港节点` 的策略组，却忘了把规则里的 `DOMAIN-SUFFIX,google.com,香港节点` 改掉，也会报 `not found`。

**修复办法**：在编辑器里全局搜索报错提示的那个名字，把失效引用改成实际存在的策略组或 `DIRECT` / `REJECT`。

### 2. 复制成了非 YAML 内容

如果打开文件发现第一行是 `<html>`、`<!DOCTYPE html>` 或者一整行没有换行的 Base64 字符串（如 `dmxlc3M6Ly8...`），那不是你改坏了文件，而是订阅地址返回了错误格式。请对照 [Clash订阅链接导入失败怎么办？](/guide/subscription/10-clash-sub-import-failed/) 重新获取正确的 Clash 订阅，或参考 [Clash订阅转换是什么？](/guide/subscription/18-clash-sub-converter/)。

### 3. 旧版 Clash 字段与新内核不兼容

一些早期教程流传下来的配置里可能包含已弃用的参数、或者反过来——你用停止维护的旧版 Clash 内核去加载包含 `vless`、`hysteria2`、`client-fingerprint`、`sniffer` 等字段的新配置，都会导致解析失败。

**修复办法**：优先升级到基于 Mihomo 内核的现代客户端（如 [Clash Verge Rev](/clients/clash-verge-rev/)、iOS 端的 [Stash](/clients/stash/)），避免继续停留在古早版本。

### 4. 端口被占用（`address already in use`）

虽然这不算语法错误，但同样会导致配置加载失败。通常是因为旧的代理进程没有完全退出，或者其他软件占用了 `7890` 端口。

在 Windows PowerShell 中可以一眼查出是谁占用了 `7890`：

```powershell
Get-NetTCPConnection -LocalPort 7890 -ErrorAction SilentlyContinue |
  Select-Object LocalAddress, LocalPort, State, OwningProcess |
  ForEach-Object { $_; Get-Process -Id $_.OwningProcess | Select-Object ProcessName, Path }
```

在 macOS / Linux 中可以使用 `lsof`：

```bash
lsof -i :7890
```

确认是残留进程后结束它，或者直接把配置文件顶部的 `mixed-port: 7890` 改成 `mixed-port: 7897` 等空闲端口即可。

## 五、推荐的修改习惯：用 Merge/覆写代替直接改订阅文件

**千万不要直接去改远程订阅拉取下来的原文件！** 因为只要下一次订阅自动更新，你辛辛苦苦加的规则和 DNS 修改就会被服务器返回的最新内容彻底覆盖。

更优雅的做法是使用 Clash Verge Rev 自带的 **「覆写 / 扩展配置（Merge / Script）」** 功能，只写你想修改的那几行增量配置，例如只追加几条自定义直连域名。这样即使订阅天天自动更新，你的个性化改动也不会丢。

## 六、相关排查与参考

- [Clash配置文件如何下载、导入和备份？](/guide/subscription/11-clash-config-download-backup/)
- [Clash订阅更新失败怎么办？](/guide/subscription/12-clash-sub-update-failed/)
- [配置常见问题](/faq/configuration/) | [客户端总览](/clients/)

## 常见问题（FAQ）

**Q1：用 Windows 自带的「记事本」改 YAML 文件容易出问题吗？**  
是的，不太推荐。记事本缺乏缩进提示、Tab 可视化和语法高亮，还容易在保存时带入奇怪的编码或不可见字符（如 UTF-8 BOM）。建议使用 VS Code、Notepad++ 等专业文本编辑器，并确认保存编码为 **UTF-8（无 BOM）**。

**Q2：报错提示 `unmarshal error` 指向了机场官方订阅，我自己能修吗？**  
如果是机场刚下发的原始订阅直接报语法错，通常是机场后台模板临时写错或者漏了引号。你可以先临时下载到本地手动修好应急，同时提醒机场客服修复后端模板，避免下次更新又覆盖回去。

**Q3：为什么我的配置在 Clash Verge Rev 上正常，导入到 Stash 却提示某个字段不支持？**  
Mihomo（Clash.Meta）与 Stash 虽然高度兼容，但部分极新的内核实验性参数（例如特定 `tun` 底层驱动参数或非常规字段）在 iOS 沙盒环境下并不生效。在跨端共用配置时，尽量保持核心的 `proxies`、`proxy-groups`、`rule-providers` 和 `rules` 结构标准简洁。

**Q4：修改 YAML 时可以把没用的内容直接用 `#` 注释掉吗？**  
可以。YAML 中 `#` 后面的内容（注意 `#` 必须在行首或前面有空格）会被解析器当作注释忽略。但要注意，如果你把某个策略组的全部子项都注释掉了，只留下空列表，内核会因为策略组为空而报错。
