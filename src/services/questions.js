// 题库服务：按等级 / 板块过滤，导入题目。
import { getState, updateState, addQuestion } from '../data/store.js'

export function listQuestions({ level, section } = {}) {
  const { questions, settings } = getState()
  const target = level || settings.level
  return questions.filter(
    (q) => q.level === target && (!section || q.section === section)
  )
}

export function importQuestions(entries, level) {
  return entries.map((e) => addQuestion({ ...e, level: level || getState().settings.level }))
}

export function removeQuestion(id) {
  const state = getState()
  updateState({ questions: state.questions.filter((q) => q.id !== id) })
}
