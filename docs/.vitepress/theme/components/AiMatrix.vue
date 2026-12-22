<script setup lang="ts">
import { ref, computed } from 'vue'
import { AI_TOOLS, AI_CATEGORIES, STREAMING_PLATFORMS, type AiCategory } from '../../../../src/data/ai-tools'

const activeCat = ref<AiCategory>('all')
const keyword = ref('')

const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return AI_TOOLS.filter((item) => {
    const matchCat = activeCat.value === 'all' || item.category === activeCat.value
    const matchQ =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.networkTip.toLowerCase().includes(q)
    return matchCat && matchQ
  })
})
</script>

<template>
  <div style="margin:18px 0;">
    <input
      v-model="keyword"
      type="search"
      placeholder="搜索 AI 工具，例如 ChatGPT、Claude、Cursor、DeepSeek..."
      style="width:100%;max-width:460px;padding:10px 14px;border:2px solid var(--cdl-ink-line);border-radius:8px;background:var(--cdl-card);color:var(--cdl-ink);margin-bottom:14px;font-size:14px;"
    />

    <div class="cdl-filters" role="tablist" aria-label="AI 工具分类筛选">
      <button
        v-for="cat in AI_CATEGORIES"
        :key="cat.key"
        type="button"
        class="cdl-filter-btn"
        :class="{ 'is-active': activeCat === cat.key }"
        @click="activeCat = cat.key"
      >
        {{ cat.label }}
      </button>
    </div>

    <div class="cdl-ai-grid">
      <article v-for="tool in filtered" :key="tool.name" class="cdl-ai-card">
        <div class="cdl-ai-head">
          <img v-if="tool.logo" :src="tool.logo" :alt="`${tool.name} 官方图标`" />
          <div>
            <strong style="font-size:15px;">{{ tool.name }}</strong>
            <span style="display:block;font-size:11px;color:var(--cdl-muted);">{{ tool.categoryLabel }} · {{ tool.regionHint }}</span>
          </div>
        </div>
        <p style="margin:0;font-size:13px;line-height:1.6;">{{ tool.description }}</p>
        <p style="margin:0;font-size:12px;color:var(--cdl-muted);"><strong>入口：</strong>{{ tool.accessEnv }}</p>
        <p style="margin:0;font-size:12px;color:var(--cdl-blue);"><strong>网络提示：</strong>{{ tool.networkTip }}</p>
        <a :href="tool.officialUrl" target="_blank" rel="noopener noreferrer" class="cdl-btn cdl-btn--secondary cdl-btn--sm" style="margin-top:auto;">
          官方访问入口 ↗
        </a>
      </article>
    </div>

    <h2 style="margin-top:38px;">流媒体与社交平台分流提示</h2>
    <div class="cdl-airport-list" style="margin-top:12px;">
      <a v-for="s in STREAMING_PLATFORMS" :key="s.name" :href="s.url" target="_blank" rel="noopener noreferrer" class="cdl-note" style="display:flex;gap:12px;align-items:flex-start;text-decoration:none;color:inherit;">
        <img :src="s.logo" :alt="s.name" style="width:28px;height:28px;flex-shrink:0;" />
        <div>
          <strong style="font-size:15px;">{{ s.name }} ↗</strong>
          <p style="margin:4px 0 0;font-size:13px;color:var(--cdl-muted);line-height:1.6;">{{ s.note }}</p>
        </div>
      </a>
    </div>
  </div>
</template>
