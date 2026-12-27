// 评分服务：客观题自动判分；主观题仅记录，AI 评分由适配层提供参考。
export function scoreObjective(question, answer) {
  if (question.type !== 'objective') return null
  const user = String(answer ?? '').trim()
  const correct = user === String(question.answer ?? '').trim()
  return { correct, score: correct ? 1 : 0 }
}

export function summarizeObjective(answers, questions) {
  const total = answers.filter((a) => a.type === 'objective')
  const correct = total.filter((a) => a.correct)
  const accuracy = total.length ? correct.length / total.length : 0
  return { total: total.length, correct: correct.length, accuracy }
}
