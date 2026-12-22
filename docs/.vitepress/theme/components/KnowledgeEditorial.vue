<template>
  <section class="cdl-band">
    <div class="cdl-ed-head">
      <div>
        <span class="cdl-ed-kicker">03 · KNOWLEDGE MAGAZINE</span>
        <h2>Clash 知识中心目录</h2>
        <p>左侧精选核心专题，右侧纵向文章目录，下方按学习主题不对称分区。</p>
      </div>
      <a href="/guide/" class="cdl-btn cdl-btn--secondary cdl-btn--sm">浏览全部 50 篇专题 →</a>
    </div>

    <div class="ke-top">
      <!-- 左侧大型精选专题 -->
      <a href="/knowledge/selection/how-to-choose-clash-airport/" class="ke-feature">
        <span class="cdl-tape">精选专题 · 必读</span>
        <h3>Clash 机场怎么选择？<br />2027 新手避坑核查清单</h3>
        <p>从原生订阅兼容、低门槛月付试水、流量倍率计算、计费口径区分到识别虚假测速宣传，一次理清 6 个核心指标。</p>
        <div class="ke-feature__meta">
          <span>含决策表 + 边缘节点口径拆解</span>
          <strong>阅读全文 →</strong>
        </div>
      </a>

      <!-- 右侧纵向文章目录 -->
      <ul class="ke-toc">
        <li><a href="/knowledge/basics/what-is-clash/"><span>01</span><strong>Clash 是什么与 Mihomo 内核演进</strong><em>基础</em></a></li>
        <li><a href="/knowledge/basics/clash-vs-verge-rev/"><span>02</span><strong>Clash 与 Clash Verge Rev 到底有什么区别</strong><em>对比</em></a></li>
        <li><a href="/knowledge/install/windows-clash-verge-rev/"><span>03</span><strong>Windows 安装 Clash Verge Rev 完整步骤</strong><em>安装</em></a></li>
        <li><a href="/knowledge/install/macos-clash-setup/"><span>04</span><strong>macOS 安装与 Apple Silicon 权限处理</strong><em>安装</em></a></li>
        <li><a href="/knowledge/subscription/import-and-update/"><span>05</span><strong>Clash 订阅怎么导入、更新与更换</strong><em>订阅</em></a></li>
        <li><a href="/knowledge/rules/tun-mode-guide/"><span>06</span><strong>TUN 虚拟网卡与终端代理配置指南</strong><em>规则</em></a></li>
      </ul>
    </div>

    <!-- 下方不对称分类条 -->
    <div class="ke-cats">
      <a href="/knowledge/basics/subscription-and-yaml/" class="ke-cat ke-cat--wide">
        <span class="cdl-ed-kicker">A · BASICS</span>
        <strong>基础知识与 YAML</strong>
        <p>搞懂订阅链接、混合端口 7897 与规则结构。</p>
      </a>
      <a href="/knowledge/subscription/backup-and-convert/" class="ke-cat">
        <span class="cdl-ed-kicker">C · SUBS</span>
        <strong>多订阅与安全转换</strong>
      </a>
      <a href="/knowledge/selection/plan-and-multiplier/" class="ke-cat">
        <span class="cdl-ed-kicker">F · PRICING</span>
        <strong>套餐价格与倍率</strong>
      </a>
      <a href="/knowledge/selection/monthly-vs-yearly/" class="ke-cat">
        <span class="cdl-ed-kicker">F · GUIDE</span>
        <strong>月付与年付区别</strong>
      </a>
    </div>
  </section>
</template>

<style scoped>
.ke-top {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.15fr);
  gap: 28px;
  align-items: stretch;
}

.ke-feature {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 30px 28px;
  background: var(--cdl-ink);
  color: var(--cdl-paper) !important;
  text-decoration: none !important;
  border-radius: 6px;
}

.dark .ke-feature {
  background: #222938;
  border: 1.5px solid var(--cdl-ink-line);
}

.ke-feature .cdl-tape {
  align-self: flex-start;
  margin-bottom: 18px;
}

.ke-feature h3 {
  margin: 0 0 14px;
  font-size: clamp(22px, 2.8vw, 30px);
  line-height: 1.28;
  font-weight: 900;
  color: #ffffff;
}

.ke-feature p {
  margin: 0 0 24px;
  font-size: 14px;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.78);
}

.ke-feature__meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px dashed rgba(255, 255, 255, 0.25);
  font-size: 13px;
  color: var(--cdl-yellow);
}

.ke-toc {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--cdl-ink-line);
}

.ke-toc li a {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 15px 6px;
  border-bottom: 1px solid var(--cdl-line);
  text-decoration: none;
  color: var(--cdl-ink);
}

.ke-toc li a:hover strong {
  color: var(--cdl-blue);
}

.ke-toc span {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 800;
  color: var(--cdl-muted);
}

.ke-toc strong {
  font-size: 15px;
  font-weight: 700;
}

.ke-toc em {
  font-style: normal;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  background: var(--cdl-warm);
  border-radius: 999px;
  color: var(--cdl-muted);
  white-space: nowrap;
}

.ke-cats {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  gap: 14px;
  margin-top: 22px;
}

.ke-cat {
  display: block;
  padding: 16px 18px;
  border-top: 3px solid var(--cdl-blue);
  background: var(--cdl-warm);
  text-decoration: none !important;
  color: inherit !important;
}

.ke-cat--wide {
  border-top-color: var(--cdl-ink);
  background: var(--cdl-yellow-soft);
}

.ke-cat strong {
  display: block;
  font-size: 15px;
  font-weight: 800;
  margin-top: 2px;
}

.ke-cat p {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--cdl-muted);
}

@media (max-width: 960px) {
  .ke-top {
    grid-template-columns: minmax(0, 1fr);
  }

  .ke-cats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .ke-cats {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
