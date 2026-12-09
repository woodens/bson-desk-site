<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { lang } = useData()
const zh = computed(() => lang.value === 'zh-CN')
const path = (route) => withBase(`${zh.value ? '/zh' : ''}${route}`)
const copy = computed(() => zh.value ? {
  status: '开源项目 · Alpha',
  tagline: '现代、轻量、开源的 MongoDB 桌面客户端。',
  download: '下载与安装', guide: '快速开始',
  alt: 'BSON Desk 中文工作台：左侧为连接与集合，中间为文档网格，右侧为树形检查器。',
  caption: '开发中的 BSON Desk 工作台 · 示例数据',
  heading: '日常 MongoDB 工作台', all: '查看功能',
  features: [
    ['浏览集合', '在对象树中切换数据库与集合，用网格、树形和 JSON 视图检查文档。'],
    ['按条件查找', '用筛选、排序和投影缩小结果范围；开发版还可恢复最近成功的查询。'],
    ['编辑单条文档', '用扩展 JSON 保留 BSON 类型。开发版支持插入、复制与确认后删除单条文档。'],
  ],
} : {
  status: 'Open source · Alpha',
  tagline: 'A modern, open-source MongoDB desktop client.',
  download: 'Download & install', guide: 'Quick start',
  alt: 'BSON Desk in Chinese, showing the collection tree, document grid, and document inspector.',
  caption: 'BSON Desk development build · Sample data',
  heading: 'A workbench for everyday MongoDB', all: 'Explore features',
  features: [
    ['Browse collections', 'Move between databases and collections, then inspect documents in grid, tree, or JSON views.'],
    ['Find the right records', 'Narrow results with filter, sort, and projection. The development build adds recent query history.'],
    ['Edit one document at a time', 'Keep BSON types with Extended JSON. The development build adds insert, duplicate, and confirmed deletion.'],
  ],
})
</script>

<template>
  <div class="desk-home">
    <section class="desk-hero" aria-labelledby="desk-title">
      <p class="desk-status">{{ copy.status }}</p>
      <h1 id="desk-title">BSON Desk</h1>
      <p class="desk-tagline">{{ copy.tagline }}</p>
      <div class="desk-actions">
        <a class="desk-button primary" :href="path('/download.html')">{{ copy.download }}</a>
        <a class="desk-button" :href="path('/guide/')">{{ copy.guide }}</a>
        <a class="desk-button" href="https://github.com/woodens/bson-desk">GitHub</a>
      </div>
      <figure class="desk-product">
        <a :href="withBase('/images/workbench.png')" :aria-label="copy.alt">
          <img :src="withBase('/images/workbench.png')" :alt="copy.alt" width="1280" height="720" fetchpriority="high">
        </a>
        <figcaption>{{ copy.caption }}</figcaption>
      </figure>
    </section>
    <section class="desk-features" aria-labelledby="desk-features-title">
      <div class="desk-section-label">
        <h2 id="desk-features-title">{{ copy.heading }}</h2>
        <a :href="path('/features.html')">{{ copy.all }}</a>
      </div>
      <div class="desk-feature-list">
        <article v-for="[title, description] in copy.features" :key="title">
          <h3>{{ title }}</h3>
          <p>{{ description }}</p>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.desk-hero {
  padding: 30px 24px 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--desk-hero);
  text-align: center;
}

.desk-status {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 4px;
  background: var(--desk-green-bg);
  color: var(--desk-green);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.4;
}

.desk-hero h1 {
  margin-top: 8px;
  font-size: 3.5rem;
  line-height: 1.08;
  font-weight: 750;
}

.desk-tagline {
  margin: 8px auto 0;
  color: var(--vp-c-text-2);
  font-size: 1.125rem;
  line-height: 1.5;
}

.desk-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
}

.desk-product {
  width: min(100%, 860px, max(540px, calc((100svh - 400px) * 1.7778)));
  margin: 22px auto 0;
}

.desk-product a {
  display: block;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
  background: var(--vp-c-bg);
  box-shadow: 0 12px 32px rgb(23 33 49 / 12%);
}

.desk-product img {
  display: block;
  width: 100%;
  height: auto;
}

.desk-product figcaption {
  margin-top: 8px;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
}

.desk-features {
  max-width: 1064px;
  margin: 0 auto;
  padding: 26px 24px 56px;
}

.desk-section-label {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 24px;
}

.desk-section-label h2 { font-size: 1.5rem; line-height: 1.3; font-weight: 700; }
.desk-section-label a { color: var(--vp-c-brand-1); text-decoration: underline; text-underline-offset: 3px; }

.desk-feature-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: 20px;
}

.desk-feature-list article { border-top: 1px solid var(--vp-c-divider); padding-top: 12px; }
.desk-feature-list h3 { font-size: 1.0625rem; font-weight: 650; }
.desk-feature-list p { margin-top: 5px; color: var(--vp-c-text-2); line-height: 1.6; }

@media (max-width: 640px) {
  .desk-hero { padding: 26px 16px 14px; }
  .desk-hero h1 { font-size: 2.65rem; }
  .desk-product { margin-top: 18px; }
  .desk-features { padding: 22px 16px 36px; }
  .desk-feature-list { grid-template-columns: 1fr; gap: 14px; }
}
</style>
