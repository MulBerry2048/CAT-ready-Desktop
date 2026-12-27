// 设置服务：读取 / 更新本地设置与细粒度开关。
import { getState, updateState } from '../data/store.js'

export function getSettings() {
  return getState().settings
}

export function updateSettings(patch) {
  const state = updateState({ settings: { ...getState().settings, ...patch } })
  return state.settings
}

export function setToggle(key, value) {
  const settings = getState().settings
  const toggles = { ...settings.toggles, [key]: Boolean(value) }
  return updateState({ settings: { ...settings, toggles } }).settings
}

export function getToggle(key) {
  return Boolean(getState().settings.toggles[key])
}
