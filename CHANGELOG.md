# Changelog

本项目遵循 [SemVer](https://semver.org/) 与 Keep a Changelog 风格。仅记录**已完成**的新增功能与已修复问题；不写未实现的计划项、口号或路线图承诺。条目与对应 commit 关联。

## [0.1.0] - 2026-12-27

### Added

- Vue 3 + Vite 工程骨架、hash 路由与六大页面（看板 / 单词工作台 / 专项练习 / 模拟考试 / 错题本 / 设置）（`ca846d8`、`2b4c32f`、`5188fa3`、`39ff8f9`）
- 本地持久化、版本化 JSON 导入导出、CSV 词表解析与导出（`2b4c32f`、`5188fa3`）
- 四模块 MVP 主流程：背词、分项练习、模考客观题判分、错题归集与过程看板（`5188fa3`、`39ff8f9`）
- AI 适配层直连 OpenAI 风格兼容接口；凭据独立本地存储、脱敏展示、导出包剔除（`2b4c32f`、`39ff8f9`）
- 设置中心细粒度功能开关：背词子项、练习板块、AI 工具均可独立启停（`39ff8f9`）
- 13 条 vitest 自动化用例，覆盖判分、CSV、脱敏、存储与导出安全（`f112c98`）
- 项目登记体系：根目录 `AGENTS.md` 规范与 `road/` 全流程记录（`631053f`）

### Changed

- README / AGENTS.md 目标人群对齐为通用备考人群；分支说明去除未实际配置的分支保护表述（`2d7fdd8`、`fca0f982`）

### Fixed

- BUG-01：测试误用 `mask.js` 导入 `credentialsForExport`，改为从 `security/credentialStore.js` 导入；实现未改动（`f112c98`）

### Security

- 源码与示例数据无硬编码密钥；凭据不进入导出包、日志与仓库；`.env.example` 仅为占位示例（`39ff8f9`）
