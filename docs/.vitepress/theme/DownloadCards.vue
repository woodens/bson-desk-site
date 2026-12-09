<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { lang } = useData()
const zh = computed(() => lang.value === 'zh-CN')
const install = computed(() => withBase(`${zh.value ? '/zh' : ''}/guide/install.html`))
const platforms = ['macOS', 'Windows', 'Linux']
</script>

<template>
  <ul class="desk-platforms">
    <li v-for="platform in platforms" :key="platform">
      <strong>{{ platform }}</strong>
      <span>{{ zh ? '暂无官方安装包' : 'No official package' }}</span>
      <a :href="`${install}#${platform.toLowerCase()}`">{{ zh ? '构建要求' : 'Build requirements' }}</a>
    </li>
  </ul>
</template>

<style scoped>
.vp-doc .desk-platforms {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  padding: 0;
  list-style: none;
}

.vp-doc .desk-platforms li {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin: 0;
  padding: 12px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}

.desk-platforms span { color: var(--vp-c-text-2); font-size: 0.875rem; }

@media (max-width: 540px) {
  .vp-doc .desk-platforms { grid-template-columns: 1fr; }
}
</style>
