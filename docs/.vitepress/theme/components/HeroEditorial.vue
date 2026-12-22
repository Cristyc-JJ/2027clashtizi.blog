<script setup lang="ts">
import { LOGO_PATH, LAST_VERIFIED_DATE } from '../../../../src/data/site'
</script>

<template>
  <section class="hero-ed">
    <div class="hero-ed__copy">
      <div class="hero-ed__eyebrow">
        <img :src="LOGO_PATH" alt="Clash 官方项目图标（第三方指南识别）" />
        <span class="cdl-tape">Issue 2027 · Clash 手绘网络实验室</span>
      </div>

      <h1 class="hero-ed__title">
        <span>2027 Clash<span class="cdl-mark">梯子推荐</span></span>
        <span>与机场选择指南</span>
      </h1>

      <p class="hero-ed__lead">
        围绕 Clash 客户端使用、12 家梯子机场资料整理、订阅导入配置与常见故障排障，用工程笔记的方式帮你少踩坑、看清套餐口径与真实兼容状态。
      </p>

      <div class="hero-ed__actions">
        <a href="/clash-airport-ranking/" class="cdl-btn cdl-btn--primary">2027 Clash 机场推荐 →</a>
        <a href="/knowledge/" class="cdl-btn cdl-btn--secondary">Clash 使用教程</a>
      </div>

      <dl class="hero-ed__stats">
        <div>
          <dt>收录机场</dt>
          <dd>12 家</dd>
        </div>
        <div>
          <dt>AI 工具库</dt>
          <dd>36 款</dd>
        </div>
        <div>
          <dt>FAQ 问答</dt>
          <dd>102 条</dd>
        </div>
        <div>
          <dt>最近核验</dt>
          <dd>{{ LAST_VERIFIED_DATE }}</dd>
        </div>
      </dl>
    </div>

    <!-- 右侧：突破卡片边界的原创手绘技术蓝图 -->
    <div class="hero-ed__art" aria-label="原创手绘 Clash 网络连接与订阅蓝图">
      <svg viewBox="0 0 600 420" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="hero-bp-title">
        <title id="hero-bp-title">Clash 客户端、YAML 订阅与全球节点分流手绘技术插画</title>

        <!-- 手绘参考底线（无封闭大边框，自由呼吸） -->
        <path d="M24 378 Q200 392 380 374 T580 382" stroke="var(--cdl-ink-line)" stroke-width="1.5" stroke-dasharray="6 5" opacity="0.45" />
        <circle cx="430" cy="212" r="148" fill="var(--cdl-blue-soft)" opacity="0.55" />
        <circle cx="430" cy="212" r="118" stroke="var(--cdl-blue)" stroke-width="1.4" stroke-dasharray="8 6" opacity="0.5" />

        <!-- 手绘笔记本标签 -->
        <g transform="translate(26, 22) rotate(-2)">
          <rect x="0" y="0" width="144" height="28" fill="var(--cdl-yellow)" stroke="#16181d" stroke-width="1.8" />
          <text x="12" y="18" font-size="11" font-weight="900" fill="#16181d">FIG 01 · 流量分流蓝图</text>
        </g>

        <!-- 电脑客户端（开放手绘线稿） -->
        <g transform="translate(36, 152)">
          <rect x="0" y="0" width="152" height="104" rx="10" fill="var(--cdl-card)" stroke="var(--cdl-ink-line)" stroke-width="2.6" />
          <rect x="11" y="12" width="130" height="72" rx="4" fill="var(--cdl-paper)" stroke="var(--cdl-ink-line)" stroke-width="1.4" />
          <circle cx="28" cy="30" r="5" fill="var(--cdl-blue)" />
          <line x1="40" y1="30" x2="122" y2="30" stroke="var(--cdl-blue)" stroke-width="5" stroke-linecap="round" opacity="0.3" />
          <circle cx="28" cy="49" r="5" fill="#16a34a" />
          <line x1="40" y1="49" x2="108" y2="49" stroke="#16a34a" stroke-width="5" stroke-linecap="round" opacity="0.35" />
          <circle cx="28" cy="68" r="5" fill="#f59e0b" />
          <line x1="40" y1="68" x2="94" y2="68" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" opacity="0.38" />
          <path d="M-16 104 H168 L152 122 H0 Z" fill="var(--cdl-warm)" stroke="var(--cdl-ink-line)" stroke-width="2.6" stroke-linejoin="round" />
          <text x="76" y="144" text-anchor="middle" font-size="13" font-weight="800" fill="var(--cdl-ink)">Clash Verge Rev</text>
          <text x="76" y="162" text-anchor="middle" font-size="11" fill="var(--cdl-muted)">内置 Mihomo 内核</text>
        </g>

        <!-- 手绘弯曲箭头 1 -->
        <path d="M196 178 C222 142, 238 118, 266 110" stroke="var(--cdl-blue)" stroke-width="2.6" stroke-linecap="round" />
        <path d="M256 103 L270 109 L261 121" stroke="var(--cdl-blue)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        <text x="206" y="122" font-size="11" font-weight="800" fill="var(--cdl-blue)">粘贴订阅</text>

        <!-- YAML 订阅便签纸 -->
        <g transform="translate(278, 42) rotate(2)">
          <rect x="0" y="0" width="170" height="104" rx="4" fill="var(--cdl-yellow-soft)" stroke="#16181d" stroke-width="2" />
          <rect x="44" y="-9" width="76" height="18" fill="var(--cdl-yellow)" stroke="#16181d" stroke-width="1.4" />
          <text x="82" y="4" text-anchor="middle" font-size="10" font-weight="900" fill="#16181d">sub.yaml</text>
          <text x="14" y="34" font-size="11" font-family="monospace" fill="#16181d">mixed-port: 7897</text>
          <text x="14" y="54" font-size="11" font-family="monospace" fill="#16181d">mode: rule</text>
          <text x="14" y="74" font-size="11" font-family="monospace" fill="#1f56a6" font-weight="700">proxies: IPLC × 1</text>
          <text x="14" y="92" font-size="10" fill="#566070">自动更新: 24h</text>
        </g>

        <!-- 全球节点连线网络 -->
        <g transform="translate(362, 174)">
          <path d="M68 20 L150 48 L126 128 L34 114 Z" stroke="var(--cdl-ink-line)" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.65" />
          <path d="M68 20 L126 128" stroke="var(--cdl-blue)" stroke-width="1.8" opacity="0.55" />
          <circle cx="68" cy="20" r="14" fill="var(--cdl-card)" stroke="var(--cdl-ink-line)" stroke-width="2.2" />
          <text x="68" y="24" text-anchor="middle" font-size="10" font-weight="800" fill="var(--cdl-ink)">JP</text>
          <circle cx="150" cy="48" r="14" fill="var(--cdl-card)" stroke="var(--cdl-ink-line)" stroke-width="2.2" />
          <text x="150" y="52" text-anchor="middle" font-size="10" font-weight="800" fill="var(--cdl-ink)">US</text>
          <circle cx="126" cy="128" r="14" fill="var(--cdl-yellow)" stroke="#16181d" stroke-width="2.2" />
          <text x="126" y="132" text-anchor="middle" font-size="10" font-weight="800" fill="#16181d">SG</text>
          <circle cx="34" cy="114" r="14" fill="var(--cdl-card)" stroke="var(--cdl-ink-line)" stroke-width="2.2" />
          <text x="34" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="var(--cdl-ink)">TW</text>
        </g>

        <!-- 规则分流小注脚 -->
        <g transform="translate(216, 260) rotate(-1.5)">
          <rect x="0" y="0" width="144" height="58" rx="4" fill="var(--cdl-card)" stroke="var(--cdl-ink-line)" stroke-width="2" />
          <text x="12" y="22" font-size="11" font-weight="800" fill="var(--cdl-green)">✓ 国内站点 → 直连</text>
          <text x="12" y="42" font-size="11" font-weight="800" fill="var(--cdl-blue)">↗ AI/海外 → 专线</text>
        </g>

        <!-- 手绘批注箭头 2 -->
        <path d="M192 248 L212 276" stroke="var(--cdl-ink-line)" stroke-width="2" stroke-linecap="round" />
        <path d="M364 282 C378 282, 384 280, 392 280" stroke="var(--cdl-ink-line)" stroke-width="2" stroke-linecap="round" />
        <text x="456" y="346" text-anchor="middle" font-size="11" font-weight="700" fill="var(--cdl-muted)">* AI 建议避开香港出口</text>
      </svg>
    </div>
  </section>
</template>

<style scoped>
.hero-ed {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 1.02fr);
  gap: 28px;
  align-items: center;
  padding: 36px 0 28px;
  border-bottom: 2px dashed var(--cdl-line);
}

.hero-ed__eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.hero-ed__eyebrow img {
  width: 48px;
  height: 48px;
  object-fit: contain;
  background: #ffffff;
  border: 2px solid var(--cdl-ink-line);
  border-radius: 12px;
  padding: 4px;
  box-shadow: 3px 3px 0 var(--cdl-ink-line);
}

.hero-ed__title {
  margin: 0;
  font-size: clamp(32px, 4.8vw, 54px);
  line-height: 1.16;
  font-weight: 900;
  letter-spacing: -0.03em;
  color: var(--cdl-ink);
}

.hero-ed__title span {
  display: block;
}

.hero-ed__title .cdl-mark {
  display: inline;
}

.hero-ed__lead {
  margin: 20px 0 26px;
  font-size: 16px;
  line-height: 1.8;
  color: var(--cdl-muted);
  max-width: 540px;
}

.hero-ed__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-ed__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin: 28px 0 0;
  padding-top: 18px;
  border-top: 1px solid var(--cdl-line);
}

.hero-ed__stats dt {
  font-size: 11px;
  color: var(--cdl-muted);
  font-family: var(--vp-font-family-mono);
}

.hero-ed__stats dd {
  margin: 2px 0 0;
  font-size: 18px;
  font-weight: 900;
  color: var(--cdl-ink);
}

.hero-ed__art svg {
  width: 100%;
  height: auto;
  display: block;
}

@media (max-width: 1024px) {
  .hero-ed {
    grid-template-columns: minmax(0, 1fr);
    padding-top: 20px;
  }

  .hero-ed__art {
    max-width: 560px;
    margin: 0 auto;
    width: 100%;
  }
}

@media (max-width: 480px) {
  .hero-ed__actions .cdl-btn {
    width: 100%;
  }

  .hero-ed__stats {
    gap: 16px;
  }
}
</style>
