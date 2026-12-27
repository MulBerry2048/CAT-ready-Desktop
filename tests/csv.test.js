import { describe, it, expect } from 'vitest'
import { parseCsv, toCsv } from '../src/utils/csv.js'

describe('CSV 解析与序列化', () => {
  it('解析逗号分隔行', () => {
    const rows = parseCsv('word,phonetic,meaning\nabandon,/əˈbændən/,放弃')
    expect(rows[1][0]).toBe('abandon')
    expect(rows[1][2]).toBe('放弃')
  })

  it('解析带引号与逗号的字段', () => {
    const rows = parseCsv('a,b,c\n"x,y",z,w')
    expect(rows[1][0]).toBe('x,y')
    expect(rows[1][1]).toBe('z')
  })

  it('序列化往返', () => {
    const csv = toCsv([['word', 'meaning'], ['abandon', 'give up']])
    const rows = parseCsv(csv)
    expect(rows[1][0]).toBe('abandon')
  })
})
