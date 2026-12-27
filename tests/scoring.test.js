import { describe, it, expect } from 'vitest'
import { scoreObjective, summarizeObjective } from '../src/services/scoring.js'

describe('客观题判分', () => {
  it('选项一致判为正确', () => {
    const q = { type: 'objective', answer: 'B. advantage' }
    expect(scoreObjective(q, 'B. advantage').correct).toBe(true)
  })

  it('选项不一致判为错误', () => {
    const q = { type: 'objective', answer: 'B. advantage' }
    expect(scoreObjective(q, 'A. harm').correct).toBe(false)
  })

  it('主观题不做客观判分', () => {
    const q = { type: 'subjective' }
    expect(scoreObjective(q, '任意作答')).toBeNull()
  })

  it('汇总正确率', () => {
    const answers = [
      { type: 'objective', correct: true },
      { type: 'objective', correct: false },
      { type: 'subjective', correct: false }
    ]
    const s = summarizeObjective(answers)
    expect(s.total).toBe(2)
    expect(s.correct).toBe(1)
    expect(s.accuracy).toBe(0.5)
  })
})
