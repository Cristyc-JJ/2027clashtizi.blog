<script setup lang="ts">
import { ref, computed } from 'vue'
import { CLIENTS, EXTRA_TOOLS } from '../../../../src/data/clients'

const platforms = ['全部', 'Windows', 'macOS', 'Android', 'iOS', 'Linux']
const selected = ref('全部')

const filtered = computed(() => {
  if (selected.value === '全部') return CLIENTS
  return CLIENTS.filter((c) => c.platforms.includes(selected.value))
})
</script>

<template>
  <div style="margin:18px 0;">
    <div class="cdl-filters" role="tablist" aria-label="客户端平台筛选">
      <button
        v-for="p in platforms"
        :key="p"
        type="button"
        class="cdl-filter-btn"
        :class="{ 'is-active': selected === p }"
        @click="selected = p"
      >
        {{ p }}
      </button>
    </div>

    <div class="cdl-client-strip" style="grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));">
      <article v-for="c in filtered" :key="c.slug" class="cdl-note" style="display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img v-if="c.logo" :src="c.logo" :alt="c.name" style="width:42px;height:42px;object-fit:contain;border-radius:8px;background:#fff;border:1px solid var(--cdl-line);padding:3px;" />
          <div>
            <strong style="font-size:15px;display:block;">{{ c.name }}</strong>
            <span style="font-size:12px;color:var(--cdl-muted);">{{ c.platformLabel }}</span>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <span class="cdl-badge" :class="c.status === '活跃维护' ? 'cdl-badge--verified' : c.status === '付费应用' ? 'cdl-badge--blue' : 'cdl-badge--pending'">
            {{ c.status }}
          </span>
          <span class="cdl-badge cdl-badge--blue">{{ c.kernel }}</span>
        </div>
        <p style="margin:0;font-size:13px;line-height:1.6;color:var(--cdl-ink);">{{ c.summary }}</p>
        <p style="margin:0;font-size:12px;color:var(--cdl-muted);"><strong>选包提示：</strong>{{ c.packageTip }}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;">
          <a :href="`/clients/${c.slug}/`" class="cdl-btn cdl-btn--secondary cdl-btn--sm">教程与详情</a>
          <a :href="c.downloadUrl" target="_blank" rel="noopener noreferrer" class="cdl-btn cdl-btn--primary cdl-btn--sm">官方下载 ↗</a>
        </div>
      </article>
    </div>

    <h3 style="margin-top:34px;">其他活跃开源工具</h3>
    <div class="cdl-client-strip" style="margin-top:12px;">
      <a v-for="t in EXTRA_TOOLS" :key="t.name" :href="t.url" target="_blank" rel="noopener noreferrer" class="cdl-client-item">
        <img :src="t.logo" :alt="t.name" />
        <div>
          <strong style="font-size:14px;display:block;">{{ t.name }}</strong>
          <span style="font-size:11px;color:var(--cdl-muted);">{{ t.platforms }} · {{ t.kernel }}</span>
          <p style="margin:4px 0 0;font-size:12px;color:var(--cdl-muted);line-height:1.5;">{{ t.desc }}</p>
        </div>
      </a>
    </div>
  </div>
</template>
