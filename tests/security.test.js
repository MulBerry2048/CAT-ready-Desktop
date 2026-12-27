import { describe, it, expect } from 'vitest'
import { maskSecret } from '../src/security/mask.js'
import { credentialsForExport } from '../src/security/credentialStore.js'

describe('凭据脱敏', () => {
  it('只展示末四位', () => {
    expect(maskSecret('sk-abcdef123456')).toBe('****3456')
  })

  it('空值返回空串', () => {
    expect(maskSecret('')).toBe('')
  })

  it('导出凭据字段为空占位', () => {
    expect(credentialsForExport()).toEqual({ endpoint: '', model: '', apiKey: '' })
  })
})
