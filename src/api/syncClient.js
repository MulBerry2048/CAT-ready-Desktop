// 预留后端 / 多端同步接口层。
// 本期不连接任何远程服务；后续接入时在此替换为真实请求，上层不感知。
export async function syncToRemote() {
  return { synced: false, reason: '后端同步接口尚未接入（本期为本地优先形态）' }
}

export async function fetchRemoteQuestions() {
  return { items: [], reason: '远程题库接口尚未接入（本期使用内置 / 导入 / 本地 AI 生成）' }
}
