<template>
  <section class="cdl-band">
    <div class="cdl-ed-head">
      <div>
        <span class="cdl-ed-kicker">08 · LATEST EDITORIAL</span>
        <h2>最新与深度指南</h2>
        <p>一篇主力深度长文搭配多篇不同尺寸专题入口。</p>
      </div>
    </div>

    <div class="af-grid">
      <a href="/ai/network-guide/" class="af-main">
        <span class="cdl-badge cdl-badge--featured">深度专题</span>
        <h3>ChatGPT / Claude / Gemini 与终端 AI 分流配置指南</h3>
        <p>为什么香港节点经常报地区不支持？如何让 Cursor、Windsurf 和 Claude Code 稳定走代理而不影响国内站点直连？本文一次讲清策略组与 TUN 方案。</p>
        <span class="af-go">阅读专题 →</span>
      </a>

      <div class="af-side">
        <a href="/knowledge/selection/plan-and-multiplier/" class="af-sub">
          <span class="cdl-ed-kicker">PRICING</span>
          <strong>套餐价格与流量倍率怎么比较？理性算账指南</strong>
        </a>
        <a href="/knowledge/selection/monthly-vs-yearly/" class="af-sub">
          <span class="cdl-ed-kicker">DECISION</span>
          <strong>月付与年付有什么区别？首次购买怎么选</strong>
        </a>
        <a href="/knowledge/install/mobile-client-guide/" class="af-sub">
          <span class="cdl-ed-kicker">MOBILE</span>
          <strong>Android 与 iOS 手机端 Clash 生态客户端选择指南</strong>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.af-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr);
  gap: 24px;
}

.af-main {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 28px;
  background: var(--cdl-blue-soft);
  border-top: 4px solid var(--cdl-blue);
  text-decoration: none !important;
  color: inherit !important;
}

.af-main h3 {
  margin: 14px 0 10px;
  font-size: clamp(21px, 2.5vw, 27px);
  font-weight: 900;
  line-height: 1.3;
}

.af-main p {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--cdl-muted);
}

.af-go {
  font-weight: 800;
  color: var(--cdl-blue);
  font-size: 14px;
}

.af-side {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.af-sub {
  padding: 16px 18px;
  background: var(--cdl-warm);
  border-left: 4px solid var(--cdl-ink-line);
  text-decoration: none !important;
  color: inherit !important;
  flex: 1;
}

.af-sub:hover {
  border-left-color: var(--cdl-blue);
}

.af-sub strong {
  display: block;
  font-size: 15px;
  font-weight: 800;
  margin-top: 4px;
}

@media (max-width: 820px) {
  .af-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
