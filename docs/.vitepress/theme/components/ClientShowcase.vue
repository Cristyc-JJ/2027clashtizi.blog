<script setup lang="ts">
import { CLIENTS, EXTRA_TOOLS } from '../../../../src/data/clients'

const groups = [
  {
    title: 'Windows / macOS / Linux 桌面陈列',
    note: '首选活跃维护的 Mihomo / 多核心客户端',
    items: CLIENTS.filter((c) => ['clash-verge-rev', 'v2rayn', 'hiddify', 'karing'].includes(c.slug)),
  },
  {
    title: 'iOS / iPadOS 苹果生态',
    note: '需外区 Apple ID 在 App Store 官方下载',
    items: CLIENTS.filter((c) => ['shadowrocket', 'stash', 'sing-box'].includes(c.slug)),
  },
  {
    title: 'Android 与归档项目说明',
    note: '明确区分活跃维护软件与已归档原版 Clash',
    items: CLIENTS.filter((c) => ['v2rayng', 'clash-legacy'].includes(c.slug)),
  },
]
</script>

<template>
  <section class="cdl-band">
    <div class="cdl-ed-head">
      <div>
        <span class="cdl-ed-kicker">04 · CLIENT SHOWCASE</span>
        <h2>客户端软件陈列馆</h2>
        <p>按操作系统平台分架陈列，清晰标注内核架构与真实维护状态。</p>
      </div>
      <a href="/clients/" class="cdl-btn cdl-btn--secondary cdl-btn--sm">全部下载与教程 →</a>
    </div>

    <div class="cs-shelves">
      <div v-for="group in groups" :key="group.title" class="cs-shelf">
        <div class="cs-shelf__head">
          <h3>{{ group.title }}</h3>
          <span>{{ group.note }}</span>
        </div>
        <div class="cs-row">
          <a v-for="c in group.items" :key="c.slug" :href="`/clients/${c.slug}/`" class="cs-item">
            <img v-if="c.logo" :src="c.logo" :alt="`${c.name} 官方图标`" />
            <div>
              <strong>{{ c.shortName }}</strong>
              <small>{{ c.kernel }}</small>
              <span class="cdl-badge" :class="c.status === '活跃维护' ? 'cdl-badge--verified' : c.status === '付费应用' ? 'cdl-badge--blue' : 'cdl-badge--pending'">
                {{ c.status }}
              </span>
            </div>
          </a>
        </div>
      </div>
    </div>

    <div class="cs-extra">
      <span class="cs-extra__label">补充工具：</span>
      <a v-for="t in EXTRA_TOOLS" :key="t.name" :href="t.url" target="_blank" rel="noopener noreferrer" class="cs-extra__pill">
        <img :src="t.logo" :alt="t.name" />
        {{ t.name }} ↗
      </a>
    </div>
  </section>
</template>

<style scoped>
.cs-shelves {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.cs-shelf {
  border-bottom: 1.5px solid var(--cdl-line);
  padding-bottom: 22px;
}

.cs-shelf__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px 16px;
  margin-bottom: 14px;
}

.cs-shelf__head h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 900;
}

.cs-shelf__head span {
  font-size: 12px;
  color: var(--cdl-muted);
}

.cs-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 28px;
}

.cs-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 0;
  min-width: 210px;
  text-decoration: none !important;
  color: inherit !important;
}

.cs-item:hover strong {
  color: var(--cdl-blue);
}

.cs-item img {
  width: 48px;
  height: 48px;
  object-fit: contain;
  background: #ffffff;
  border: 1.5px solid var(--cdl-line);
  border-radius: 12px;
  padding: 4px;
  flex-shrink: 0;
}

.cs-item strong {
  display: block;
  font-size: 15px;
  font-weight: 800;
}

.cs-item small {
  display: block;
  font-size: 11px;
  color: var(--cdl-muted);
  margin: 1px 0 4px;
}

.cs-extra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 16px;
  font-size: 13px;
}

.cs-extra__label {
  font-weight: 800;
  color: var(--cdl-muted);
}

.cs-extra__pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  background: var(--cdl-warm);
  border-radius: 999px;
  text-decoration: none !important;
  color: var(--cdl-ink) !important;
  font-weight: 700;
  font-size: 12px;
}

.cs-extra__pill img {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  object-fit: contain;
}
</style>
