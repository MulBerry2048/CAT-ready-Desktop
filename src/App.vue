<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getSettings, updateSettings } from './services/settings.js'
import { seedSample } from './services/bootstrap.js'

const route = useRoute()

onMounted(() => seedSample())

const level = computed({
  get: () => getSettings().level,
  set: (v) => updateSettings({ level: v })
})

const links = [
  { to: '/dashboard', label: '看板' },
  { to: '/words', label: '单词工作台' },
  { to: '/practice', label: '专项练习' },
  { to: '/exam', label: '模拟考试' },
  { to: '/mistakes', label: '错题本' },
  { to: '/settings', label: '设置' }
]
</script>

<template>
  <header class="topbar">
    <div class="brand">CAT-ready-Desktop</div>
    <nav class="nav">
      <RouterLink v-for="l in links" :key="l.to" :to="l.to" :class="{ active: route.path === l.to }">
        {{ l.label }}
      </RouterLink>
    </nav>
    <label class="level-switch">
      <select v-model="level">
        <option value="CET4">CET-4</option>
        <option value="CET6">CET-6</option>
      </select>
    </label>
  </header>
  <main class="content">
    <RouterView />
  </main>
</template>
