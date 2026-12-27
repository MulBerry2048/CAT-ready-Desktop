// 模考服务：组卷、记录作答、按板块汇总判分。
import { listQuestions } from './questions.js'
import { recordAnswer, getState } from '../data/store.js'

export function buildPaper(level) {
  return listQuestions({ level })
}

export function recordPaperAnswer(payload) {
  recordAnswer(payload)
}

// 汇总试卷：客观题总数以试卷为准，正确数取本地作答记录；未作答不计入错误。
export function summarizePaper(paper) {
  const state = getState()
  const ids = new Set(paper.map((q) => q.id))
  const answers = state.answers.filter((a) => ids.has(a.questionId))
  const answerMap = new Map(answers.map((a) => [a.questionId, a]))

  const bySection = {}
  for (const q of paper) {
    if (!bySection[q.section]) bySection[q.section] = { total: 0, correct: 0, subjective: 0 }
    if (q.type === 'objective') bySection[q.section].total += 1
    else bySection[q.section].subjective += 1
  }

  const objectivePaper = paper.filter((q) => q.type === 'objective')
  let correctCount = 0
  for (const q of objectivePaper) {
    const a = answerMap.get(q.id)
    if (a && a.correct) {
      correctCount += 1
      bySection[q.section].correct += 1
    }
  }

  return {
    total: paper.length,
    objectiveCount: objectivePaper.length,
    correctCount,
    bySection,
    answers
  }
}
