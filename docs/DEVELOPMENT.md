# 开发复现说明（DEVELOPMENT）

## 1. 环境要求

- Node.js v22.x（已验证 v22.24.0）、npm 10.x（已验证 10.9.9）
- 包管理器：npm

## 2. 快速开始

```bash
npm install
npm run dev      # 本地开发，默认端口 5173
npm run build    # 生产构建，输出 dist/
npm test         # 运行 vitest 自动化用例
```

## 3. 已验证依赖版本

| 依赖 | 版本 |
|---|---|
| vue | 3.5.48 |
| vue-router | 4.6.5 |
| vite | 5.4.21 |
| @vitejs/plugin-vue | 5.2.4 |
| vitest | 2.1.9 |

> `package-lock.json` 为本地生成，当前未入库；若 `npm install` 解析到更新的小版本导致异常，按上表对齐版本。

## 4. 目录结构

```
src/
├── views/            # 页面
├── components/       # 通用组件
├── data/             # 本地持久化、导入导出
├── adapters/         # AI 适配层
├── services/         # 业务逻辑
├── security/         # 凭据存储与脱敏
├── api/              # 预留后端 / 同步接口层
├── types/            # JSDoc 类型约定
├── assets/sample/    # 内置示例数据
└── utils/            # 通用工具
tests/                # vitest 自动化用例
road/                 # 全流程可复现登记
docs/                 # 使用 / 开发 / 竞赛文档
```

## 5. 扩展方式

- **新增题库来源**：在 `services/questions.js` 或 `adapters/` 增加来源实现，上层页面不直接接触来源细节。
- **接入真实后端**：在 `api/syncClient.js` 替换占位实现；适配层 `adapters/aiAdapter.js` 可切换为后端代理转发。
- **新增 AI 能力**：在 `aiAdapter.js` 按 `chat(messages)` 模式封装方法，对应开关写入设置中心 `toggles`。
- **新增业务页面**：在 `router/index.js` 注册路由，页面置于 `views/`。

## 6. 凭据与安全规范

- 禁止在源码、配置、示例数据、文档、登记日志中写入真实 API key / 账密 / token。
- 真实端点与密钥由使用者在应用内设置中填写；`.env.example` 仅占位。
- 导出数据包显式剔除凭据；错误信息不回显请求头、带鉴权 URL 或原始响应体。
- `.gitignore` 已排除 `.env*`、`*.local`、密钥文件、构建产物与依赖目录。
- 传输层 TLS 本期不实现；后续由部署方以自签证书 SSL 配置，应用层隔离不依赖传输链路。

## 7. 复现流程

按 `road/` 目录序号从 `00-kickoff` 到 `05-docs` 跟跑；每条记录含输入、工具、产物路径、命令、配置与 commit 哈希。工程步骤以 `road/03-engineering/03-01-scaffold.md` 为准。

## 8. 提交约定

- Conventional Commits：`feat` / `fix` / `docs` / `refactor` / `chore` / `test` / `style`。
- 每个小功能或修复独立提交，提交信息关联对应 `road/` 条目编号。
- 分支：`main` 为默认分支，日常开发在 `dev` 进行。
