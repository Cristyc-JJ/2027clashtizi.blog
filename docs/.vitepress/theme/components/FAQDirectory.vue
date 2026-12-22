<script setup lang="ts">
import { ref, computed } from 'vue'
import { FAQ_ITEMS, FAQ_CATEGORIES } from '../../../../src/data/faq'

const active = ref(FAQ_CATEGORIES[0])

const items = computed(() => FAQ_ITEMS.filter((i) => i.category === active.value).slice(0, 6))
</script>

<template>
  <section class="cdl-band">
    <div class="cdl-ed-head">
      <div>
        <span class="cdl-ed-kicker">07 · FAQ DIRECTORY</span>
        <h2>分类目录式 FAQ（共 {{ FAQ_ITEMS.length }} 题）</h2>
        <p>左侧按主题索引切换，右侧用开放线条列表展开真实完整答案。</p>
      </div>
      <a href="/faq/" class="cdl-btn cdl-btn--secondary cdl-btn--sm">进入完整 102 题中心 →</a>
    </div>

    <div class="fd-layout">
      <nav class="fd-nav" aria-label="FAQ 分类目录">
        <button
          v-for="cat in FAQ_CATEGORIES"
          :key="cat"
          type="button"
          class="fd-tab"
          :class="{ 'is-active': active === cat }"
          @click="active = cat"
        >
          {{ cat }}
        </button>
      </nav>

      <div class="fd-list">
        <details v-for="faq in items" :key="faq.q" class="cdl-faq-item">
          <summary>{{ faq.q }}</summary>
          <p>
            {{ faq.a }}
            <a v-if="faq.link" :href="faq.link" style="color:var(--cdl-blue);font-weight:700;margin-left:6px;">延伸阅读 →</a>
          </p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fd-layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

.fd-nav {
  display: flex;
  flex-direction: column;
  border-top: 2px solid var(--cdl-ink-line);
}

.fd-tab {
  text-align: left;
  padding: 11px 12px;
  font-size: 13px;
  font-weight: 700;
  background: transparent;
  color: var(--cdl-ink);
  border: none;
  border-bottom: 1px solid var(--cdl-line);
  cursor: pointer;
}

.fd-tab.is-active {
  background: var(--cdl-yellow);
  color: #16181d;
  font-weight: 900;
  padding-left: 16px;
}

.fd-list {
  border-top: 2px solid var(--cdl-ink-line);
}

@media (max-width: 768px) {
  .fd-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .fd-nav {
    flex-direction: row;
    flex-wrap: wrap;
    border-top: none;
    gap: 6px;
  }

  .fd-tab {
    border: 1.5px solid var(--cdl-line);
    border-radius: 999px;
    padding: 6px 12px;
    font-size: 12px;
  }

  .fd-tab.is-active {
    border-color: #16181d;
    padding-left: 12px;
  }
}
</style>
