<script setup>
import { ref, computed } from 'vue'
import { scoreObjective } from '../services/scoring.js'

const props = defineProps({
  question: Object,
  reveal: { type: Boolean, default: false }
})
const emit = defineEmits(['answered'])

const chosen = ref('')
const draft = ref('')
const answered = ref(false)

const result = computed(() => scoreObjective(props.question, chosen.value))

function onChoose(opt) {
  chosen.value = opt
  if (props.question.type !== 'objective') return
  const res = scoreObjective(props.question, opt)
  answered.value = true
  emit('answered', {
    questionId: props.question.id,
    section: props.question.section,
    type: props.question.type,
    userAnswer: opt,
    correct: res.correct
  })
}

function optionClass(opt) {
  if (!answered.value || props.question.type !== 'objective') return ''
  if (opt === props.question.answer) return 'correct'
  if (opt === chosen.value) return 'wrong'
  return ''
}
</script>

<template>
  <div class="card question-card">
    <div v-if="question.transcript" class="passage">{{ question.transcript }}</div>
    <div v-if="question.passage" class="passage">{{ question.passage }}</div>
    <p class="stem">{{ question.stem }}</p>

    <div v-if="question.options && question.options.length" class="options">
      <label
        v-for="opt in question.options"
        :key="opt"
        class="option"
        :class="optionClass(opt)"
      >
        <input type="radio" :name="question.id" :value="opt" :checked="chosen === opt" @change="onChoose(opt)" />
        <span>{{ opt }}</span>
      </label>
    </div>

    <div v-if="question.type === 'subjective'" class="subjective">
      <textarea v-model="draft" rows="3" placeholder="输入你的作答（主观题，自评 + 参考对照）"></textarea>
    </div>

    <div v-if="reveal" class="analysis">
      <div v-if="question.answer" class="ans">参考答案：{{ question.answer }}</div>
      <div v-if="question.reference" class="ans">参考译文 / 范文：{{ question.reference }}</div>
      <div v-if="question.analysis">解析：{{ question.analysis }}</div>
      <div class="muted">来源：{{ question.source }}<span v-if="question.sourceNote"> · {{ question.sourceNote }}</span></div>
    </div>
  </div>
</template>
