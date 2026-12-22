import { defineConfig } from 'vitepress'
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, LOGO_PATH, FAVICON_PATH, NAV_ITEMS, DISCLOSURE_TEXT } from '../../src/data/site'
import { AIRPORTS } from '../../src/data/airports'
import { CLIENTS } from '../../src/data/clients'

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: ':title｜2027 Clash 梯子推荐指南',
  description: SITE_DESCRIPTION,
  lastUpdated: true,
  cleanUrls: false,
  ignoreDeadLinks: false,

  sitemap: {
    hostname: SITE_URL,
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: FAVICON_PATH }],
    ['link', { rel: 'apple-touch-icon', href: LOGO_PATH }],
    ['meta', { name: 'theme-color', content: '#1F56A6' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:image', content: `${SITE_URL}${LOGO_PATH}` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:image', content: `${SITE_URL}${LOGO_PATH}` }],
  ],

  transformHead({ pageData }) {
    const relativePath = pageData.relativePath
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '.html')
    const canonical = `${SITE_URL}/${relativePath}`.replace(/\/+/g, '/').replace('https:/', 'https://')
    const title = pageData.frontmatter.title || pageData.title || SITE_NAME
    const description = pageData.frontmatter.description || pageData.description || SITE_DESCRIPTION
    const head: [string, Record<string, string>][] = [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    ]

    const isHome = pageData.relativePath === 'index.md'
    const jsonLd: Record<string, unknown>[] = []

    if (isHome) {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: 'zh-CN',
      })
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}${LOGO_PATH}`,
      })
    } else {
      const segments = relativePath.split('/').filter(Boolean)
      const items = [{ '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }]
      segments.forEach((seg, idx) => {
        const subUrl = `${SITE_URL}/${segments.slice(0, idx + 1).join('/')}/`
        items.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segments.length - 1 ? title : seg,
          item: subUrl,
        })
      })
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items,
      })

      const isTech = pageData.relativePath.startsWith('guide/') || pageData.relativePath.startsWith('knowledge/')
      const isClientDetail = pageData.relativePath.startsWith('clients/') && pageData.relativePath !== 'clients/index.md'
      const isRanking = pageData.relativePath === 'clash-airport-ranking/index.md'

      if (isTech) {
        jsonLd.push({
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: title,
          description,
          url: canonical,
          inLanguage: 'zh-CN',
          dateModified: '2026-12-22',
          author: { '@type': 'Organization', name: SITE_NAME },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: { '@type': 'ImageObject', url: `${SITE_URL}${LOGO_PATH}` },
          },
        })
      } else if (isClientDetail) {
        jsonLd.push({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: title.replace(/\s*下载与使用教程.*$/, ''),
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'Windows, macOS, Android, iOS, Linux',
          url: canonical,
          description,
        })
      } else if (isRanking) {
        jsonLd.push({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: title,
          numberOfItems: AIRPORTS.length,
          itemListElement: AIRPORTS.map((a) => ({
            '@type': 'ListItem',
            position: a.rank,
            name: a.enName ? `${a.name} ${a.enName}` : a.name,
            url: `${SITE_URL}${a.reviewPath}`,
          })),
        })
      } else {
        jsonLd.push({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description,
          url: canonical,
          inLanguage: 'zh-CN',
          dateModified: '2026-12-22',
          author: { '@type': 'Organization', name: SITE_NAME },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            logo: { '@type': 'ImageObject', url: `${SITE_URL}${LOGO_PATH}` },
          },
        })
      }
    }

    for (const schema of jsonLd) {
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema)] as unknown as [string, Record<string, string>])
    }
    return head
  },

  themeConfig: {
    logo: { src: LOGO_PATH, alt: 'Clash 官方项目图标（第三方指南识别）' },
    siteTitle: '2027 Clash 梯子推荐指南',
    nav: NAV_ITEMS,
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '最近核验与更新',
      formatOptions: { dateStyle: 'short' },
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '栏目目录',
    darkModeSwitchLabel: '外观',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索教程与机场',
            buttonAriaLabel: '搜索教程与机场',
          },
          modal: {
            noResultsText: '未找到相关内容，可前往全站搜索页试试',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    sidebar: {
      '/clash-airport-ranking/': [
        {
          text: '2027 Clash 机场推荐',
          items: [
            { text: '12家机场总榜单与对比', link: '/clash-airport-ranking/' },
            { text: '主推：边缘节点 EdgeNova 专题', link: '/clash-airport-ranking/edgenova/' },
            { text: '全部12家品牌档案', link: '/brands/' },
          ],
        },
        {
          text: '延伸阅读',
          items: [
            { text: '如何挑选 Clash 机场', link: '/knowledge/selection/how-to-choose-clash-airport/' },
            { text: '套餐价格与流量倍率怎么比', link: '/knowledge/selection/plan-and-multiplier/' },
            { text: '月付与年付怎么选', link: '/knowledge/selection/monthly-vs-yearly/' },
          ],
        },
      ],
      '/brands/': [
        {
          text: '12家机场品牌档案',
          items: [
            { text: '品牌档案总览', link: '/brands/' },
            ...AIRPORTS.map((a) => ({
              text: `${String(a.rank).padStart(2, '0')} ${a.name}${a.isCommercialTop ? '（主推）' : ''}`,
              link: a.reviewPath,
            })),
          ],
        },
      ],
      '/clients/': [
        {
          text: 'Clash 与全平台客户端',
          items: [
            { text: '客户端下载中心总览', link: '/clients/' },
            ...CLIENTS.map((c) => ({
              text: c.shortName,
              link: `/clients/${c.slug}/`,
            })),
            { text: '更多实用工具（FlClash/ClashMi等）', link: '/tools/' },
          ],
        },
      ],
      '/knowledge/': [
        {
          text: '知识中心总览',
          items: [{ text: '全部教程索引', link: '/knowledge/' }],
        },
        {
          text: 'A. Clash 基础知识',
          collapsed: false,
          items: [
            { text: 'Clash 是什么与内核演进', link: '/knowledge/basics/what-is-clash/' },
            { text: 'Clash 与 Clash Verge Rev 区别', link: '/knowledge/basics/clash-vs-verge-rev/' },
            { text: 'Clash 订阅与配置文件是什么', link: '/knowledge/basics/subscription-and-yaml/' },
          ],
        },
        {
          text: 'B. 安装与部署教程',
          collapsed: false,
          items: [
            { text: 'Windows 安装 Clash Verge Rev', link: '/knowledge/install/windows-clash-verge-rev/' },
            { text: 'macOS 安装与权限设置', link: '/knowledge/install/macos-clash-setup/' },
            { text: 'Android 与 iOS 客户端选择', link: '/knowledge/install/mobile-client-guide/' },
          ],
        },
        {
          text: 'C. 订阅导入与管理',
          collapsed: false,
          items: [
            { text: 'Clash 订阅导入与更新完整教程', link: '/knowledge/subscription/import-and-update/' },
            { text: '多订阅管理、备份与转换注意', link: '/knowledge/subscription/backup-and-convert/' },
          ],
        },
        {
          text: 'D. 规则模式与分流',
          collapsed: false,
          items: [
            { text: '规则 / 全局 / 直连模式与 DNS', link: '/knowledge/rules/modes-and-dns/' },
            { text: 'TUN 虚拟网卡与终端代理', link: '/knowledge/rules/tun-mode-guide/' },
          ],
        },
        {
          text: 'E. 故障排查手册',
          collapsed: false,
          items: [
            { text: '节点无法连接与超时排查', link: '/knowledge/troubleshooting/connection-failed/' },
            { text: '订阅更新失败与 YAML 报错', link: '/knowledge/troubleshooting/subscription-error/' },
          ],
        },
        {
          text: 'F. Clash 机场选购',
          collapsed: false,
          items: [
            { text: 'Clash 机场怎么选择（避坑清单）', link: '/knowledge/selection/how-to-choose-clash-airport/' },
            { text: '套餐价格与流量倍率怎么比', link: '/knowledge/selection/plan-and-multiplier/' },
            { text: '月付与年付区别与首次购买建议', link: '/knowledge/selection/monthly-vs-yearly/' },
          ],
        },
      ],
      '/ai/': [
        {
          text: 'AI 与流媒体中心',
          items: [
            { text: 'AI 工具库与网络指引', link: '/ai/' },
            { text: '实用客户端工具矩阵', link: '/tools/' },
            { text: 'ChatGPT / Claude / Gemini 分流建议', link: '/ai/network-guide/' },
          ],
        },
      ],
      '/tools/': [
        {
          text: '工具与下载',
          items: [
            { text: '实用客户端工具矩阵', link: '/tools/' },
            { text: 'Clash 客户端独立专页', link: '/clients/' },
            { text: 'AI 工具与流媒体中心', link: '/ai/' },
          ],
        },
      ],
      '/faq/': [
        {
          text: 'FAQ 静态分类中心（115题）',
          items: [
            { text: 'FAQ 总览与检索', link: '/faq/' },
            { text: '安装与客户端 FAQ（20题）', link: '/faq/install/' },
            { text: '订阅与导入 FAQ（25题）', link: '/faq/subscription/' },
            { text: '配置、规则与 DNS FAQ（25题）', link: '/faq/configuration/' },
            { text: '节点与连接故障 FAQ（25题）', link: '/faq/connection/' },
            { text: '基础与跨平台兼容 FAQ（20题）', link: '/faq/platform/' },
            { text: '全站搜索（Pagefind）', link: '/search/' },
          ],
        },
      ],
      '/guide/': [
        {
          text: 'Clash 50篇实战专题库',
          items: [
            { text: '50篇完整索引', link: '/guide/' },
            { text: '返回知识中心', link: '/knowledge/' },
            { text: 'FAQ 分类中心（115题）', link: '/faq/' },
            { text: '2027 Clash 机场推荐榜', link: '/clash-airport-ranking/' },
          ],
        },
      ],
    },
    footer: {
      message: `${DISCLOSURE_TEXT}<br/><a href="/clash-airport-ranking/">2027 Clash机场推荐</a> · <a href="/brands/">12家品牌档案</a> · <a href="/clients/">客户端下载</a> · <a href="/knowledge/">知识中心</a> · <a href="/faq/">FAQ</a> · <a href="/search/">全站搜索</a> · <a href="/about/">关于与披露</a>`,
      copyright: '© 2027 2027clashtizi.blog｜独立第三方 Clash 教程与机场资料整理平台',
    },
  },
})
