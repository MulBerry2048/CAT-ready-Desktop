<script setup>
import { ref, onMounted } from 'vue'
import Timer from '../components/Timer.vue'
import QuestionCard from '../components/QuestionCard.vue'
import { buildPaper, submitAnswers } from '../services/exam.js'

const paper = ref([])
const answers = ref({})
const result = ref(null)
const timer = ref(null)

onMounted(() => {
  paper.value = buildPaper()
  timer.value?.start()
})

function submit() {
  result.value = submitAnswers(paper.value, answers.value)
  timer.value?.stop()
}

const objectiveCount = () => result.value?.filter((r) => r.type === 'objective').length ?? 0
const correctCount = () => result.value?.filter((r) => r.correct).length ?? 0
</script>

<template>
  <h2>模拟考试</h2>
  <div class="card row">
    <Timer ref="timer" />
    <button class="primary" @click="submit">交卷</button>
  </div>

  <div v-if="result" class="card">
    客观题 {{ correctCount() }} / {{ objectiveCount() }} 正确；主观题请对照范文自评。
  </div>

  <div>
    <QuestionCard v-for="q in paper" :key="q.id" :question="q" :reveal="Boolean(result)" />
    <p v-if="!paper.length" class="muted">暂无整套试卷，可导入题目后再模考。</p>
  </div>
</template>
