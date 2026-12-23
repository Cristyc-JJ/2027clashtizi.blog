<script setup lang="ts">
import { AIRPORTS, FEATURED_AIRPORT, handleRegisterClick } from '../../../../src/data/airports'

const podium = AIRPORTS.slice(1, 4)
const compact = AIRPORTS.slice(4)
</script>

<template>
  <section class="cdl-band" id="airports">
    <div class="cdl-ed-head">
      <div>
        <span class="cdl-ed-kicker">01 · ANNUAL RANKING 2027</span>
        <h2>年度 Clash 机场推荐（完整 12 家）</h2>
        <p>商业主推身份与客观核验口径分离展示：#1 大型重点专题，#2–#4 纵向排行，#5–#12 紧凑账本。</p>
      </div>
      <a href="/clash-airport-ranking/" class="cdl-btn cdl-btn--yellow cdl-btn--sm">打开完整纵向排行榜 →</a>
    </div>

    <!-- #1 边缘节点 大型杂志重点区域（不再重复出现在下方列表） -->
    <article class="rf-spotlight">
      <div class="rf-spotlight__left">
        <div class="rf-spotlight__tags">
          <span class="rf-num">01</span>
          <span class="cdl-badge cdl-badge--featured">本站唯一重点商业主推</span>
          <span class="cdl-badge cdl-badge--verified">全线 IPLC · 1x 倍率</span>
        </div>
        <div class="rf-spotlight__brand">
          <img :src="FEATURED_AIRPORT.logo" :alt="`${FEATURED_AIRPORT.name} Logo`" />
          <div>
            <h3>{{ FEATURED_AIRPORT.name }} <span>{{ FEATURED_AIRPORT.enName }}</span></h3>
            <p>{{ FEATURED_AIRPORT.nodeCount }} · {{ FEATURED_AIRPORT.deviceLimit }}</p>
          </div>
        </div>
        <p class="rf-spotlight__desc">{{ FEATURED_AIRPORT.summary }}</p>
        <p class="rf-spotlight__disclosure"><strong>口径披露：</strong>{{ FEATURED_AIRPORT.discountNote }}</p>
        <div class="rf-spotlight__actions">
          <a :href="FEATURED_AIRPORT.registerUrl" target="_blank" rel="sponsored nofollow noopener noreferrer" class="cdl-btn cdl-btn--primary" @click="handleRegisterClick($event, FEATURED_AIRPORT)" @auxclick="handleRegisterClick($event, FEATURED_AIRPORT)">
            前往边缘节点注册 ↗
          </a>
          <a :href="FEATURED_AIRPORT.reviewPath" class="cdl-btn cdl-btn--secondary">阅读主推专题</a>
        </div>
      </div>

      <div class="rf-spotlight__prices">
        <div class="rf-price-stamp rf-price-stamp--hot">
          <span class="rf-stamp-label">45GB/月 年付用券最低参考</span>
          <strong>¥5.9<small>/月*</small></strong>
        </div>
        <div class="rf-price-row">
          <span>限时体验月付</span>
          <strong>¥15/月</strong>
        </div>
        <div class="rf-price-row">
          <span>极界·标准套餐</span>
          <strong>¥22/月 · 120GB</strong>
        </div>
        <div class="rf-price-row">
          <span>参考优惠码</span>
          <strong><code>xk808</code>（8折）</strong>
        </div>
      </div>
    </article>

    <!-- #2–#4 纵向杂志排行（无卡片边框，用墨线分隔） -->
    <div class="rf-podium">
      <article v-for="item in podium" :key="item.id" class="rf-podium__row">
        <span class="rf-podium__idx">{{ String(item.rank).padStart(2, '0') }}</span>
        <img :src="item.logo" :alt="`${item.name} Logo`" class="cdl-brand-logo" />
        <div class="rf-podium__body">
          <h4>
            <a :href="item.reviewPath">{{ item.name }}</a>
            <small v-if="item.enName">{{ item.enName }}</small>
            <span class="cdl-badge cdl-badge--blue">{{ item.couponCode }}</span>
          </h4>
          <p>{{ item.lineType }} · {{ item.protocols }} · {{ item.nodeCount }}</p>
        </div>
        <div class="rf-podium__price">
          <strong>{{ item.monthlyRef }}</strong>
          <span>{{ item.trafficRef }}</span>
        </div>
        <div class="rf-podium__cta">
          <a :href="item.registerUrl" target="_blank" rel="sponsored nofollow noopener noreferrer" class="cdl-btn cdl-btn--primary cdl-btn--sm" @click="handleRegisterClick($event, item)" @auxclick="handleRegisterClick($event, item)">注册 ↗</a>
          <a :href="item.reviewPath" class="rf-link">档案</a>
        </div>
      </article>
    </div>

    <!-- #5–#12 紧凑账本列表 -->
    <div class="rf-ledger-wrap">
      <div class="rf-ledger-head">
        <span>#5 – #12 完整收录品牌速览</span>
        <a href="/brands/">查看全部 12 家独立档案 →</a>
      </div>
      <div class="rf-ledger">
        <div v-for="item in compact" :key="item.id" class="rf-ledger__row">
          <span class="rf-ledger__idx">{{ String(item.rank).padStart(2, '0') }}</span>
          <img :src="item.logo" :alt="`${item.name} Logo`" />
          <div class="rf-ledger__name">
            <a :href="item.reviewPath">{{ item.name }}</a>
            <span>{{ item.lineType }}</span>
          </div>
          <span class="rf-ledger__price">{{ item.monthlyRef }}</span>
          <span class="rf-ledger__code">{{ item.couponCode }}</span>
          <a :href="item.registerUrl" target="_blank" rel="sponsored nofollow noopener noreferrer" class="rf-ledger__go" @click="handleRegisterClick($event, item)" @auxclick="handleRegisterClick($event, item)">入口 ↗</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rf-spotlight {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr);
  gap: 28px;
  padding: 28px 30px;
  background: var(--cdl-card);
  border: 2.5px solid var(--cdl-ink-line);
  border-radius: 6px;
  box-shadow: 6px 6px 0 var(--cdl-ink-line);
  margin-bottom: 30px;
}

.rf-spotlight__tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}

.rf-num {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  font-weight: 900;
  background: var(--cdl-ink);
  color: var(--cdl-paper);
  padding: 2px 9px;
}

.rf-spotlight__brand {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.rf-spotlight__brand img {
  width: 58px;
  height: 58px;
  object-fit: cover;
  border-radius: 12px;
  border: 2px solid var(--cdl-ink-line);
  background: #fff;
  padding: 2px;
}

.rf-spotlight__brand h3 {
  margin: 0;
  font-size: 26px;
  font-weight: 900;
  line-height: 1.2;
}

.rf-spotlight__brand h3 span {
  font-size: 15px;
  font-weight: 600;
  color: var(--cdl-muted);
  margin-left: 6px;
}

.rf-spotlight__brand p {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--cdl-muted);
}

.rf-spotlight__desc {
  margin: 0 0 10px;
  font-size: 14px;
  line-height: 1.75;
}

.rf-spotlight__disclosure {
  margin: 0 0 18px;
  font-size: 12px;
  color: var(--cdl-muted);
  line-height: 1.6;
}

.rf-spotlight__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.rf-spotlight__prices {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
}

.rf-price-stamp {
  background: var(--cdl-yellow);
  color: #16181d;
  border: 2px solid #16181d;
  padding: 16px 18px;
  transform: rotate(-1deg);
  box-shadow: 4px 4px 0 #16181d;
  margin-bottom: 6px;
}

.rf-stamp-label {
  display: block;
  font-size: 11px;
  font-weight: 800;
}

.rf-price-stamp strong {
  display: block;
  font-size: 38px;
  font-weight: 900;
  line-height: 1.1;
  color: #b42318;
}

.rf-price-stamp small {
  font-size: 16px;
  color: #16181d;
}

.rf-price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 2px;
  border-bottom: 1.5px dashed var(--cdl-line);
  font-size: 13px;
}

.rf-podium {
  border-top: 2px solid var(--cdl-ink-line);
  margin-bottom: 28px;
}

.rf-podium__row {
  display: grid;
  grid-template-columns: 38px 48px minmax(0, 1.4fr) minmax(0, 0.8fr) auto;
  gap: 16px;
  align-items: center;
  padding: 18px 8px;
  border-bottom: 1.5px solid var(--cdl-line);
}

.rf-podium__idx {
  font-family: var(--vp-font-family-mono);
  font-size: 20px;
  font-weight: 900;
  color: var(--cdl-blue);
}

.rf-podium__body h4 {
  margin: 0;
  font-size: 18px;
  font-weight: 800;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.rf-podium__body h4 a {
  color: var(--cdl-ink);
  text-decoration: none;
}

.rf-podium__body h4 a:hover {
  color: var(--cdl-blue);
}

.rf-podium__body h4 small {
  font-size: 12px;
  font-weight: 500;
  color: var(--cdl-muted);
}

.rf-podium__body p {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--cdl-muted);
}

.rf-podium__price strong {
  display: block;
  font-size: 15px;
  color: var(--cdl-ink);
}

.rf-podium__price span {
  font-size: 12px;
  color: var(--cdl-muted);
}

.rf-podium__cta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.rf-link {
  font-size: 13px;
  font-weight: 700;
  color: var(--cdl-blue);
  text-decoration: none;
}

.rf-ledger-wrap {
  background: var(--cdl-warm);
  border-top: 2px solid var(--cdl-ink-line);
  border-bottom: 2px solid var(--cdl-ink-line);
  padding: 16px 18px;
}

.rf-ledger-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 13px;
  font-weight: 800;
  margin-bottom: 12px;
}

.rf-ledger-head a {
  color: var(--cdl-blue);
  text-decoration: none;
}

.rf-ledger {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 28px;
}

.rf-ledger__row {
  display: grid;
  grid-template-columns: 24px 30px minmax(0, 1.3fr) minmax(0, 0.9fr) auto auto;
  gap: 10px;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--cdl-line);
  font-size: 13px;
}

.rf-ledger__idx {
  font-family: var(--vp-font-family-mono);
  font-weight: 800;
  font-size: 12px;
  color: var(--cdl-muted);
}

.rf-ledger__row img {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  object-fit: cover;
  background: #fff;
  border: 1px solid var(--cdl-line);
}

.rf-ledger__name {
  min-width: 0;
}

.rf-ledger__name a {
  display: block;
  font-weight: 800;
  color: var(--cdl-ink);
  text-decoration: none;
}

.rf-ledger__name span {
  display: block;
  font-size: 11px;
  color: var(--cdl-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rf-ledger__price {
  font-size: 12px;
  font-weight: 600;
}

.rf-ledger__code {
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  color: var(--cdl-blue);
  background: var(--cdl-blue-soft);
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
}

.rf-ledger__go {
  font-weight: 800;
  color: var(--cdl-blue);
  text-decoration: none;
  white-space: nowrap;
}

@media (max-width: 1024px) {
  .rf-spotlight {
    grid-template-columns: minmax(0, 1fr);
    padding: 22px;
  }

  .rf-ledger {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 768px) {
  .rf-podium__row {
    grid-template-columns: 32px 44px minmax(0, 1fr);
    gap: 10px 12px;
  }

  .rf-podium__price,
  .rf-podium__cta {
    grid-column: 1 / -1;
  }

  .rf-ledger__row {
    grid-template-columns: 24px 28px minmax(0, 1fr) auto;
  }

  .rf-ledger__price,
  .rf-ledger__code {
    display: none;
  }
}
</style>
