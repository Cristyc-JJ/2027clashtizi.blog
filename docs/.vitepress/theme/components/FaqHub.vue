<script setup lang="ts">
import { ref, computed } from 'vue'
import { FAQ_ITEMS, FAQ_CATEGORIES } from '../../../../src/data/faq'

const activeCat = ref('全部')
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return FAQ_ITEMS.filter((item) => {
    const matchCat = activeCat.value === '全部' || item.category === activeCat.value
    const matchQ = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    return matchCat && matchQ
  })
})
</script>

<template>
  <div style="margin:18px 0;">
    <input
      v-model="query"
      type="search"
      placeholder="输入关键词筛选 FAQ（如：订阅、TUN、小火箭、边缘节点、ChatGPT）..."
      style="width:100%;max-width:520px;padding:10px 14px;border:2px solid var(--cdl-ink-line);border-radius:8px;background:var(--cdl-card);color:var(--cdl-ink);margin-bottom:14px;font-size:14px;"
    />

    <div class="cdl-filters">
      <button
        type="button"
        class="cdl-filter-btn"
        :class="{ 'is-active': activeCat === '全部' }"
        @click="activeCat = '全部'"
      >
        全部 ({{ FAQ_ITEMS.length }})
      </button>
      <button
        v-for="cat in FAQ_CATEGORIES"
        :key="cat"
        type="button"
        class="cdl-filter-btn"
        :class="{ 'is-active': activeCat === cat }"
        @click="activeCat = cat"
      >
        {{ cat }}
      </button>
    </div>

    <p style="font-size:13px;color:var(--cdl-muted);margin:0 0 12px;">当前显示 {{ filtered.length }} 条问答</p>

    <details v-for="item in filtered" :key="item.q" class="cdl-faq-item">
      <summary>
        <span class="cdl-badge cdl-badge--blue" style="margin-right:8px;font-size:11px;">{{ item.category }}</span>
        {{ item.q }}
      </summary>
      <p>
        {{ item.a }}
        <a v-if="item.link" :href="item.link" style="color:var(--cdl-blue);font-weight:700;margin-left:6px;">延伸阅读 →</a>
      </p>
    </details>
  </div>
</template>
