<script setup lang="ts">
import { computed } from 'vue'
import { AIRPORTS, handleRegisterClick } from '../../../../src/data/airports'

const props = defineProps<{ id: string }>()

const brand = computed(() => AIRPORTS.find((a) => a.id === props.id) ?? AIRPORTS[0])
</script>

<template>
  <div class="cdl-note" style="margin:18px 0 24px;">
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-bottom:14px;">
      <img :src="brand.logo" :alt="`${brand.name} Logo`" style="width:56px;height:56px;object-fit:cover;border-radius:12px;background:#fff;border:2px solid var(--cdl-ink-line);padding:2px;flex-shrink:0;" />
      <div style="min-width:0;flex:1;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <strong style="font-size:21px;">{{ brand.name }}</strong>
          <span v-if="brand.enName" style="color:var(--cdl-muted);">{{ brand.enName }}</span>
          <span v-if="brand.isCommercialTop" class="cdl-badge cdl-badge--featured">本站唯一重点商业主推</span>
          <span class="cdl-badge cdl-badge--blue">优惠码：{{ brand.couponCode }}</span>
        </div>
        <p style="margin:4px 0 0;font-size:13px;color:var(--cdl-muted);">{{ brand.tagline }} · 最近复核：{{ brand.lastReviewed }}</p>
      </div>
      <a :href="brand.registerUrl" target="_blank" rel="sponsored nofollow noopener noreferrer" class="cdl-btn cdl-btn--primary cdl-btn--sm" @click="handleRegisterClick($event, brand)" @auxclick="handleRegisterClick($event, brand)">
        前往官方注册入口 ↗
      </a>
    </div>

    <div class="cdl-featured-specs" style="margin-bottom:14px;">
      <div class="cdl-spec-pill">
        <span>月付参考</span>
        <strong>{{ brand.monthlyRef }}</strong>
      </div>
      <div class="cdl-spec-pill">
        <span>年付参考</span>
        <strong>{{ brand.yearlyRef }}</strong>
      </div>
      <div class="cdl-spec-pill">
        <span>流量参考</span>
        <strong>{{ brand.trafficRef }}</strong>
      </div>
    </div>

    <div class="cdl-airport-meta" style="margin-bottom:12px;line-height:1.8;">
      <span><strong>线路类型：</strong>{{ brand.lineType }}</span>
      <span><strong>支持协议：</strong>{{ brand.protocols }}</span>
      <span><strong>设备并发：</strong>{{ brand.deviceLimit }}</span>
      <span><strong>节点覆盖：</strong>{{ brand.nodeCount }}</span>
      <span><strong>AI / 流媒体：</strong>{{ brand.streamingAi }}</span>
    </div>

    <p style="font-size:13px;color:var(--cdl-muted);margin:0;">
      <strong>优惠与周期说明：</strong>{{ brand.discountNote }}
    </p>
  </div>

  <div class="cdl-table-wrap" style="margin-bottom:22px;">
    <table class="cdl-table">
      <thead>
        <tr>
          <th>套餐名称</th>
          <th>计费周期</th>
          <th>参考价格</th>
          <th>流量额度</th>
          <th>备注说明</th>
          <th>状态</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="plan in brand.plans" :key="plan.name">
          <td><strong>{{ plan.name }}</strong></td>
          <td>{{ plan.billingCycle }}</td>
          <td>{{ plan.price }}</td>
          <td>{{ plan.traffic }}</td>
          <td>{{ plan.note || '以官网实时页为准' }}</td>
          <td>
            <span class="cdl-badge" :class="plan.verified === '已核验' ? 'cdl-badge--verified' : 'cdl-badge--pending'">
              {{ plan.verified }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="cdl-two-col" style="margin-bottom:22px;">
    <div class="cdl-dashed">
      <h3 style="margin-top:0;">已整理信息</h3>
      <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.8;">
        <li v-for="v in brand.verifiedItems" :key="v">{{ v }}</li>
      </ul>
    </div>
    <div class="cdl-dashed">
      <h3 style="margin-top:0;">下单前需核对项</h3>
      <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.8;">
        <li v-for="p in brand.pendingItems" :key="p">{{ p }}</li>
      </ul>
    </div>
  </div>
</template>
