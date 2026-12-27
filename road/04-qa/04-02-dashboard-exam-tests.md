# 04-02 看板与模考汇总用例

- 记录编号：road/04-qa/04-02-dashboard-exam-tests.md
- 阶段：Test
- 状态：Validated
- 关联 commit：`38b0ba4`

## 输入内容

为新增的看板分板块统计、连续打卡与模考板块汇总补充自动化用例，回归既有判分 / 存储 / CSV / 脱敏用例。

## 调用工具

| 工具 / 连接器 | 动作 |
|---|---|
| 本地 vitest | 运行 `npm test` 执行全部用例 |

## 自动化用例（`npm test`，17 条全部通过）

| 用例文件 | 覆盖点 | 预期 | 状态 |
|---|---|---|---|
| dashboard.test.js | 分板块正确率、最近作答、连续打卡 | 板块总数 / 正确数 / 准确率正确，记录顺序正确 | 通过 |
| dashboard.test.js | 无作答基线 | 指标为零、bySection 为空且不报错 | 通过 |
| exam.test.js | 按板块汇总客观题与主观题数量 | 客观题总数、正确数、主观题计数正确 | 通过 |
| exam.test.js | 答错客观题计入错题本 | mistakes 含对应 questionId | 通过 |
| 既有 scoring / csv / security / store | 判分、CSV、脱敏、存储与导出安全 | 维持原预期 | 通过 |

## 手动 / 后续验证

- 浏览器组件渲染、计时器、TTS 实际音频仍以手动验证为准；后续可补 `@vue/test-utils` 组件用例。
- 听力音频文件本期未接入，当前以文稿 + 浏览器 TTS 为主。

## 工程记录

- 真实路径：`tests/dashboard.test.js`、`tests/exam.test.js`
- 命令：`npm test`（vitest 2.1.9）
- 结果：6 个测试文件、17 条用例全部通过；`npm run build` 生产构建成功。
