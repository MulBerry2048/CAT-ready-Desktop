// 看板统计：本地过程指标，不设硬目标。
import { getState } from '../data/store.js'

export function dashboardStats() {
  const { answers, words, settings, mistakes } = getState()
  const objective = answers.filter((a) => a.type === 'objective')
  const correct = objective.filter((a) => a.correct)
  const accuracy = objective.length ? correct.length / objective.length : 0
  const reviewed = words.filter((w) => w.reps > 0).length

  let countdown = null
  if (settings.examDate) {
    const target = new Date(settings.examDate).getTime()
    if (!Number.isNaN(target)) {
      countdown = Math.max(0, Math.ceil((target - Date.now()) / 86400000))
    }
  }

  return {
    answerCount: answers.length,
    objectiveCount: objective.length,
    correctCount: correct.length,
    accuracy,
    wordTotal: words.length,
    wordReviewed: reviewed,
    mistakeCount: mistakes.length,
    countdown
  }
}
