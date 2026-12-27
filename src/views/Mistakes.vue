<script setup>
import { ref, onMounted } from 'vue'
import QuestionCard from '../components/QuestionCard.vue'
import { listMistakes, markReviewed } from '../services/mistakes.js'

const mistakes = ref([])
function refresh() {
  mistakes.value = listMistakes()
}
onMounted(refresh)
</script>

<template>
  <h2>错题本</h2>
  <div v-for="q in mistakes" :key="q.id" class="card">
    <QuestionCard :question="q" reveal />
    <button @click="markReviewed(q.id); refresh()">掌握，移出错题本</button>
  </div>
  <p v-if="!mistakes.length" class="muted">暂无错题，继续保持。</p>
</template>
