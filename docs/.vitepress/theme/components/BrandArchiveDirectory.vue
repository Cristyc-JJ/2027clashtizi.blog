<script setup lang="ts">
import { AIRPORTS, handleRegisterClick } from '../../../../src/data/airports'
</script>

<template>
  <div class="ba-list">
    <article
      v-for="item in AIRPORTS"
      :key="item.id"
      class="ba-row"
      :class="{ 'is-featured': item.isCommercialTop }"
    >
      <div class="ba-left">
        <span class="ba-num">{{ String(item.rank).padStart(2, '0') }}</span>
        <img :src="item.logo" :alt="`${item.name} Logo`" class="ba-logo" />
        <div class="ba-main">
          <div class="ba-title-line">
            <a :href="item.reviewPath" class="ba-name">{{ item.name }}</a>
            <span v-if="item.enName" class="ba-en">{{ item.enName }}</span>
            <span v-if="item.isCommercialTop" class="cdl-badge cdl-badge--featured">主推 · 已核验</span>
            <span v-else class="cdl-badge cdl-badge--verified">已核验</span>
            <code class="ba-code">{{ item.couponCode }}</code>
          </div>
          <p class="ba-specs">{{ item.lineType }} · {{ item.protocols }} · {{ item.nodeCount }}</p>
          <p class="ba-prices">
            <strong>月付参考：</strong>{{ item.monthlyRef }}
            <span class="ba-sep">｜</span>
            <strong>年付：</strong>{{ item.yearlyRef }}
          </p>
        </div>
      </div>

      <div class="ba-actions">
        <a :href="item.reviewPath" class="cdl-btn cdl-btn--secondary cdl-btn--sm">
          {{ item.isCommercialTop ? '查看专题' : '查看档案' }}
        </a>
        <a
          :href="item.registerUrl"
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          class="cdl-btn cdl-btn--primary cdl-btn--sm"
          @click="handleRegisterClick($event, item)"
          @auxclick="handleRegisterClick($event, item)"
        >
          注册入口 ↗
        </a>
      </div>
    </article>
  </div>
</template>

<style scoped>
.ba-list {
  display: flex;
  flex-direction: column;
  border-top: 2.5px solid var(--cdl-ink-line);
  margin: 22px 0 28px;
}

.ba-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 16px 12px;
  border-bottom: 1.5px solid var(--cdl-line);
  background: transparent;
}

.ba-row.is-featured {
  background: var(--cdl-yellow-soft);
  border: 2px solid var(--cdl-ink-line);
  border-radius: 8px;
  margin: 12px 0;
  padding: 18px 16px;
}

.ba-left {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  flex: 1;
}

.ba-num {
  font-family: var(--vp-font-family-mono);
  font-size: 14px;
  font-weight: 900;
  color: var(--cdl-blue);
  width: 26px;
  text-align: center;
  flex-shrink: 0;
}

.ba-logo {
  width: 44px;
  height: 44px;
  max-width: 44px;
  max-height: 44px;
  object-fit: cover;
  border-radius: 10px;
  background: #ffffff;
  border: 1.5px solid var(--cdl-ink-line);
  padding: 2px;
  flex-shrink: 0;
}

.ba-main {
  min-width: 0;
  flex: 1;
}

.ba-title-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
}

.ba-name {
  font-size: 17px;
  font-weight: 900;
  color: var(--cdl-ink) !important;
  text-decoration: none !important;
}

.ba-name:hover {
  color: var(--cdl-blue) !important;
}

.ba-en {
  font-size: 12px;
  color: var(--cdl-muted);
}

.ba-code {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 4px;
  background: var(--cdl-blue-soft);
  color: var(--cdl-blue);
}

.ba-specs {
  margin: 4px 0 0 !important;
  font-size: 13px !important;
  line-height: 1.5 !important;
  color: var(--cdl-muted);
}

.ba-prices {
  margin: 3px 0 0 !important;
  font-size: 13px !important;
  line-height: 1.5 !important;
  color: var(--cdl-ink);
}

.ba-sep {
  color: var(--cdl-line);
  margin: 0 4px;
}

.ba-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

@media (max-width: 820px) {
  .ba-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .ba-actions {
    width: 100%;
    padding-left: 40px;
  }

  .ba-actions .cdl-btn {
    flex: 1 1 auto;
  }
}

@media (max-width: 480px) {
  .ba-actions {
    padding-left: 0;
  }
}
</style>
