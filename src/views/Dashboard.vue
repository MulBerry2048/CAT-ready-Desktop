<script setup>
import { ref, onMounted } from 'vue'
import StatCard from '../components/StatCard.vue'
import { dashboardStats } from '../services/dashboard.js'

const stats = ref({})
onMounted(() => {
  stats.value = dashboardStats()
})
</script>

<template>
  <h2>数据看板</h2>
  <div class="grid">
    <StatCard title="答题总数" :value="stats.answerCount ?? 0" />
    <StatCard title="客观题正确率" :value="Math.round((stats.accuracy ?? 0) * 100) + '%'" />
    <StatCard title="已学词 / 词表" :value="`${stats.wordReviewed ?? 0} / ${stats.wordTotal ?? 0}`" />
    <StatCard title="待复习错题" :value="stats.mistakeCount ?? 0" />
    <StatCard title="距考试（天）" :value="stats.countdown ?? '未设置'" />
  </div>
  <p class="muted">看板仅呈现本地过程指标，不设硬性达标目标；口径可在设置中调整。</p>
</template>
