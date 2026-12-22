<script setup lang="ts">
import { AI_TOOLS, STREAMING_PLATFORMS } from '../../../../src/data/ai-tools'

const topRow = AI_TOOLS.slice(0, 18)
const extraCount = AI_TOOLS.length - topRow.length
</script>

<template>
  <section class="cdl-band">
    <div class="cdl-ed-head">
      <div>
        <span class="cdl-ed-kicker">05 · AI &amp; STREAMING LAB</span>
        <h2>AI 工具与流媒体实验室</h2>
        <p>本地归档全部 {{ AI_TOOLS.length }} 款主流 AI 产品真实图标，直连官方入口并附 Clash 分流要点。</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a href="/ai/network-guide/" class="cdl-btn cdl-btn--secondary cdl-btn--sm">AI 分流指南</a>
        <a href="/ai/" class="cdl-btn cdl-btn--primary cdl-btn--sm">浏览全部 {{ AI_TOOLS.length }} 款工具 →</a>
      </div>
    </div>

    <div class="tl-wall">
      <a
        v-for="tool in topRow"
        :key="tool.name"
        :href="tool.officialUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="tl-tile"
      >
        <img v-if="tool.logo" :src="tool.logo" :alt="`${tool.name} Logo`" />
        <strong>{{ tool.name }}</strong>
        <span>{{ tool.regionHint }}</span>
      </a>
    </div>

    <div class="tl-foot">
      <div class="tl-stream">
        <span class="tl-stream__label">流媒体与社交：</span>
        <a v-for="s in STREAMING_PLATFORMS" :key="s.name" :href="s.url" target="_blank" rel="noopener noreferrer" class="tl-stream__item">
          <img :src="s.logo" :alt="s.name" />
          {{ s.name }}
        </a>
      </div>
      <a href="/ai/" class="tl-more">还有 {{ extraCount }} 款 AI 编程/图像/音频工具 →</a>
    </div>
  </section>
</template>

<style scoped>
.tl-wall {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  border-top: 1.5px solid var(--cdl-ink-line);
  border-left: 1.5px solid var(--cdl-line);
}

.tl-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
  padding: 18px 10px;
  border-right: 1.5px solid var(--cdl-line);
  border-bottom: 1.5px solid var(--cdl-line);
  background: var(--cdl-card);
  text-decoration: none !important;
  color: inherit !important;
  transition: background 0.14s ease;
}

.tl-tile:hover {
  background: var(--cdl-yellow-soft);
}

.tl-tile img {
  width: 30px;
  height: 30px;
  object-fit: contain;
  background: #ffffff;
  border-radius: 6px;
  padding: 2px;
}

.tl-tile strong {
  font-size: 13px;
  font-weight: 800;
  line-height: 1.25;
}

.tl-tile span {
  font-size: 10px;
  color: var(--cdl-muted);
}

.tl-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
}

.tl-stream {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
  font-size: 13px;
}

.tl-stream__label {
  font-weight: 800;
  color: var(--cdl-muted);
}

.tl-stream__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  text-decoration: none;
  color: var(--cdl-ink);
}

.tl-stream__item img {
  width: 18px;
  height: 18px;
}

.tl-more {
  font-size: 13px;
  font-weight: 800;
  color: var(--cdl-blue);
  text-decoration: none;
}

@media (max-width: 1024px) {
  .tl-wall {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .tl-wall {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 400px) {
  .tl-wall {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
