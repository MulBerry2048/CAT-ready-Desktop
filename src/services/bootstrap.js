// 首启示例数据填充：仅在本地词表 / 题表为空时写入内置示例。
import { sampleWords } from '../assets/sample/words.js'
import { sampleQuestions } from '../assets/sample/questions.js'
import { getState, updateState } from '../data/store.js'
import { uid } from '../utils/id.js'

export function seedSample() {
  const state = getState()
  if (!state.words.length) {
    updateState({
      words: sampleWords.map((w) => ({
        id: uid('w'),
        addedAt: Date.now(),
        reps: 0,
        reviewDue: Date.now(),
        ...w
      }))
    })
  }
  if (!state.questions.length) {
    updateState({
      questions: sampleQuestions.map((q) => ({ id: uid('q'), ...q }))
    })
  }
}
