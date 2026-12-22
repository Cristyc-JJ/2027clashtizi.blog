<template>
  <section class="cdl-band">
    <div class="cdl-ed-head">
      <div>
        <span class="cdl-ed-kicker">02 · USE CASE SCENARIOS</span>
        <h2>四种高频 Clash 使用场景</h2>
        <p>不是枯燥的名词卡片，而是直接按你当前遇到的步骤进入对应手绘图解教程。</p>
      </div>
    </div>

    <div class="tf-grid">
      <!-- 场景 1 -->
      <a href="/knowledge/basics/what-is-clash/" class="tf-scene">
        <div class="tf-scene__art">
          <svg viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="24" width="76" height="58" rx="6" fill="var(--cdl-card)" stroke="var(--cdl-ink-line)" stroke-width="2" />
            <circle cx="58" cy="53" r="14" fill="var(--cdl-blue-soft)" stroke="var(--cdl-blue)" stroke-width="2" />
            <path d="M52 53 L56 57 L65 48" stroke="var(--cdl-blue)" stroke-width="2.4" stroke-linecap="round" />
            <path d="M104 52 H136" stroke="var(--cdl-ink-line)" stroke-width="2" stroke-dasharray="4 3" />
            <circle cx="164" cy="52" r="24" fill="var(--cdl-yellow-soft)" stroke="#16181d" stroke-width="2" />
            <text x="164" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#16181d">机场</text>
          </svg>
        </div>
        <div class="tf-scene__body">
          <span class="cdl-ed-kicker">SCENE 01</span>
          <h3>第一次使用 Clash</h3>
          <p>分清 Clash 内核、客户端软件与机场订阅的关系，先装对活跃维护版本。</p>
          <span class="tf-go">进入新手指南 →</span>
        </div>
      </a>

      <!-- 场景 2 -->
      <a href="/knowledge/subscription/import-and-update/" class="tf-scene tf-scene--alt">
        <div class="tf-scene__art">
          <svg viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="22" y="18" width="84" height="66" rx="5" fill="var(--cdl-yellow-soft)" stroke="#16181d" stroke-width="2" transform="rotate(-3 22 18)" />
            <text x="36" y="45" font-size="10" font-family="monospace" fill="#16181d">https://...</text>
            <text x="36" y="64" font-size="10" font-family="monospace" fill="#1f56a6" font-weight="700">config.yaml</text>
            <path d="M112 52 C128 52, 134 52, 146 52" stroke="var(--cdl-blue)" stroke-width="2.5" stroke-linecap="round" />
            <path d="M140 46 L149 52 L140 58" stroke="var(--cdl-blue)" stroke-width="2.5" stroke-linecap="round" />
            <rect x="154" y="28" width="44" height="48" rx="6" fill="var(--cdl-card)" stroke="var(--cdl-ink-line)" stroke-width="2" />
            <rect x="162" y="40" width="28" height="8" rx="2" fill="var(--cdl-blue)" />
            <rect x="162" y="54" width="22" height="6" rx="2" fill="var(--cdl-line)" />
          </svg>
        </div>
        <div class="tf-scene__body">
          <span class="cdl-ed-kicker">SCENE 02</span>
          <h3>导入机场订阅</h3>
          <p>复制 Clash/Mihomo 链接粘贴到 Profiles，设置自动更新与安全备份。</p>
          <span class="tf-go">查看导入步骤 →</span>
        </div>
      </a>

      <!-- 场景 3 -->
      <a href="/knowledge/rules/modes-and-dns/" class="tf-scene">
        <div class="tf-scene__art">
          <svg viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="48" cy="60" r="14" fill="var(--cdl-card)" stroke="var(--cdl-ink-line)" stroke-width="2" />
            <path d="M62 60 C92 60, 96 34, 132 34" stroke="var(--cdl-green)" stroke-width="2.2" />
            <path d="M62 60 C92 60, 96 86, 132 86" stroke="var(--cdl-blue)" stroke-width="2.2" />
            <rect x="134" y="20" width="66" height="28" rx="14" fill="var(--cdl-green-soft)" stroke="var(--cdl-green)" stroke-width="1.6" />
            <text x="167" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="var(--cdl-green)">DIRECT</text>
            <rect x="134" y="72" width="66" height="28" rx="14" fill="var(--cdl-blue-soft)" stroke="var(--cdl-blue)" stroke-width="1.6" />
            <text x="167" y="90" text-anchor="middle" font-size="10" font-weight="800" fill="var(--cdl-blue)">PROXY</text>
          </svg>
        </div>
        <div class="tf-scene__body">
          <span class="cdl-ed-kicker">SCENE 03</span>
          <h3>节点切换与规则分流</h3>
          <p>国内直连省流量，海外 AI 工具固定美/日/新/台节点避免地区报错。</p>
          <span class="tf-go">学习规则分流 →</span>
        </div>
      </a>

      <!-- 场景 4 -->
      <a href="/knowledge/troubleshooting/connection-failed/" class="tf-scene tf-scene--alt">
        <div class="tf-scene__art">
          <svg viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M110 22 L152 88 H68 Z" fill="var(--cdl-amber-soft)" stroke="var(--cdl-amber)" stroke-width="2.2" stroke-linejoin="round" />
            <line x1="110" y1="45" x2="110" y2="66" stroke="var(--cdl-amber)" stroke-width="3.2" stroke-linecap="round" />
            <circle cx="110" cy="77" r="2.5" fill="var(--cdl-amber)" />
            <path d="M40 52 H60 M160 52 H180" stroke="var(--cdl-ink-line)" stroke-width="1.6" stroke-dasharray="4 3" />
          </svg>
        </div>
        <div class="tf-scene__body">
          <span class="cdl-ed-kicker">SCENE 04</span>
          <h3>网络连接异常排查</h3>
          <p>按系统时间、代理开关、端口占用、TUN 服务与 DNS 顺序逐项定位。</p>
          <span class="tf-go">开始故障排查 →</span>
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped>
.tf-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0;
  border-top: 2px solid var(--cdl-ink-line);
  border-left: 2px solid var(--cdl-ink-line);
}

.tf-scene {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 18px;
  align-items: center;
  padding: 24px 22px;
  background: var(--cdl-card);
  border-right: 2px solid var(--cdl-ink-line);
  border-bottom: 2px solid var(--cdl-ink-line);
  text-decoration: none !important;
  color: inherit !important;
  transition: background 0.15s ease;
}

.tf-scene--alt {
  background: var(--cdl-warm);
}

.tf-scene:hover {
  background: var(--cdl-yellow-soft);
}

.tf-scene__art svg {
  width: 100%;
  height: auto;
  display: block;
}

.tf-scene__body h3 {
  margin: 2px 0 6px;
  font-size: 20px;
  font-weight: 900;
}

.tf-scene__body p {
  margin: 0 0 10px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--cdl-muted);
}

.tf-go {
  font-size: 13px;
  font-weight: 800;
  color: var(--cdl-blue);
}

@media (max-width: 960px) {
  .tf-scene {
    grid-template-columns: minmax(0, 1fr);
  }

  .tf-scene__art {
    max-width: 220px;
  }
}

@media (max-width: 680px) {
  .tf-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
