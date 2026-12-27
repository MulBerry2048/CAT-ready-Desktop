// 词表服务：按等级过滤、生词管理、复习队列。
import { getState, updateState, addWord } from '../data/store.js'

export function listWords(level) {
  const { words, settings } = getState()
  const target = level || settings.level
  return words.filter((w) => w.level === target)
}

export function importWords(entries, level) {
  const created = entries.map((e) => addWord({ ...e, level: level || getState().settings.level }))
  return created
}

export function toggleFavorite(wordId) {
  const state = getState()
  state.words = state.words.map((w) => (w.id === wordId ? { ...w, favorite: !w.favorite } : w))
  updateState({ words: state.words })
}

// 简单间隔重复：答对拉长间隔（1→3→7→15 天），答错回到 1 天。
export function recordWordResult(wordId, correct) {
  const state = getState()
  state.words = state.words.map((w) => {
    if (w.id !== wordId) return w
    const reps = correct ? w.reps + 1 : 0
    const intervals = [1, 3, 7, 15, 30]
    const days = intervals[Math.min(reps, intervals.length - 1)]
    return { ...w, reps, reviewDue: Date.now() + days * 24 * 3600 * 1000 }
  })
  updateState({ words: state.words })
}

export function dueWords(level) {
  return listWords(level).filter((w) => !w.reviewDue || w.reviewDue <= Date.now())
}

export function removeWord(wordId) {
  const state = getState()
  updateState({ words: state.words.filter((w) => w.id !== wordId) })
}
