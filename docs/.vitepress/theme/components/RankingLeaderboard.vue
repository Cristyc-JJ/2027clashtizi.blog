<script setup lang="ts">
import { ref, computed } from 'vue'
import { AIRPORTS, RANKING_CATEGORIES, handleRegisterClick } from '../../../../src/data/airports'

const activeCat = ref('all')

const filtered = computed(() => {
  if (activeCat.value === 'all') return AIRPORTS
  return AIRPORTS.filter((a) => a.categories.includes(activeCat.value))
})

const topOne = computed(() => filtered.value.find((a) => a.rank === 1))
const midTier = computed(() => filtered.value.filter((a) => a.rank >= 2 && a.rank <= 4))
const restTier = computed(() => filtered.value.filter((a) => a.rank >= 5))
</script>

<template>
  <div class="rl-wrap">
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

    <!-- #1 独立重点展示 -->
    <article v-if="topOne" class="rl-first">
      <div class="rl-first__head">
        <span class="rl-badge-num">#01</span>
        <img :src="topOne.logo" :alt="`${topOne.name} Logo`" />
        <div style="flex:1;min-width:180px;">
          <h3>{{ topOne.name }} <small>{{ topOne.enName }}</small></h3>
          <p>{{ topOne.tagline }}</p>
        </div>
        <span class="cdl-badge cdl-badge--featured">商业主推</span>
      </div>
      <p class="rl-first__sum">{{ topOne.summary }}</p>
      <div class="rl-first__specs">
        <div><span>最低年付折算</span><strong style="color:var(--cdl-red);">约 ¥5.9/月*</strong></div>
        <div><span>限时体验月付</span><strong>¥15/月</strong></div>
        <div><span>标准月付</span><strong>¥22/月（120GB）</strong></div>
        <div><span>优惠码</span><strong>{{ topOne.couponCode }}</strong></div>
      </div>
      <div class="rl-actions">
        <a :href="topOne.registerUrl" target="_blank" rel="sponsored nofollow noopener noreferrer" class="cdl-btn cdl-btn--primary" @click="handleRegisterClick($event, topOne)" @auxclick="handleRegisterClick($event, topOne)">前往边缘节点注册 ↗</a>
        <a :href="topOne.reviewPath" class="cdl-btn cdl-btn--secondary">查看独立专题与套餐表</a>
      </div>
    </article>

    <!-- #2–#4 中型纵向排行 -->
    <div v-if="midTier.length" class="rl-mid">
      <article v-for="item in midTier" :key="item.id" class="rl-mid__row">
        <div class="rl-mid__top">
          <span class="rl-mid__idx">{{ String(item.rank).padStart(2, '0') }}</span>
          <img :src="item.logo" :alt="`${item.name} Logo`" class="cdl-brand-logo" />
          <div style="flex:1;min-width:160px;">
            <h4>{{ item.name }} <small v-if="item.enName">{{ item.enName }}</small></h4>
            <p>{{ item.lineType }} · {{ item.protocols }} · {{ item.nodeCount }}</p>
          </div>
          <span class="cdl-badge cdl-badge--blue">{{ item.couponCode }}</span>
        </div>
        <p class="rl-mid__desc">{{ item.summary }}</p>
        <div class="rl-mid__foot">
          <span><strong>月付：</strong>{{ item.monthlyRef }}</span>
          <span><strong>年付：</strong>{{ item.yearlyRef }}</span>
          <span><strong>流量：</strong>{{ item.trafficRef }}</span>
          <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;">
            <a :href="item.reviewPath" class="cdl-btn cdl-btn--secondary cdl-btn--sm">独立档案</a>
            <a :href="item.registerUrl" target="_blank" rel="sponsored nofollow noopener noreferrer" class="cdl-btn cdl-btn--primary cdl-btn--sm" @click="handleRegisterClick($event, item)" @auxclick="handleRegisterClick($event, item)">注册入口 ↗</a>
          </div>
        </div>
      </article>
    </div>

    <!-- #5–#12 完整纵向榜单 -->
    <div v-if="restTier.length" class="rl-rest">
      <article v-for="item in restTier" :key="item.id" class="rl-rest__row">
        <span class="rl-rest__idx">{{ String(item.rank).padStart(2, '0') }}</span>
        <img :src="item.logo" :alt="`${item.name} Logo`" class="rl-rest__logo" />
        <div class="rl-rest__info">
          <strong>{{ item.name }} <small v-if="item.enName">{{ item.enName }}</small></strong>
          <span>{{ item.lineType }} · {{ item.protocols }} · {{ item.nodeCount }}</span>
        </div>
        <div class="rl-rest__price">
          <strong>{{ item.monthlyRef }}</strong>
          <span>优惠码：{{ item.couponCode }}</span>
        </div>
        <div class="rl-rest__btns">
          <a :href="item.reviewPath" class="rl-text-link">档案</a>
          <a :href="item.registerUrl" target="_blank" rel="sponsored nofollow noopener noreferrer" class="cdl-btn cdl-btn--primary cdl-btn--sm" @click="handleRegisterClick($event, item)" @auxclick="handleRegisterClick($event, item)">注册 ↗</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.rl-wrap {
  margin: 22px 0 36px;
}

.rl-first {
  padding: 26px;
  background: var(--cdl-yellow-soft);
  border: 2.5px solid #16181d;
  box-shadow: 5px 5px 0 #16181d;
  border-radius: 6px;
  margin-bottom: 26px;
  color: #16181d;
}

.dark .rl-first {
  background: var(--cdl-card);
  border-color: var(--cdl-yellow);
  color: var(--cdl-ink);
}

.rl-first__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-bottom: 12px;
}

.rl-first__head img {
  width: 52px;
  height: 52px;
  border-radius: 10px;
  object-fit: cover;
  background: #fff;
  border: 2px solid #16181d;
}

.rl-first__head h3 {
  margin: 0;
  font-size: 24px;
  font-weight: 900;
}

.rl-first__head h3 small {
  font-size: 14px;
  font-weight: 500;
  opacity: 0.72;
}

.rl-first__head p {
  margin: 3px 0 0;
  font-size: 13px;
  opacity: 0.82;
}

.rl-badge-num {
  font-family: var(--vp-font-family-mono);
  font-size: 15px;
  font-weight: 900;
  background: #16181d;
  color: #fff;
  padding: 4px 10px;
}

.rl-first__sum {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.7;
}

.rl-first__specs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 18px;
}

.rl-first__specs div {
  background: var(--cdl-card);
  border: 1.5px solid var(--cdl-ink-line);
  padding: 10px 12px;
  border-radius: 4px;
}

.rl-first__specs span {
  display: block;
  font-size: 11px;
  color: var(--cdl-muted);
}

.rl-first__specs strong {
  display: block;
  font-size: 15px;
  margin-top: 2px;
}

.rl-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.rl-mid {
  border-top: 2.5px solid var(--cdl-ink-line);
  margin-bottom: 24px;
}

.rl-mid__row {
  padding: 20px 6px;
  border-bottom: 1.5px solid var(--cdl-line);
}

.rl-mid__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.rl-mid__idx {
  font-family: var(--vp-font-family-mono);
  font-size: 22px;
  font-weight: 900;
  color: var(--cdl-blue);
  width: 34px;
}

.rl-mid__top h4 {
  margin: 0;
  font-size: 19px;
  font-weight: 800;
}

.rl-mid__top h4 small {
  font-size: 12px;
  color: var(--cdl-muted);
  font-weight: 500;
}

.rl-mid__top p {
  margin: 2px 0 0;
  font-size: 12px;
  color: var(--cdl-muted);
}

.rl-mid__desc {
  margin: 10px 0 12px;
  font-size: 13px;
  line-height: 1.65;
}

.rl-mid__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
  font-size: 13px;
}

.rl-rest {
  border-top: 2px solid var(--cdl-ink-line);
}

.rl-rest__row {
  display: grid;
  grid-template-columns: 30px 36px minmax(0, 1.4fr) minmax(0, 0.9fr) auto;
  gap: 12px;
  align-items: center;
  padding: 13px 4px;
  border-bottom: 1px solid var(--cdl-line);
}

.rl-rest__idx {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  font-weight: 800;
  color: var(--cdl-muted);
}

.rl-rest__logo {
  width: 34px;
  height: 34px;
  object-fit: cover;
  border-radius: 6px;
  background: #fff;
  border: 1px solid var(--cdl-line);
}

.rl-rest__info strong {
  display: block;
  font-size: 15px;
  font-weight: 800;
}

.rl-rest__info strong small {
  font-size: 11px;
  font-weight: 500;
  color: var(--cdl-muted);
}

.rl-rest__info span {
  display: block;
  font-size: 12px;
  color: var(--cdl-muted);
}

.rl-rest__price strong {
  display: block;
  font-size: 13px;
}

.rl-rest__price span {
  font-size: 11px;
  color: var(--cdl-blue);
}

.rl-rest__btns {
  display: flex;
  align-items: center;
  gap: 10px;
}

.rl-text-link {
  font-size: 13px;
  font-weight: 700;
  color: var(--cdl-blue);
  text-decoration: none;
}

@media (max-width: 820px) {
  .rl-first__specs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .rl-rest__row {
    grid-template-columns: 28px 34px minmax(0, 1fr);
    gap: 8px 10px;
  }

  .rl-rest__price,
  .rl-rest__btns {
    grid-column: 1 / -1;
  }
}

@media (max-width: 480px) {
  .rl-first__specs {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
