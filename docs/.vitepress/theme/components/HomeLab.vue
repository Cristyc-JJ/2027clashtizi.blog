<script setup lang="ts">
import { DISCLOSURE_TEXT } from '../../../../src/data/site'
import HeroEditorial from './HeroEditorial.vue'
import RankingFeature from './RankingFeature.vue'
import TutorialFlow from './TutorialFlow.vue'
import KnowledgeEditorial from './KnowledgeEditorial.vue'
import ClientShowcase from './ClientShowcase.vue'
import ToolLogoGrid from './ToolLogoGrid.vue'
import DiagnosticNavigator from './DiagnosticNavigator.vue'
import FAQDirectory from './FAQDirectory.vue'
import ArticleFeature from './ArticleFeature.vue'
</script>

<template>
  <div class="cdl-home">
    <!-- 模块01：大型非对称品牌首屏 -->
    <HeroEditorial />

    <!-- 模块02：年度 Clash 机场推荐（#1 大型专题 + #2-4 纵向排行 + #5-12 账本） -->
    <RankingFeature />

    <!-- 模块03：四个大型手绘使用场景 -->
    <TutorialFlow />

    <!-- 模块04：杂志目录式知识中心 -->
    <KnowledgeEditorial />

    <!-- 模块05：软件陈列馆风格客户端中心 -->
    <ClientShowcase />

    <!-- 模块06：工具实验室 AI 与流媒体 Logo 矩阵 -->
    <ToolLogoGrid />

    <!-- 模块07：问题诊断式故障排查中心 -->
    <DiagnosticNavigator />

    <!-- 模块08：分类目录式 FAQ -->
    <FAQDirectory />

    <!-- 模块09：编辑杂志式最新与深度文章 -->
    <ArticleFeature />

    <!-- 模块10：独立第三方与商业披露 -->
    <section class="cdl-band">
      <div class="cdl-dashed">
        <span class="cdl-ed-kicker">DISCLOSURE &amp; ABOUT</span>
        <h2 style="margin:6px 0 8px;font-size:18px;font-weight:900;">独立第三方声明与商业披露</h2>
        <p style="margin:0;font-size:13px;line-height:1.8;color:var(--cdl-muted);">{{ DISCLOSURE_TEXT }}</p>
      </div>
    </section>
  </div>
</template>
