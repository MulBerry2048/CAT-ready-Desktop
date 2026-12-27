# road/ 登记规范细则

本文件是根目录 [`../AGENTS.md`](../AGENTS.md) 的细则补充，规定登记条目的命名、模板与复现挂钩方式。

## 目录与阶段

| 目录 | 阶段 | 典型记录 |
|---|---|---|
| `00-kickoff/` | 立项与环境 | 建仓、分支、工具链、账号核验 |
| `01-research/` | Discover 调研 | 访谈问答、问卷回收、竞品分析、用户画像 |
| `02-design/` | Define / Ideate / Design | 功能全景、PRD、指标树、IA 与流程图、设计稿 |
| `03-engineering/` | 工程实现 | 脚手架、数据层、AI 适配层、安全模块、开关中心、各业务模块 |
| `04-qa/` | Test | 测试用例、缺陷跟踪、可用性 / 实验复盘 |
| `05-docs/` | Deliver / Measure | 使用说明、开发说明、竞赛文档、变更记录、度量复盘 |

## 命名规范

- 文件名：`阶段序号-条序号-kebab-case.md`，例如 `03-04-ai-adapter.md`。
- 同一模块多文件时在序号后追加子序号，例如 `03-07-wordbench-card.md`。

## 单条记录模板

```markdown
# <条目标题>

- 记录编号：road/03-engineering/03-04-ai-adapter.md
- 阶段：Design / Engineering / QA …
- 状态：To do / Scheduled / In progress / To review / Validated / Shipped
- 关联 commit：<提交哈希，远程提交后回填>

## 输入内容
<用户本轮原始输入要点>

## 调用工具
| 工具 / 连接器 | 动作 |
|---|---|
| GitHub OAuth · get_me | 核验授权账号 |

## 使用功能
<该工具承担的具体动作与目的>

## 输出结果大纲
- 产物：<真实路径>
- 要点：……

## 提问内容与回答
1. 问：……
   答：……

## 工程记录（工程类步骤填写）
- 真实路径：……
- 命令：……
- 关键配置 / 依赖版本：……
- 备注：……
```

## 状态值

`Blocked` / `To do` / `Scheduled` / `In progress` / `To review` / `Validated` / `Shipped`。

## 与提交挂钩

- 每个独立功能或修复对应一次 Conventional Commit，提交信息写明关联记录编号，例如：
  `feat(wordbench): 卡片记忆视图 #road/03-engineering/03-07`
- 远程提交完成后，把 commit 哈希回填到对应记录的"关联 commit"字段。
- 本地工作副本无远程推送凭据时，远程提交统一经 GitHub 连接器完成；本地记录与远程提交以本字段为准对齐。
