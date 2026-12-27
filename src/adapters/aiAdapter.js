// AI 适配层：直连 OpenAI 风格兼容接口；后端代理为后续预留位。
// 安全：密钥仅从凭据存储读取，不写日志、不进导出包；错误不回显请求头与原始响应。
import { loadCredentials } from '../security/credentialStore.js'
import { getState } from '../data/store.js'

function resolveConfig() {
  const settings = getState().settings.ai
  const cred = loadCredentials()
  return {
    endpoint: (cred.endpoint || settings.endpoint || '').replace(/\/$/, ''),
    model: cred.model || settings.model || '',
    apiKey: cred.apiKey || '',
    enabled: Boolean(settings.enabled)
  }
}

export function aiStatus() {
  const c = resolveConfig()
  return { enabled: c.enabled, configured: Boolean(c.apiKey), model: c.model }
}

async function chat(messages) {
  const c = resolveConfig()
  if (!c.enabled) throw new Error('AI 功能未在设置中启用')
  if (!c.apiKey || !c.endpoint) throw new Error('AI 端点或密钥未配置')

  let res
  try {
    res = await fetch(`${c.endpoint}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${c.apiKey}` },
      body: JSON.stringify({ model: c.model, messages })
    })
  } catch {
    throw new Error('AI 网络请求失败，请检查端点与网络连接')
  }
  if (!res.ok) throw new Error(`AI 服务返回错误（${res.status}）`)
  const data = await res.json().catch(() => null)
  const content = data?.choices?.[0]?.message?.content
  return typeof content === 'string' && content.trim() ? content : '（AI 无返回内容）'
}

export function translate(text) {
  return chat([{ role: 'user', content: `请将以下英文翻译为中文，简洁准确：\n${text}` }])
}

export function makeSentence(word) {
  return chat([{ role: 'user', content: `请用单词 ${word} 造一个四六级难度的英文例句并附中文释义。` }])
}

export function explainQuestion(question) {
  return chat([{ role: 'user', content: `请解析这道题，说明考点与正确答案思路：\n${question.stem}\n答案：${question.answer ?? '主观题'}` }])
}

export function gradeSubjective(prompt) {
  return chat([{ role: 'user', content: `请作为四六级阅卷参考，给出评分区间与修改建议（标注为参考，非最终判分）：\n${prompt}` }])
}

export function generateQuestions(section, count = 5) {
  return chat([
    { role: 'user', content: `围绕四六级 ${section} 题型，生成 ${count} 道练习，给出题干、选项、参考答案与解析。受版权保护内容请不要复写。` }
  ])
}
