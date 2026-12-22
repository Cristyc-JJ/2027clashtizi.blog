---
title: ChatGPT / Claude / Gemini 与终端 AI 分流配置指南
description: 解决使用 Clash 访问 ChatGPT、Claude、Gemini 时常见的地区报错、Cloudflare 验证循环以及 Cursor / Claude Code 终端代理问题。
---

# ChatGPT / Claude / Gemini 与 AI 编程工具分流建议

使用海外 AI 平台时，最常见的问题不是“完全连不上”，而是**地区不支持、频繁风控验证、以及桌面 IDE / 终端 CLI 不走系统代理**。

## 1. 为什么香港节点容易报错？

ChatGPT、Gemini 和部分海外 AI 服务未对香港地区开放访问。如果机场的自动选择策略组把流量切到了香港节点，网页会直接提示地区不可用或反复跳回登录页。

**建议做法**：

1. 在 Clash 客户端的策略组中，为 OpenAI / Anthropic / Google AI 相关域名选择 **美国、日本、新加坡或台湾** 等支持地区节点；
2. 尽量不要开启“高频自动测速切节点”给 Claude 等风控严格的服务使用，保持相对稳定的单一地区出口更稳妥。

## 2. 终端 CLI 与桌面 IDE 不走系统代理怎么办？

Cursor、Windsurf、Claude Code 等工具常通过 Node.js / Python / 独立进程发起网络请求，它们有时不会自动读取浏览器或系统代理开关。

有两种常用办法：

- **方法 A（推荐）**：在 Clash Verge Rev 中安装并开启服务模式后启用 **TUN 模式**，由虚拟网卡接管绝大多数 TCP/UDP 流量；
- **方法 B**：在当前终端窗口显式设置代理环境变量（端口按你的客户端实际 `mixed-port` 修改，常见为 `7897` 或 `7890`）：

```powershell
# Windows PowerShell
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
```

```bash
# macOS / Linux / Git Bash
export HTTP_PROXY="http://127.0.0.1:7897"
export HTTPS_PROXY="http://127.0.0.1:7897"
```

## 3. 国产 AI 保持直连规则

DeepSeek、Kimi、通义千问（国内版）、可灵（国内版）等服务无需代理。在 Clash **规则模式** 下确认这些域名走 `DIRECT`，既能加快响应，也能避免无意义消耗机场流量。

## 相关页面

- [返回 AI 工具与流媒体中心](/ai/)
- [TUN 虚拟网卡与终端代理指南](/knowledge/rules/tun-mode-guide/)
- [节点无法连接与超时排查](/knowledge/troubleshooting/connection-failed/)
