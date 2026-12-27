import { describe, it, expect, beforeEach } from 'vitest'

function stubStorage() {
  const m = {}
  return {
    getItem: (k) => m[k] ?? null,
    setItem: (k, v) => { m[k] = String(v) },
    removeItem: (k) => { delete m[k] }
  }
}

describe('看板统计', () => {
  beforeEach(() => {
    globalThis.localStorage = stubStorage()
  })

  it('汇总分板块正确率与最近作答', async () => {
    const store = await import('../src/data/store.js')
    const { dashboardStats } = await import('../src/services/dashboard.js')

    store.recordAnswer({ questionId: 'q1', section: 'reading', type: 'objective', userAnswer: 'A', correct: true })
    store.recordAnswer({ questionId: 'q2', section: 'reading', type: 'objective', userAnswer: 'B', correct: false })
    store.recordAnswer({ questionId: 'q3', section: 'listening', type: 'objective', userAnswer: 'C', correct: true })

    const s = dashboardStats()
    expect(s.objectiveCount).toBe(3)
    expect(s.bySection.reading.total).toBe(2)
    expect(s.bySection.reading.correct).toBe(1)
    expect(s.bySection.listening.correct).toBe(1)
    expect(s.recentAnswers.length).toBe(3)
    expect(s.streak).toBe(1)
  })

  it('无作答时指标为零且不报错', async () => {
    const { dashboardStats } = await import('../src/services/dashboard.js')
    const s = dashboardStats()
    expect(s.answerCount).toBe(0)
    expect(s.accuracy).toBe(0)
    expect(s.bySection).toEqual({})
  })
})
