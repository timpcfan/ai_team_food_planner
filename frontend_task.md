# Frontend Task — 前端任务清单
| 任务 | 优先级 | 估时 | 负责人 | 依赖 | DoD | 状态 |
|---|---|---|---|---|---|---|
| 项目脚手架：Vite + React + TS + PWA（Node 22） | P0 | 1d |  |  | 可运行、PWA 可安装、ESLint/Prettier 配置，Node 22 通过 `.nvmrc` 固定 | todo |
| 设计 Tokens 与全局样式 | P0 | 0.5d |  |  | CSS 变量与主题应用到基础组件 | todo |
| 路由与底部 Tab（计划/库存/清单/器材） | P0 | 0.5d |  |  | 4 个 Tab 可切换，路由生效 | todo |
| 首次配置页：偏好（自由文本/标签）+ 人数 + 器材(slots) + 开关（主食/汤） | P0 | 1d |  |  | 表单校验、保存到 /settings API、可回显 | todo |
| 周计划页：流式回显生成结果（骨架屏→填充） | P0 | 1.5d |  | /plan/generate | 支持生成/取消；展示“主食 + 菜品列表(多)”与目标人份 | todo |
| 单餐排程页：GanttTimeline（设备-位 lanes + items） | P0 | 2d |  | /schedule/generate | 展示时序、无碰撞高亮、基本滚动缩放 | todo |
| 库存页：分段展示（冷藏/冷冻/常温），增删改查 | P0 | 1d |  | /inventory | CRUD 成功、到期提示、做菜扣减预留 | todo |
| 入库 Hub（按钮与占位页） | P1 | 1d |  |  | 展示5种方式，暂不接 OCR/ASR | todo |
| 购物清单页：根据计划差额生成、勾选 | P0 | 0.5d |  | /shopping-list/generate | 可生成/刷新、勾选持久化 | todo |
| 器材管理页：列表 + 编辑 slots + usable | P0 | 0.5d |  | /equipment | 可新增/编辑/删除/禁用 | todo |
| 设置页：主食/汤开关、人份与 per-capita 菜量 | P0 | 0.5d |  | /settings | 更新后影响推荐提示 | todo |
| API 客户端封装：错误/重试/加载态 | P0 | 0.5d |  | api.yaml | 统一拦截器、错误提示、加载骨架 | todo |
| 指标埋点（抽样）：events | P0 | 0.5d |  | /events | 关键事件上报、脱敏 | todo |
| Lighthouse/PWA 与性能基线 | P0 | 0.5d |  |  | TTI<5s，交互<100ms（样例页） | todo |

备注
- 组件优先：AppHeader、TabBar、RecipeCard(type=staple/soup/dish)、PlanDayCard(includeStaple/includeSoup)、GanttTimeline、UploadTile、MealTargetBar、DishCountHint、TagInput、Switch。
- 本地缓存策略：settings/equipment/inventory/plan 支持离线回显；失败队列自动重试。
