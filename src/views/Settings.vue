<script setup>
import { ref, onMounted } from 'vue'
import ToggleSwitch from '../components/ToggleSwitch.vue'
import { getSettings, updateSettings, setToggle } from '../services/settings.js'
import { saveCredentials, clearCredentials, loadCredentials, hasCredentials } from '../security/credentialStore.js'
import { maskSecret } from '../security/mask.js'
import { exportData, importData, clearAll } from '../data/store.js'

const settings = ref({})
const ai = ref({ endpoint: '', model: '', apiKey: '', enabled: false })

const toggleGroups = [
  {
    title: '背词多元化',
    items: [
      ['wordCard', '卡片浏览'],
      ['spelling', '拼写练习'],
      ['aiSentence', 'AI 造句'],
      ['exampleMemorize', '例句记忆'],
      ['favorite', '生词收藏'],
      ['reviewReminder', '复习提醒']
    ]
  },
  {
    title: '练习板块',
    items: [
      ['listening', '听力'],
      ['reading', '阅读'],
      ['translation', '翻译'],
      ['writing', '写作']
    ]
  },
  {
    title: 'AI 工具（可独立启停）',
    items: [
      ['aiTranslate', '划词翻译'],
      ['aiSpeak', '单词读音增强'],
      ['aiSentenceAssist', '造句辅助'],
      ['aiGrade', '主观题评分参考'],
      ['aiExplain', '错题解析'],
      ['aiGenerate', '题目生成辅助']
    ]
  }
]

function refresh() {
  settings.value = getSettings()
  const cred = loadCredentials()
  ai.value = {
    endpoint: cred.endpoint || settings.value.ai.endpoint,
    model: cred.model || settings.value.ai.model,
    apiKey: '',
    enabled: settings.value.ai.enabled
  }
}

onMounted(refresh)

function saveBase() {
  updateSettings({
    level: settings.value.level,
    dailyWordGoal: Number(settings.value.dailyWordGoal) || 20,
    examDate: settings.value.examDate
  })
}

function saveAi() {
  saveCredentials({ endpoint: ai.value.endpoint, model: ai.value.model, apiKey: ai.value.apiKey })
  updateSettings({ ai: { endpoint: ai.value.endpoint, model: ai.value.model, enabled: ai.value.enabled } })
  ai.value.apiKey = ''
  refresh()
}

function clearAi() {
  clearCredentials()
  updateSettings({ ai: { endpoint: '', model: '', enabled: false } })
  refresh()
}

function onExport() {
  const blob = new Blob([JSON.stringify(exportData(), null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'cat-ready-backup.json'
  a.click()
  URL.revokeObjectURL(url)
}

function onImport(ev) {
  const file = ev.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    try {
      importData(JSON.parse(String(reader.result)))
      refresh()
    } catch (e) {
      alert(e.message)
    }
  }
  reader.readAsText(file)
}

function onClear() {
  if (confirm('确定清空本地全部业务数据？凭据不受影响。')) {
    clearAll()
    refresh()
  }
}
</script>

<template>
  <h2>设置</h2>

  <div class="card">
    <h3>基础</h3>
    <div class="row">
      <label>等级
        <select v-model="settings.level" @change="saveBase">
          <option value="CET4">CET-4</option>
          <option value="CET6">CET-6</option>
        </select>
      </label>
      <label>每日背词目标
        <input type="number" v-model.number="settings.dailyWordGoal" @change="saveBase" />
      </label>
      <label>考试日期
        <input type="date" v-model="settings.examDate" @change="saveBase" />
      </label>
    </div>
  </div>

  <div v-for="g in toggleGroups" :key="g.title" class="card">
    <h3>{{ g.title }}</h3>
    <ToggleSwitch
      v-for="[key, label] in g.items"
      :key="key"
      :model-value="settings.toggles?.[key]"
      :label="label"
      @update:model-value="setToggle(key, $event)"
    />
  </div>

  <div class="card">
    <h3>AI 配置（OpenAI 风格兼容接口）</h3>
    <p class="muted">密钥仅存本机浏览器，不进入导出包、日志或仓库；未配置时 AI 功能自动降级。</p>
    <div class="row">
      <label>端点 <input v-model="ai.endpoint" placeholder="https://api.example.com/v1" /></label>
      <label>模型 <input v-model="ai.model" placeholder="model-name" /></label>
      <label>密钥 <input type="password" v-model="ai.apiKey" :placeholder="hasCredentials() ? maskSecret(loadCredentials().apiKey) : '未配置'" /></label>
      <ToggleSwitch :model-value="ai.enabled" label="启用 AI" @update:model-value="ai.enabled = $event" />
    </div>
    <div class="row" style="margin-top: 12px">
      <button class="primary" @click="saveAi">保存 AI 配置</button>
      <button @click="clearAi">清除已存凭据</button>
    </div>
  </div>

  <div class="card">
    <h3>数据迁移</h3>
    <div class="row">
      <button @click="onExport">导出本地数据（JSON，不含凭据）</button>
      <label>导入数据<input type="file" accept=".json" @change="onImport" /></label>
      <button @click="onClear">清空本地业务数据</button>
    </div>
  </div>
</template>
