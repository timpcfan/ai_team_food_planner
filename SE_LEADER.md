# SE Leader — 技术方案与脚手架建议

## 目标
- 基于 PRD 与 DESIGN_SPEC，输出可落地的接口规范与任务清单，并给出高性价比的工程脚手架与本地运行方案。

## 工程结构（建议）
```
project/
├─ apps/
│  ├─ api/                # Node 22 + TS（Fastify/Express）
│  └─ web/                # Vite + React + TS + PWA
├─ packages/
│  └─ shared/             # 共享类型/工具（可由 api.yaml 生成类型）
├─ api.yaml               # OpenAPI（已提供）
├─ docker-compose.yml     # 本地编排（已提供，SQLite 缺省）
├─ .env.example           # 占位环境变量（已提供）
└─ .nvmrc                 # Node 22
```

## 关键技术选型
- Node 22（LTS 最新特性，性能更好）。
- Fastify + TypeScript（或 Express，Fastify 推荐）。
- SQLite 作为 P0 存储；可切换 Postgres。
- LLM 适配层：统一接口（model, messages, stream），记录元数据，失败降级到规则生成（兜底）。
- 前端：Vite + React + TS + PWA，按 DESIGN_SPEC 组件化实现。

## 开发流程（建议）
1) 后端起步：
   - 初始化 apps/api（pnpm workspaces）。
   - 挂载 `GET /healthz`，实现 Settings/Equipment/Recipes 简单内存版 → 再落库。
   - 接入 OpenAPI 校验（基于 `api.yaml`）。
2) 前端起步：
   - 初始化 apps/web（Vite 模板 + PWA 插件）。
   - 实现 Tab 导航与首次配置表单，打通 /settings。
   - 周计划页对接 /plan/generate（先用 mock 流式）。
3) 调度：
   - 实现 list scheduling（设备 slots 展开为 lanes）。
   - 时间线甘特数据 `lanes[] + items[]`，前端渲染 GanttTimeline。

## 运行与调试
- 本地：
  - 安装：`corepack enable && corepack prepare pnpm@9 --activate && pnpm install`
  - 后端：`pnpm --filter api dev`
  - 前端：`pnpm --filter web dev`
- Docker（示例已提供）：`docker-compose up`（api 端口 3000）。

## 后续拓展
- 生成 types：`openapi-typescript api.yaml -o packages/shared/src/api-types.ts`。
- LLM 与 OCR/ASR：在 `.env` 中配置提供商与密钥，严禁硬编码。

