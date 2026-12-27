# 03-01 Vue 3 + Vite 工程脚手架

- 记录编号：road/03-engineering/03-01-scaffold.md
- 阶段：Engineering
- 状态：Validated
- 关联 commit：`ca846d8`、`2b4c32f`、`5188fa3`、`39ff8f9`

## 输入内容

按 `02-02` 架构分层搭建本地可运行的 Vue 3 + Vite 前端骨架：视图 / 组件 / 数据层 / AI 适配层 / 安全模块 / 预留接口层 / 类型定义 / 示例数据分层落位；首启写入内置示例数据。

## 调用工具

| 工具 / 连接器 | 动作 |
|---|---|
| 本地 Node 工具链 | `npm install` / `npm run build` 安装依赖并验证构建 |
| GitHub OAuth · push_files | 远程提交脚手架源码到 `dev` |

## 使用功能

- 建立可复现的工程目录与入口；业务页面先接通本地数据层，AI 与后端走适配 / 预留位。
- 提交前做 secret 扫描，确认源码无硬编码密钥。

## 输出结果大纲

- 产物：`package.json`、`vite.config.js`、`index.html`、`.env.example`、`src/` 全量源码（见下方路径树）
- 验证：`npm run build` 通过，54 个模块转换成功，产出 `dist/`（构建产物已被 `.gitignore` 排除）

## 路径树

```
src/
├── main.js                     # 应用入口，挂载路由
├── App.vue                     # 顶栏导航、等级切换、路由出口
├── styles.css                  # 基础样式
├── router/index.js             # 六大页面路由（hash 模式）
├── types/index.js              # JSDoc 类型约定
├── data/store.js               # 本地持久化、版本化导入导出、示例填充入口
├── adapters/aiAdapter.js        # AI 适配层：直连兼容接口
├── api/syncClient.js            # 预留后端 / 同步接口层（本期占位）
├── security/mask.js             # 密钥脱敏
├── security/credentialStore.js  # 凭据独立存储，导出包剔除
├── services/                   # settings/words/questions/mistakes/scoring/tts/dashboard/exam/bootstrap
├── components/                 # ToggleSwitch/StatCard/WordCard/Timer/QuestionCard
├── views/                      # Dashboard/WordBench/Practice/Exam/Mistakes/Settings
├── assets/sample/              # 内置示例词表与示例题
└── utils/                      # id、csv
```

## 工程记录

- 真实路径：仓库根目录
- 环境：Node v22.24.0、npm 10.9.9、git 2.34.1（Linux 工作环境）
- 已验证依赖版本：vue 3.5.48、vue-router 4.6.5、vite 5.4.21、@vitejs/plugin-vue 5.2.4、vitest 2.1.9
- 命令：
  - `npm install`
  - `npm run dev`（本地开发，端口 5173）
  - `npm run build`（生产构建）
  - `npm test`（vitest，用例见 `road/04-qa`）
- 备注 1：`package-lock.json` 为本地生成，当前远程提交经连接器内联暂不入库；锁定版本以上述已验证版本为准，复现失败时按 `docs/DEVELOPMENT.md` 对齐。
- 备注 2：本地工作副本无远程推送凭据，远程提交统一经 GitHub OAuth 连接器完成。
- 备注 3：`.env.example` 仅占位，真实端点 / 密钥由用户在应用内设置中填写，不写入仓库。
