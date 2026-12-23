<script setup lang="ts">
import { ref, computed } from 'vue'
import { AIRPORTS, RANKING_CATEGORIES, handleRegisterClick } from '../../../../src/data/airports'

const activeCat = ref('all')

const filtered = computed(() => {
  if (activeCat.value === 'all') return AIRPORTS
  return AIRPORTS.filter((a) => a.categories.includes(activeCat.value))
})
</script>

<template>
  <div style="margin:20px 0;">
    <div class="cdl-filters" role="tablist" aria-label="机场榜单分类筛选">
      <button
        v-for="cat in RANKING_CATEGORIES"
        :key="cat.key"
        type="button"
        class="cdl-filter-btn"
        :class="{ 'is-active': activeCat === cat.key }"
        @click="activeCat = cat.key"
      >
        {{ cat.label }}
      </button>
    </div>

    <div class="cdl-airport-list">
      <article
        v-for="item in filtered"
        :key="item.id"
        class="cdl-airport-row"
        :class="{ 'is-featured': item.isCommercialTop }"
      >
        <div class="cdl-airport-top">
          <span class="cdl-rank-num">{{ String(item.rank).padStart(2, '0') }}</span>
          <img :src="item.logo" :alt="`${item.name} Logo`" class="cdl-brand-logo" />
          <div class="cdl-airport-info">
            <h3 style="margin:0;border:none;padding:0;">
              {{ item.name }}
              <span v-if="item.enName" style="font-size:12px;color:var(--cdl-muted);font-weight:500;">{{ item.enName }}</span>
              <span v-if="item.isCommercialTop" class="cdl-badge cdl-badge--featured">商业主推</span>
              <span v-else class="cdl-badge cdl-badge--blue">{{ item.couponCode }}</span>
            </h3>
            <p>{{ item.tagline }}</p>
          </div>
        </div>
        <p style="margin:0;font-size:13px;line-height:1.65;color:var(--cdl-ink);">{{ item.summary }}</p>
        <div class="cdl-airport-meta">
          <span><strong>月付：</strong>{{ item.monthlyRef }}</span>
          <span><strong>线路：</strong>{{ item.lineType }}</span>
          <span><strong>协议：</strong>{{ item.protocols }}</span>
          <span><strong>节点：</strong>{{ item.nodeCount }}</span>
        </div>
        <div class="cdl-airport-actions">
          <a :href="item.reviewPath" class="cdl-btn cdl-btn--secondary cdl-btn--sm">独立档案</a>
          <a :href="item.registerUrl" target="_blank" rel="sponsored nofollow noopener noreferrer" class="cdl-btn cdl-btn--primary cdl-btn--sm" @click="handleRegisterClick($event, item)" @auxclick="handleRegisterClick($event, item)">
            官方注册入口 ↗
          </a>
        </div>
      </article>
    </div>

    <div class="cdl-table-wrap" style="margin-top:26px;">
      <table class="cdl-table">
        <thead>
          <tr>
            <th>编号</th>
            <th>品牌</th>
            <th>月付参考</th>
            <th>年付参考</th>
            <th>流量参考</th>
            <th>优惠/周期说明</th>
            <th>兼容客户端</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filtered" :key="`row-${item.id}`">
            <td>{{ String(item.rank).padStart(2, '0') }}</td>
            <td><a :href="item.reviewPath" style="font-weight:700;">{{ item.name }}</a></td>
            <td>{{ item.monthlyRef }}</td>
            <td>{{ item.yearlyRef }}</td>
            <td>{{ item.trafficRef }}</td>
            <td>{{ item.discountNote }}</td>
            <td>{{ item.compatibleClients.slice(0, 4).join(' / ') }} 等</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
