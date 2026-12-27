<script setup>
import { ref, onMounted } from 'vue'
import QuestionCard from '../components/QuestionCard.vue'
import { listQuestions } from '../services/questions.js'
import { recordAnswer } from '../data/store.js'

const section = ref('reading')
const questions = ref([])
const reveal = ref(false)

function refresh() {
  questions.value = listQuestions({ section: section.value })
}

onMounted(refresh)

function chooseSection(s) {
  section.value = s
  reveal.value = false
  refresh()
}

function onAnswer(payload) {
  recordAnswer(payload)
}

const sections = [
  { key: 'listening', label: '听力' },
  { key: 'reading', label: '阅读' },
  { key: 'translation', label: '翻译' },
  { key: 'writing', label: '写作' }
]
</script>

<template>
  <h2>专项练习</h2>
  <div class="row">
    <button v-for="s in sections" :key="s.key" :class="{ primary: section === s.key }" @click="chooseSection(s.key)">
      {{ s.label }}
    </button>
    <button @click="reveal = !reveal"> {{ reveal ? '隐藏解析' : '显示解析' }}</button>
  </div>
  <div style="margin-top: 16px">
    <QuestionCard
      v-for="q in questions"
      :key="q.id"
      :question="q"
      :reveal="reveal"
      @answered="onAnswer"
    />
    <p v-if="!questions.length" class="muted">该板块暂无题目，可在设置 / 材料管理中导入。</p>
  </div>
</template>
