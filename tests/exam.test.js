import { describe, it, expect, beforeEach } from 'vitest'

function stubStorage() {
  const m = {}
  return {
    getItem: (k) => m[k] ?? null,
    setItem: (k, v) => { m[k] = String(v) },
    removeItem: (k) => { delete m[k] }
  }
}

describe('模考汇总', () => {
  beforeEach(() => {
    globalThis.localStorage = stubStorage()
  })

  it('按板块统计客观题与主观题数量', async () => {
    const store = await import('../src/data/store.js')
    const exam = await import('../src/services/exam.js')

    const q1 = store.addQuestion({
      level: 'CET4', section: 'reading', type: 'objective', stem: 'q1',
      options: ['A. x', 'B. y'], answer: 'B. y', source: 'builtin'
    })
    store.addQuestion({
      level: 'CET4', section: 'writing', type: 'subjective', stem: 'q2', source: 'builtin'
    })

    const paper = exam.buildPaper('CET4')
    exam.recordPaperAnswer({ questionId: q1.id, section: 'reading', type: 'objective', userAnswer: 'B. y', correct: true })
    const sum = exam.summarizePaper(paper)

    expect(sum.objectiveCount).toBe(1)
    expect(sum.correctCount).toBe(1)
    expect(sum.bySection.reading.total).toBe(1)
    expect(sum.bySection.writing.subjective).toBe(1)
  })

  it('答错客观题计入错题本', async () => {
    const store = await import('../src/data/store.js')
    const exam = await import('../src/services/exam.js')

    const q = store.addQuestion({
      level: 'CET4', section: 'listening', type: 'objective', stem: 'q',
      options: ['A. x', 'B. y'], answer: 'B. y', source: 'builtin'
    })
    exam.recordPaperAnswer({ questionId: q.id, section: 'listening', type: 'objective', userAnswer: 'A. x', correct: false })

    expect(store.getState().mistakes).toContain(q.id)
  })
})
