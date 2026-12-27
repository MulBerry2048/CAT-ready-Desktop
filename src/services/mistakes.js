// 错题本服务：归集、重做状态、移除。
import { getState, updateState } from '../data/store.js'

export function listMistakes() {
  const { questions, mistakes } = getState()
  return mistakes
    .map((id) => questions.find((q) => q.id === id))
    .filter(Boolean)
}

export function markReviewed(questionId) {
  const state = getState()
  state.answers = state.answers.map((a) =>
    a.questionId === questionId ? { ...a, reviewed: true } : a
  )
  state.mistakes = state.mistakes.filter((id) => id !== questionId)
  updateState({ answers: state.answers, mistakes: state.mistakes })
}

export function removeMistake(questionId) {
  const state = getState()
  updateState({ mistakes: state.mistakes.filter((id) => id !== questionId) })
}
