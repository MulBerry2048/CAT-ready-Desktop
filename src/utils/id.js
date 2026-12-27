// 通用工具：生成 ID。
let seq = 0

export function uid(prefix = 'id') {
  seq += 1
  return `${prefix}_${Date.now().toString(36)}_${seq.toString(36)}`
}
