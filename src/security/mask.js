// 凭据脱敏：仅用于展示，绝不返回完整密钥。
export function maskSecret(value) {
  if (!value) return ''
  if (value.length <= 4) return '****'
  return `****${value.slice(-4)}`
}

// 校验输入的 API Key 是否为明显占位 / 空值；不做格式合法性之外的判断。
export function looksLikeSecret(value) {
  return typeof value === 'string' && value.trim() !== ''
}
