// 模考服务：组卷、提交、客观题判分。
import { listQuestions } from './questions.js'
import { recordAnswer } from '../data/store.js'
import { scoreObjective } from './scoring.js'

export function buildPaper(level) {
  return listQuestions({ level })
}

export function submitAnswers(paper, answersMap) {
  const records = paper.map((q) => {
    const ans = answersMap[q.id] ?? ''
    const res = scoreObjective(q, ans)
    return recordAnswer({
      questionId: q.id,
      section: q.section,
      type: q.type,
      userAnswer: ans,
      correct: res ? res.correct : false
    })
  })
  return records
}
