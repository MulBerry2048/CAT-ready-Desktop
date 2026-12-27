<script setup>
import { ref } from 'vue'

const props = defineProps({ question: Object, reveal: { type: Boolean, default: false } })
const chosen = ref('')
</script>

<template>
  <div class="card">
    <p>{{ question.stem }}</p>
    <div v-if="question.options && question.options.length" class="row">
      <label v-for="opt in question.options" :key="opt">
        <input type="radio" :name="question.id" :value="opt" v-model="chosen" /> {{ opt }}
      </label>
    </div>
    <div v-if="question.type === 'subjective'">
      <textarea rows="3" placeholder="输入你的作答（主观题，自评 + 参考对照）"></textarea>
    </div>
    <div v-if="reveal" class="muted">
      <div>参考答案：{{ question.answer || question.reference }}</div>
      <div v-if="question.analysis">解析：{{ question.analysis }}</div>
      <div>来源：{{ question.source }}<span v-if="question.sourceNote"> · {{ question.sourceNote }}</span></div>
    </div>
  </div>
</template>
