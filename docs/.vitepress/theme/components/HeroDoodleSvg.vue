<template>
  <div class="cdl-doodle-frame" aria-label="手绘 Clash 网络连接与机场订阅示意图">
    <svg viewBox="0 0 560 400" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="hero-doodle-title">
      <title id="hero-doodle-title">Clash 客户端、订阅配置与全球节点连接手绘示意图</title>

      <!-- 背景便签与涂鸦底色 -->
      <rect x="18" y="18" width="524" height="364" rx="18" fill="var(--cdl-card)" stroke="var(--cdl-ink-line)" stroke-width="2.5" />
      <rect x="36" y="34" width="136" height="24" rx="4" fill="var(--cdl-yellow)" stroke="#181A1F" stroke-width="1.5" transform="rotate(-1.5 36 34)" />
      <text x="48" y="50" font-size="11" font-weight="800" fill="#181A1F" transform="rotate(-1.5 48 50)">CLASH DOODLE LAB</text>

      <!-- 装饰点线网格 -->
      <path d="M40 90 H520 M40 165 H520 M40 240 H520 M40 315 H520" stroke="var(--cdl-line)" stroke-width="1" stroke-dasharray="4 6" />

      <!-- 1. 左侧：电脑客户端 -->
      <g transform="translate(46, 132)">
        <rect x="0" y="0" width="132" height="90" rx="10" fill="var(--cdl-warm)" stroke="var(--cdl-ink-line)" stroke-width="2.4" />
        <rect x="10" y="10" width="112" height="62" rx="5" fill="var(--cdl-blue-soft)" stroke="var(--cdl-ink-line)" stroke-width="1.6" />
        <!-- 屏幕内小节点 -->
        <circle cx="30" cy="30" r="5" fill="var(--cdl-blue)" />
        <rect x="42" y="26" width="66" height="8" rx="3" fill="var(--cdl-blue)" opacity="0.28" />
        <circle cx="30" cy="48" r="5" fill="#16A34A" />
        <rect x="42" y="44" width="52" height="8" rx="3" fill="#16A34A" opacity="0.3" />
        <!-- 笔记本底座 -->
        <path d="M-12 90 H144 L132 106 H0 Z" fill="var(--cdl-warm)" stroke="var(--cdl-ink-line)" stroke-width="2.4" stroke-linejoin="round" />
        <rect x="50" y="94" width="32" height="5" rx="2" fill="var(--cdl-line)" />
        <text x="66" y="128" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cdl-ink)">Clash 客户端</text>
        <text x="66" y="144" text-anchor="middle" font-size="10" fill="var(--cdl-muted)">Verge Rev / Mihomo</text>
      </g>

      <!-- 手绘箭头：客户端 -> 订阅卡 -->
      <path d="M188 158 C210 132, 224 128, 240 128" stroke="var(--cdl-blue)" stroke-width="2.4" stroke-dasharray="6 4" stroke-linecap="round" />
      <path d="M233 122 L244 128 L234 136" stroke="var(--cdl-blue)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      <text x="210" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="var(--cdl-blue)">1. 导入订阅</text>

      <!-- 2. 中间上方：机场订阅 YAML 卡片 -->
      <g transform="translate(248, 72)">
        <rect x="0" y="0" width="152" height="88" rx="10" fill="var(--cdl-yellow-soft)" stroke="var(--cdl-ink-line)" stroke-width="2.2" transform="rotate(1.2 0 0)" />
        <rect x="14" y="14" width="66" height="14" rx="3" fill="var(--cdl-yellow)" stroke="#181A1F" stroke-width="1.2" />
        <text x="47" y="25" text-anchor="middle" font-size="9" font-weight="800" fill="#181A1F">config.yaml</text>
        <text x="14" y="45" font-size="10" font-family="monospace" fill="var(--cdl-ink)">mode: rule</text>
        <text x="14" y="60" font-size="10" font-family="monospace" fill="var(--cdl-ink)">mixed-port: 7897</text>
        <text x="14" y="75" font-size="10" font-family="monospace" fill="var(--cdl-blue)">proxies: [IPLC...]</text>
      </g>

      <!-- 手绘箭头：订阅 -> 全球节点 -->
      <path d="M406 120 C428 128, 434 142, 436 164" stroke="var(--cdl-ink-line)" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round" />
      <path d="M430 157 L436 168 L443 157" stroke="var(--cdl-ink-line)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <text x="454" y="138" font-size="10" font-weight="700" fill="var(--cdl-muted)">2. 分流</text>

      <!-- 3. 右侧：全球网络节点示意图 -->
      <g transform="translate(382, 178)">
        <circle cx="72" cy="64" r="56" fill="var(--cdl-blue-soft)" stroke="var(--cdl-blue)" stroke-width="2.2" stroke-dasharray="7 5" />
        <ellipse cx="72" cy="64" rx="28" ry="56" stroke="var(--cdl-blue)" stroke-width="1.6" opacity="0.6" />
        <path d="M18 64 H126 M26 40 H118 M26 88 H118" stroke="var(--cdl-blue)" stroke-width="1.4" opacity="0.5" />
        <!-- 节点圆点 -->
        <circle cx="52" cy="40" r="6" fill="var(--cdl-yellow)" stroke="#181A1F" stroke-width="1.8" />
        <circle cx="96" cy="54" r="6" fill="#16A34A" stroke="#181A1F" stroke-width="1.8" />
        <circle cx="78" cy="88" r="6" fill="var(--cdl-blue)" stroke="#181A1F" stroke-width="1.8" />
        <path d="M52 40 L96 54 L78 88 Z" stroke="var(--cdl-ink-line)" stroke-width="1.5" opacity="0.7" />
        <text x="72" y="138" text-anchor="middle" font-size="12" font-weight="800" fill="var(--cdl-ink)">全球节点出口</text>
        <text x="72" y="154" text-anchor="middle" font-size="10" fill="var(--cdl-muted)">港 / 台 / 日 / 新 / 美</text>
      </g>

      <!-- 4. 中间下方：规则分流标签便签 -->
      <g transform="translate(216, 212)">
        <rect x="0" y="0" width="136" height="68" rx="9" fill="var(--cdl-card)" stroke="var(--cdl-ink-line)" stroke-width="2" />
        <text x="12" y="21" font-size="10" font-weight="800" fill="var(--cdl-ink)">● 规则分流示意图</text>
        <rect x="12" y="30" width="112" height="14" rx="4" fill="var(--cdl-green-soft)" />
        <text x="18" y="41" font-size="9" font-weight="700" fill="var(--cdl-green)">国内站点 → DIRECT</text>
        <rect x="12" y="48" width="112" height="14" rx="4" fill="var(--cdl-blue-soft)" />
        <text x="18" y="59" font-size="9" font-weight="700" fill="var(--cdl-blue)">AI / 海外 → PROXY</text>
      </g>

      <!-- 连接箭头：客户端 -> 规则分流 -> 全球节点 -->
      <path d="M180 232 L212 242" stroke="var(--cdl-ink-line)" stroke-width="2" stroke-linecap="round" />
      <path d="M354 246 L380 242" stroke="var(--cdl-ink-line)" stroke-width="2" stroke-linecap="round" />

      <!-- 5. 底部手绘注释条 -->
      <g transform="translate(46, 322)">
        <rect x="0" y="0" width="468" height="36" rx="8" fill="var(--cdl-warm)" stroke="var(--cdl-ink-line)" stroke-width="1.6" stroke-dasharray="5 3" />
        <text x="14" y="22" font-size="11" font-weight="700" fill="var(--cdl-ink)">✓ 独立第三方教程 · 不编造测速 · 12 家机场统一数据库核验</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.cdl-doodle-frame {
  width: 100%;
  max-width: 560px;
  margin-left: auto;
  filter: drop-shadow(5px 5px 0 rgba(24, 26, 31, 0.14));
}

.cdl-doodle-frame svg {
  width: 100%;
  height: auto;
  display: block;
}

@media (max-width: 1024px) {
  .cdl-doodle-frame {
    margin: 0 auto;
  }
}
</style>
