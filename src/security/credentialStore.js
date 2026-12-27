// 凭据存储：AI 端点 / 模型 / 密钥独立存放，与业务数据隔离。
// 安全红线：不写入源码、日志、导出包、登记文档；仅存浏览器本地。
import { looksLikeSecret } from './mask.js'

const STORAGE_KEY = 'catready.ai.credentials'

function readRaw() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : { endpoint: '', model: '', apiKey: '' }
  } catch {
    return { endpoint: '', model: '', apiKey: '' }
  }
}

export function saveCredentials({ endpoint = '', model = '', apiKey = '' } = {}) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ endpoint: endpoint.trim(), model: model.trim(), apiKey: apiKey.trim() })
  )
}

// 仅在适配层发起请求时内部使用；视图层只读取状态，不直接拿原始密钥。
export function loadCredentials() {
  return readRaw()
}

export function clearCredentials() {
  localStorage.removeItem(STORAGE_KEY)
}

export function hasCredentials() {
  return looksLikeSecret(readRaw().apiKey)
}

// 导出数据包时显式剔除凭据，避免随迁移文件外泄。
export function credentialsForExport() {
  return { endpoint: '', model: '', apiKey: '' }
}
