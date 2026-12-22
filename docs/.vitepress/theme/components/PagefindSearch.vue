<script setup lang="ts">
import { onMounted, ref } from 'vue'

const ready = ref(false)
const unavailable = ref(false)

onMounted(async () => {
  try {
    const css = document.createElement('link')
    css.rel = 'stylesheet'
    css.href = '/pagefind/pagefind-ui.css'
    document.head.appendChild(css)

    const script = document.createElement('script')
    script.src = '/pagefind/pagefind-ui.js'
    script.onload = () => {
      // @ts-expect-error PagefindUI injected globally by built bundle
      if (window.PagefindUI) {
        // @ts-expect-error PagefindUI constructor
        new window.PagefindUI({
          element: '#pagefind-search-container',
          showSubResults: true,
          translations: {
            placeholder: '搜索机场品牌、客户端、订阅教程、报错排障...',
            zero_results: '未找到与 [SEARCH_TERM] 相关的内容',
            many_results: '共找到 [COUNT] 条结果',
            one_result: '共找到 [COUNT] 条结果',
          },
        })
        ready.value = true
      } else {
        unavailable.value = true
      }
    }
    script.onerror = () => {
      unavailable.value = true
    }
    document.head.appendChild(script)
  } catch {
    unavailable.value = true
  }
})
</script>

<template>
  <div class="cdl-note" style="margin:20px 0;">
    <div id="pagefind-search-container"></div>
    <p v-if="unavailable" style="margin:8px 0 0;font-size:13px;color:var(--cdl-muted);">
      提示：Pagefind 全文索引会在生产构建（<code>npm run docs:build</code>）后生成。开发模式下可先使用右上角内置本地搜索框。
    </p>
  </div>
</template>
