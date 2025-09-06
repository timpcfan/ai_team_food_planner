# Backend Task — 后端任务清单
| 任务 | 优先级 | 估时 | 负责人 | 依赖 | DoD | 状态 |
|---|---|---|---|---|---|---|
| Node+TS 服务脚手架（Fastify/Express） | P0 | 1d |  |  | `GET /healthz`，基础中间件与日志 | todo |
| OpenAPI 校验中间件（基于 api.yaml） | P0 | 0.5d |  | api.yaml | 请求/响应校验通过 | todo |
| Settings 模块（GET/PUT /settings） | P0 | 0.5d |  |  | 偏好文本/人数/目标/开关/per-capita 可读写 | todo |
| Equipment 模块（CRUD /equipment） | P0 | 0.5d |  |  | name/slots/usable 持久化 | todo |
| Recipes 只读（GET /recipes） | P0 | 0.5d |  |  | 内置 JSON 数据，支持 type/method 过滤 | todo |
| 计划生成（POST /plan/generate） | P0 | 1.5d |  | LLM 适配层 | LLM 集成（占位），元数据记录，降级策略 | todo |
| 单餐替换（POST /plan/{id}/replace-meal） | P0 | 0.5d |  |  | 仅替换指定餐，锁定项保留 | todo |
| 排程生成（POST /schedule/generate） | P0 | 1.5d |  |  | 基于步骤 requires_slot 与设备 slots 的并行调度 | todo |
| 库存模块（/inventory CRUD） | P0 | 1d |  |  | 基础字段校验、到期计算 | todo |
| 购物清单生成（POST /shopping-list/generate） | P0 | 0.5d |  |  | 按计划-库存差额生成 | todo |
| 购物清单勾选（POST /shopping-list/{id}/check） | P0 | 0.25d |  |  | 状态持久化 | todo |
| 事件上报（POST /events） | P0 | 0.25d |  |  | 采样/脱敏/速率限制 | todo |
| 存储层：SQLite（P0）/ Postgres（可选） | P0 | 1d |  |  | SQLite 默认；可切换 PG | todo |
| 配置与密钥：.env(.example) | P0 | 0.25d |  |  | 无密钥硬编码，环境加载成功 | todo |
| 基准测试与限流 | P0 | 0.5d |  |  | 简单并发与速率限制，P95 响应监控 | todo |

实现要点
- LLM 适配：统一接口（model_name, messages, stream?），记录 `llm_model/prompt_version`，失败降级到规则生成（仅兜底）。
- 调度算法：
  - 将 Meal.courses.dishes 的步骤合并为 DAG；标记 `requires_slot=false` 的步骤可与其它并行；
  - 以设备聚合的 lanes（每台设备展开 slots→ lanes），使用最早可行时间插入法（list scheduling）生成甘特；
  - 输出 `lanes[] + items[]`；校验冲突与依赖顺序。
- 数据持久化：SQLite（better-sqlite3/Prisma 任选）；计划与库存、设备、设置、购物清单表。

部署与运行
- 开发：`pnpm dev` 启动 API；前端独立运行，走本地 API。
- docker-compose（建议）：
  - `api`（Node 22, port 3000）
  - `db`（可选 Postgres 16，若启用 PG）
  - 前端使用静态容器或本地 dev server。
