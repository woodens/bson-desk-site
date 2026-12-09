import { defineConfig } from 'vitepress'

const base = '/bson-desk-site/'
const client = 'https://github.com/woodens/bson-desk'
const site = `${client}-site`

const routes = {
  features: '/features', download: '/download', guide: '/guide/',
  install: '/guide/install', connections: '/guide/connections', query: '/guide/query',
  editing: '/guide/editing', transfer: '/guide/import-export', shortcuts: '/guide/shortcuts',
  security: '/security', privacy: '/privacy', roadmap: '/roadmap',
  changelog: '/changelog', contributing: '/contributing',
}

const locales = {
  en: {
    features: 'Features', download: 'Download', guide: 'Quick start',
    install: 'Build and install', connections: 'Connections', query: 'Browse and query',
    editing: 'Edit documents', transfer: 'Import and export', shortcuts: 'Shortcuts',
    security: 'Credentials and security', privacy: 'Privacy', roadmap: 'Roadmap',
    changelog: 'Changelog', contributing: 'Contributing', project: 'Project',
  },
  zh: {
    features: '功能', download: '下载', guide: '快速开始',
    install: '从源码构建', connections: '连接 MongoDB', query: '浏览和查询',
    editing: '编辑文档', transfer: '导入与导出', shortcuts: '快捷键',
    security: '凭据与安全', privacy: '隐私', roadmap: '路线图',
    changelog: '更新日志', contributing: '参与贡献', project: '项目',
  },
}

function navigation(language: keyof typeof locales) {
  const labels = locales[language]
  const prefix = language === 'zh' ? '/zh' : ''
  const item = (key: keyof typeof routes) => ({ text: labels[key], link: prefix + routes[key] })
  const project = ['security', 'privacy', 'roadmap', 'changelog', 'contributing'] as const

  return {
    nav: [item('features'), item('download'), item('guide'), { text: labels.project, items: project.map(item) }],
    sidebar: [
      { text: labels.guide, items: (['guide', 'install', 'connections', 'query', 'editing', 'transfer', 'shortcuts'] as const).map(item) },
      { text: labels.project, items: [item('features'), item('download'), ...project.map(item)] },
    ],
  }
}

export default defineConfig({
  title: 'BSON Desk',
  base,
  srcExclude: ['research/**'],
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}images/brand-mark.svg` }]],
  themeConfig: {
    logo: '/images/brand-mark.svg',
    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详细结果', resetButtonTitle: '清除搜索',
                backButtonTitle: '关闭搜索', noResultsText: '未找到结果：',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
              },
            },
          },
        },
      },
    },
    socialLinks: [{ icon: 'github', link: client }],
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      description: 'An open-source desktop workbench for MongoDB.',
      themeConfig: {
        ...navigation('en'),
        footer: {
          message: `Open source under the <a href="${client}/blob/main/LICENSE">Apache-2.0 license</a>.`,
          copyright: `BSON Desk Contributors · <a href="${site}">Website source</a>`,
        },
      },
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      description: '现代、轻量、开源的 MongoDB 桌面客户端。',
      themeConfig: {
        ...navigation('zh'),
        outline: { label: '本页内容' },
        docFooter: { prev: '上一页', next: '下一页' },
        darkModeSwitchLabel: '外观',
        langMenuLabel: '切换语言',
        returnToTopLabel: '返回顶部',
        sidebarMenuLabel: '目录',
        skipToContentLabel: '跳至正文',
        footer: {
          message: `以 <a href="${client}/blob/main/LICENSE">Apache-2.0 许可证</a>开源。`,
          copyright: `BSON Desk 贡献者 · <a href="${site}">网站源码</a>`,
        },
      },
    },
  },
})
