<script setup>
import { ref, computed, onMounted } from 'vue'
import Timer from '../components/Timer.vue'
import QuestionCard from '../components/QuestionCard.vue'
import { buildPaper, recordPaperAnswer, summarizePaper } from '../services/exam.js'

const paper = ref([])
const result = ref(null)
const timer = ref(null)

const sectionOrder = ['listening', 'reading', 'translation', 'writing']
const sectionLabels = { listening: '听力', reading: '阅读', translation: '翻译', writing: '写作' }

const grouped = computed(() => {
  const map = {}
  for (const q of paper.value) {
    ;(map[q.section] ||= []).push(q)
  }
  return sectionOrder
    .filter((s) => map[s])
    .map((s) => ({ key: s, label: sectionLabels[s], items: map[s] }))
})

onMounted(() => {
  paper.value = buildPaper()
  timer.value?.start()
})

function onAnswer(payload) {
  recordPaperAnswer(payload)
}

function submit() {
  result.value = summarizePaper(paper.value)
  timer.value?.stop()
}
</script>

<template>
  <h2>模拟考试</h2>
  <div class="card row">
    <Timer ref="timer" />
    <button class="primary" @click="submit">交卷</button>
  </div>

  <div v-if="result" class="card">
    <h3>成绩汇总（客观题自动判分，主观题对照范文自评）</h3>
    <p>客观题 {{ result.correctCount }} / {{ result.objectiveCount }} 正确，全卷 {{ result.total }} 题。</p>
    <table class="table">
      <thead><tr><th>板块</th><th>客观题</th><th>正确</th><th>主观题</th></tr></thead>
      <tbody>
        <tr v-for="(b, key) in result.bySection" :key="key">
          <td>{{ sectionLabels[key] || key }}</td>
          <td>{{ b.total }}</td>
          <td>{{ b.correct }}</td>
          <td>{{ b.subjective }}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div v-for="g in grouped" :key="g.key">
    <h3 class="section-title">{{ g.label }}</h3>
    <QuestionCard
      v-for="q in g.items"
      :key="q.id"
      :question="q"
      :reveal="Boolean(result)"
      @answered="onAnswer"
    />
  </div>
  <p v-if="!paper.length" class="muted">暂无整套试卷，可导入题目后再模考。</p>
</template>
