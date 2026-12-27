import { describe, it, expect, beforeEach } from 'vitest'

function stubStorage() {
  const m = {}
  return {
    getItem: (k) => m[k] ?? null,
    setItem: (k, v) => { m[k] = String(v) },
    removeItem: (k) => { delete m[k] }
  }
}

describe('本地数据存储', () => {
  let store

  beforeEach(async () => {
    globalThis.localStorage = stubStorage()
    store = await import('../src/data/store.js')
  })

  it('答错的题目进入错题本', () => {
    store.recordAnswer({ questionId: 'q1', section: 'reading', type: 'objective', userAnswer: 'A', correct: false })
    expect(store.getState().mistakes).toContain('q1')
  })

  it('导出数据包不含凭据字段', () => {
    const data = store.exportData()
    expect(data.settings.ai.apiKey).toBeUndefined()
    expect(JSON.stringify(data)).not.toContain('apiKey')
  })

  it('版本不兼容时拒绝导入', () => {
    expect(() => store.importData({ schemaVersion: 99 })).toThrow(/版本不兼容/)
  })
})
