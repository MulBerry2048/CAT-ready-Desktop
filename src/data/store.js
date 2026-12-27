// 本地持久化：业务数据存 localStorage，版本化 JSON 导出 / 导入。
// 凭据不进入本存储，导出包显式剔除（见 security/credentialStore）。
import { uid } from '../utils/id.js'

const STORAGE_KEY = 'catready.state.v1'
export const SCHEMA_VERSION = 1

const DEFAULT_TOGGLES = {
  wordCard: true,
  spelling: true,
  aiSentence: false,
  exampleMemorize: true,
  favorite: true,
  reviewReminder: true,
  listening: true,
  reading: true,
  translation: true,
  writing: true,
  aiTranslate: true,
  aiSpeak: true,
  aiSentenceAssist: true,
  aiGrade: false,
  aiExplain: false,
  aiGenerate: false
}

function defaultState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    settings: {
      level: 'CET4',
      dailyWordGoal: 20,
      examDate: '',
      toggles: { ...DEFAULT_TOGGLES },
      ai: { endpoint: '', model: '', enabled: false }
    },
    words: [],
    questions: [],
    answers: [],
    mistakes: []
  }
}

function read() {
  const base = defaultState()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return base
    const parsed = JSON.parse(raw)
    return {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings || {}), toggles: { ...DEFAULT_TOGGLES, ...(parsed.settings?.toggles || {}) } },
      words: parsed.words || [],
      questions: parsed.questions || [],
      answers: parsed.answers || [],
      mistakes: parsed.mistakes || []
    }
  } catch {
    return base
  }
}

function persist(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function getState() {
  return read()
}

export function updateState(partial) {
  const state = read()
  const next = {
    ...state,
    ...partial,
    settings: partial.settings ? { ...state.settings, ...partial.settings } : state.settings
  }
  persist(next)
  return next
}

export function addWord(word) {
  const state = read()
  const entry = { id: uid('w'), addedAt: Date.now(), reps: 0, reviewDue: Date.now(), ...word }
  state.words.push(entry)
  persist(state)
  return entry
}

export function addQuestion(question) {
  const state = read()
  const entry = { id: uid('q'), ...question }
  state.questions.push(entry)
  persist(state)
  return entry
}

export function recordAnswer(record) {
  const state = read()
  const entry = { id: uid('a'), answeredAt: Date.now(), reviewed: false, ...record }
  state.answers.push(entry)
  if (!entry.correct && !state.mistakes.includes(entry.questionId)) {
    state.mistakes.push(entry.questionId)
  }
  persist(state)
  return entry
}

// 导出：业务数据 + 元信息；不含凭据。
export function exportData() {
  const state = read()
  return {
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    settings: state.settings,
    words: state.words,
    questions: state.questions,
    answers: state.answers,
    mistakes: state.mistakes
  }
}

// 导入：校验版本，合并覆盖；不读取 / 写入凭据。
export function importData(payload) {
  if (!payload || typeof payload !== 'object') throw new Error('导入数据格式不正确')
  if (payload.schemaVersion && payload.schemaVersion !== SCHEMA_VERSION) {
    throw new Error(`数据版本不兼容：v${payload.schemaVersion}，当前 v${SCHEMA_VERSION}`)
  }
  const base = defaultState()
  const next = {
    ...base,
    ...payload,
    settings: { ...base.settings, ...(payload.settings || {}), toggles: { ...DEFAULT_TOGGLES, ...(payload.settings?.toggles || {}) } },
    words: payload.words || [],
    questions: payload.questions || [],
    answers: payload.answers || [],
    mistakes: payload.mistakes || []
  }
  persist(next)
  return next
}

export function clearAll() {
  localStorage.removeItem(STORAGE_KEY)
}
