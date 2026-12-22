import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'

import HomeLab from './components/HomeLab.vue'
import HeroEditorial from './components/HeroEditorial.vue'
import RankingFeature from './components/RankingFeature.vue'
import RankingLeaderboard from './components/RankingLeaderboard.vue'
import TutorialFlow from './components/TutorialFlow.vue'
import KnowledgeEditorial from './components/KnowledgeEditorial.vue'
import ClientShowcase from './components/ClientShowcase.vue'
import ToolLogoGrid from './components/ToolLogoGrid.vue'
import DiagnosticNavigator from './components/DiagnosticNavigator.vue'
import FAQDirectory from './components/FAQDirectory.vue'
import ArticleFeature from './components/ArticleFeature.vue'

import AirportRanking from './components/AirportRanking.vue'
import AirportProfile from './components/AirportProfile.vue'
import BrandArchiveDirectory from './components/BrandArchiveDirectory.vue'
import ClientMatrix from './components/ClientMatrix.vue'
import AiMatrix from './components/AiMatrix.vue'
import FaqHub from './components/FaqHub.vue'
import PagefindSearch from './components/PagefindSearch.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeLab', HomeLab)
    app.component('HeroEditorial', HeroEditorial)
    app.component('RankingFeature', RankingFeature)
    app.component('RankingLeaderboard', RankingLeaderboard)
    app.component('TutorialFlow', TutorialFlow)
    app.component('KnowledgeEditorial', KnowledgeEditorial)
    app.component('ClientShowcase', ClientShowcase)
    app.component('ToolLogoGrid', ToolLogoGrid)
    app.component('DiagnosticNavigator', DiagnosticNavigator)
    app.component('FAQDirectory', FAQDirectory)
    app.component('ArticleFeature', ArticleFeature)

    app.component('AirportRanking', AirportRanking)
    app.component('AirportProfile', AirportProfile)
    app.component('BrandArchiveDirectory', BrandArchiveDirectory)
    app.component('ClientMatrix', ClientMatrix)
    app.component('AiMatrix', AiMatrix)
    app.component('FaqHub', FaqHub)
    app.component('PagefindSearch', PagefindSearch)
  },
} satisfies Theme
