// 类型定义（JSDoc）。本工程为 JS 项目，类型以注释形式约定，供 services 与视图复用。

/**
 * @typedef {Object} WordEntry
 * @property {string} id
 * @property {'CET4'|'CET6'} level
 * @property {string} word
 * @property {string} phonetic
 * @property {string} meaning
 * @property {string} example
 * @property {number} [addedAt]
 * @property {number} [reviewDue] 下次复习时间戳（毫秒）
 * @property {number} [reps] 连续答对次数
 */

/**
 * @typedef {Object} Question
 * @property {string} id
 * @property {'CET4'|'CET6'} level
 * @property {'listening'|'reading'|'translation'|'writing'} section
 * @property {'objective'|'subjective'} type
 * @property {string} stem
 * @property {string[]} [options]
 * @property {string} [answer] 客观题正确选项 / 答案
 * @property {string} [reference] 参考译文 / 范文
 * @property {string} [analysis] 解析
 * @property {string} [transcript] 听力文稿
 * @property {string} [passage] 阅读篇章
 * @property {string} source 内置 / imported / ai / public
 * @property {string} [sourceNote] 出处与抓取时间
 */

/**
 * @typedef {Object} AnswerRecord
 * @property {string} id
 * @property {string} questionId
 * @property {string} section
 * @property {'objective'|'subjective'} type
 * @property {string} userAnswer
 * @property {boolean} correct
 * @property {number} answeredAt
 * @property {boolean} reviewed
 */

/**
 * @typedef {Object} AiConfig
 * @property {string} endpoint
 * @property {string} model
 * @property {string} apiKey 仅存本机，不进入导出包
 * @property {boolean} enabled
 */

/**
 * @typedef {Object} AppSettings
 * @property {'CET4'|'CET6'} level
 * @property {number} dailyWordGoal
 * @property {string} examDate
 * @property {Record<string, boolean>} toggles 细粒度功能开关
 * @property {AiConfig} ai
 */

export {}
