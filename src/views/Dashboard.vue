<script setup>
import { ref, onMounted } from 'vue'
import StatCard from '../components/StatCard.vue'
import { dashboardStats } from '../services/dashboard.js'

const stats = ref({})
onMounted(() => {
  stats.value = dashboardStats()
})

const sectionLabels = { listening: '听力', reading: '阅读', translation: '翻译', writing: '写作' }

function formatTime(ts) {
  if (!ts) return '-'
  const d = new Date(ts)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day} ${hh}:${mm}`
}

const bySectionEntries = () => Object.entries(stats.value.bySection || {})
</script>

<template>
  <h2>数据看板</h2>
  <div class="grid">
    <StatCard title="答题总数" :value="stats.answerCount ?? 0" />
    <StatCard title="客观题正确率" :value="Math.round((stats.accuracy ?? 0) * 100) + '%'" />
    <StatCard title="已学词 / 词表" :value="`${stats.wordReviewed ?? 0} / ${stats.wordTotal ?? 0}`" />
    <StatCard title="待复习错题" :value="stats.mistakeCount ?? 0" />
    <StatCard title="距考试（天）" :value="stats.countdown ?? '未设置'" />
    <StatCard title="连续打卡" :value="`${stats.streak ?? 0} 天`" />
  </div>

  <div class="two-col" style="margin-top: 20px">
    <div class="card">
      <h3>分板块正确率</h3>
      <div v-if="bySectionEntries().length">
        <div v-for="[key, b] in bySectionEntries()" :key="key" class="bar-row">
          <div class="bar-head">
            <span>{{ sectionLabels[key] || key }}</span>
            <span>{{ b.correct }}/{{ b.total }} · {{ Math.round(b.accuracy * 100) }}%</span>
          </div>
          <div class="bar-track"><div class="bar-fill" :style="{ width: Math.round(b.accuracy * 100) + '%' }"></div></div>
        </div>
      </div>
      <p v-else class="muted">完成客观题作答后，这里会显示各板块正确率。</p>
    </div>

    <div class="card">
      <h3>最近作答</h3>
      <table class="table">
        <thead><tr><th>时间</th><th>板块</th><th>结果</th></tr></thead>
        <tbody>
          <tr v-for="a in stats.recentAnswers ?? []" :key="a.id">
            <td>{{ formatTime(a.answeredAt) }}</td>
            <td>{{ sectionLabels[a.section] || a.section }}</td>
            <td :class="a.correct ? 'ok' : 'bad'">{{ a.correct ? '正确' : '错误' }}</td>
          </tr>
        </tbody>
      </table>
      <p v-if="!(stats.recentAnswers ?? []).length" class="muted">暂无作答记录。</p>
    </div>
  </div>

  <p class="muted" style="margin-top: 16px">看板仅呈现本地过程指标，不设硬性达标目标；口径可在设置中调整。</p>
</template>
