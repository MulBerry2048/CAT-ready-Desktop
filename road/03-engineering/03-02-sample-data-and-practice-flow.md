# 03-02 内置词表题库扩充与练习判分流程

- 记录编号：road/03-engineering/03-02-sample-data-and-practice-flow.md
- 阶段：Engineering
- 状态：Validated
- 关联 commit：`1ab25af`、`995560c`

## 输入内容

在脚手架基础上填充内置四六级词表与分板块题库；补齐专项练习即时判分、错题归集、看板分板块统计与模考板块汇总；产出配套备考方案与数据结构文档。

## 调用工具

| 工具 / 连接器 | 动作 |
|---|---|
| 本地 Node 工具链 | `npm install` / `npm test` / `npm run build` 安装依赖、跑用例与生产构建 |
| 内置浏览器（browser-operator） | 打开本地 5173 端口，验证看板、单词、专项、模考、错题本渲染与交互 |
| GitHub OAuth | 后续将 `dev` 分支提交推送到远程 |

## 使用功能

- 按现有 WordEntry / Question schema 扩充内置示例数据，不改动本地存储版本号。
- 专项练习与模考作答即时记录客观题结果；答错自动归集错题本。
- 看板增加分板块正确率、最近作答、连续打卡；模考按听力 / 阅读 / 翻译 / 写作分组并汇总。

## 输出结果大纲

- 数据：`src/assets/sample/words.js`（CET4 32 词 + CET6 32 词）、`src/assets/sample/questions.js`（听力 12、阅读 8、翻译 4、写作 4）
- 代码：`src/components/QuestionCard.vue`、`src/views/Practice.vue`、`src/views/Exam.vue`、`src/views/Dashboard.vue`、`src/services/exam.js`、`src/services/dashboard.js`、`src/styles.css`、`src/types/index.js`
- 文档：`docs/备考方案.md`、`docs/数据结构说明.md`，更新 `docs/USER-GUIDE.md`、`README.md`

## 工程记录

- 真实路径：`src/assets/sample/`、`src/views/`、`src/services/`、`src/components/`、`docs/`
- 环境：Node v22.23.2、npm 10.9.8、Vite 5.4.21、vitest 2.1.9（Windows 本地）
- 命令：`npm install`、`npm test`、`npm run build`、`npm run dev`（端口 5173）
- 备注：示例数据均为自编，不复写受版权保护的真题原文；客观题答案与选项逐字一致以匹配精确判分。
