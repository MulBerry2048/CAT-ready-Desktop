// 看板统计：本地过程指标，不设硬目标。
import { getState } from '../data/store.js'

function localDayKey(ts) {
  const d = new Date(ts)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export function dashboardStats() {
  const { answers, words, settings, mistakes } = getState()
  const objective = answers.filter((a) => a.type === 'objective')
  const correct = objective.filter((a) => a.correct)
  const accuracy = objective.length ? correct.length / objective.length : 0
  const reviewed = words.filter((w) => w.reps > 0).length

  // 分板块正确率
  const bySection = {}
  for (const a of objective) {
    const s = a.section || 'other'
    bySection[s] = bySection[s] || { total: 0, correct: 0, accuracy: 0 }
    bySection[s].total += 1
    if (a.correct) bySection[s].correct += 1
  }
  for (const key of Object.keys(bySection)) {
    const b = bySection[key]
    b.accuracy = b.total ? b.correct / b.total : 0
  }

  // 连续打卡：有作答记录的连续自然日（今天未记录则从昨天起算）
  const days = new Set(answers.map((a) => localDayKey(a.answeredAt)))
  let streak = 0
  const cur = new Date()
  if (!days.has(localDayKey(cur.getTime()))) cur.setDate(cur.getDate() - 1)
  while (days.has(localDayKey(cur.getTime()))) {
    streak += 1
    cur.setDate(cur.getDate() - 1)
  }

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
    countdown,
    bySection,
    recentAnswers: answers.slice(0, 5),
    streak
  }
}
