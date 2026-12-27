<script setup>
import { ref, onMounted } from 'vue'
import WordCard from '../components/WordCard.vue'
import { listWords, recordWordResult, importWords, removeWord } from '../services/words.js'
import { getToggle } from '../services/settings.js'
import { parseCsv, toCsv } from '../utils/csv.js'
import { uid } from '../utils/id.js'

const words = ref([])
const index = ref(0)
const spelling = ref('')

function refresh() {
  words.value = listWords()
  index.value = Math.min(index.value, Math.max(words.value.length - 1, 0))
}

onMounted(refresh)

function current() {
  return words.value[index.value]
}

function mark(correct) {
  const w = current()
  if (!w) return
  recordWordResult(w.id, correct)
  spelling.value = ''
  refresh()
}

function onImportFile(ev) {
  const file = ev.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    const rows = parseCsv(String(reader.result))
    const entries = rows.slice(1).map((r) => ({
      id: uid('w'),
      word: r[0],
      phonetic: r[1] || '',
      meaning: r[2] || '',
      example: r[3] || ''
    }))
    importWords(entries)
    refresh()
  }
  reader.readAsText(file)
}

function onExport() {
  const rows = [['word', 'phonetic', 'meaning', 'example'], ...words.value.map((w) => [w.word, w.phonetic, w.meaning, w.example])]
  const blob = new Blob([toCsv(rows)], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'wordbook.csv'
  a.click()
  URL.revokeObjectURL(url)
}

const spellingEnabled = getToggle('spelling')
</script>

<template>
  <h2>单词工作台</h2>
  <div class="row">
    <button @click="onExport">导出错词表 CSV</button>
    <label>导入词表 CSV<input type="file" accept=".csv,.txt" @change="onImportFile" /></label>
  </div>

  <div v-if="current()">
    <WordCard :word="current()" />
    <div v-if="spellingEnabled" class="row">
      <input v-model="spelling" placeholder="拼写单词" />
      <button @click="mark(spelling.trim().toLowerCase() === current().word.toLowerCase())">
        提交拼写
      </button>
    </div>
    <div class="row" style="margin-top: 12px">
      <button class="primary" @click="mark(true)">认识 / 答对</button>
      <button @click="mark(false)">不认识 / 答错</button>
      <button @click="removeWord(current().id); refresh()">移除</button>
    </div>
  </div>
  <p v-else class="muted">当前等级暂无词表，可导入 CSV 或等待内置示例加载。</p>
</template>
