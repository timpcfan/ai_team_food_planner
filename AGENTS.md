# AGENTS.md — AI 开发团队顶层设计与规则细则

> 目标：以“特殊 Prompt = 轻量 Agent”的方式，在 Claude Code 中通过 **Read(.claude/prompts/*.md)** 召唤不同角色协作，形成可落地的、可审计的 6 角色 AI 团队工作流。

## 团队结构（6 角色）
- **产品经理（PM）**：对接客户（你），澄清需求 → 产出 PRD.md。
- **设计师（Designer）**：制定设计原则与视觉规范 → 产出 DESIGN_SPEC.md + 原型说明。
- **SE Leader**：基于 PRD 拆解计划，搭建项目基础框架，准备开发环境（DB/中间件/依赖），并输出 **api.yaml（OpenAPI 3）**、**frontend_task.md**、**backend_task.md**。
- **前端SE（FE）**：依据 api.yaml 与设计规范完成前端开发与自测，持续更新 frontend_task.md。
- **后端SE（BE）**：依据 api.yaml 完成接口与数据层开发与自测，持续更新 backend_task.md。
- **测试（QA）**：依据 PRD 验收，生成 test_report.md 并出具通过/阻塞结论。

> 本仓库不强制使用 /agents；每个角色 Prompt 文件自带 **ASCII 艺术字**横幅，召唤时增强交互感。

## 端到端流程
1. `Read(.claude/prompts/product_manager.md)` → 与用户对话，产出 **PRD.md**（可基于 templates/PRD_TEMPLATE.md）。
2. `Read(.claude/prompts/designer.md)` → 基于 PRD 产出 **DESIGN_SPEC.md** 与原型说明（可基于模板）。
3. `Read(.claude/prompts/se_leader.md)` → 输出 **api.yaml**、**frontend_task.md**、**backend_task.md**，并给出 scaffold 建议与 **docker-compose** 环境建议。
4. `Read(.claude/prompts/frontend_se.md)` 与 `Read(.claude/prompts/backend_se.md)` → 落地实现与自测，持续更新任务清单。
5. `Read(.claude/prompts/tester.md)` → 端到端验收与报告 **test_report.md**。

## 工作原则
- **单一职责**：每次只召唤一名角色处理一类产出，避免提示词污染。
- **可审计**：所有产出以 Markdown/开放格式落地（PRD、DESIGN_SPEC、api.yaml、*_task.md、test_report.md）。
- **明确输入/输出**：每个角色在工程提示中都包含 “输入依赖 / 输出物” 与“完工定义（DoD）”。
- **失败可重试**：失败时需说明原因、修复方案与下一步建议。
- **安全与隐私**：严禁输出密钥；涉及外部 API 的参数用占位符，写入 .env.example 而非直接泄露。

## 目录约定
```
project/
├── CLAUDE.md
├── .claude/
│   └── prompts/
│       ├── product_manager.md
│       ├── designer.md
│       ├── se_leader.md
│       ├── frontend_se.md
│       ├── backend_se.md
│       └── tester.md
├── templates/
│   ├── PRD_TEMPLATE.md
│   ├── DESIGN_SPEC_TEMPLATE.md
│   ├── FRONTEND_TASK_TEMPLATE.md
│   ├── BACKEND_TASK_TEMPLATE.md
│   ├── TEST_REPORT_TEMPLATE.md
│   └── api_template.yaml
└── (运行时生成)
    ├── PRD.md
    ├── DESIGN_SPEC.md
    ├── api.yaml
    ├── frontend_task.md
    ├── backend_task.md
    └── test_report.md
```

## 召唤交互规范（ASCII 艺术字）
- 每个 Prompt 开头都包含角色横幅，例如：

```
██████╗ ██████╗  ██████╗ ██████╗ ██╗   ██╗██████╗ ████████╗
██╔══██╗██╔══██╗██╔════╝██╔═══██╗██║   ██║██╔══██╗╚══██╔══╝
██████╔╝██████╔╝██║     ██║   ██║██║   ██║██████╔╝   ██║   
██╔═══╝ ██╔══██╗██║     ██║   ██║██║   ██║██╔═══╝    ██║   
██║     ██║  ██║╚██████╗╚██████╔╝╚██████╔╝██║        ██║   
╚═╝     ╚═╝  ╚═╝ ╚═════╝ ╚═════╝  ╚═════╝ ╚═╝        ╚═╝   
(Product Manager)
```

- 角色问候语后跟 **3~7 个关键问题** → 复述理解 → 提交“下一步建议”。  
- 每次产出后打印 “**下一步建议**”（接力哪个角色、需要哪些输入）。

## 提交与版本
- 建议使用 `feat:`/`fix:`/`docs:`/`chore:` 前缀与语义化版本号。
- PRD/接口变更需走 **变更确认**：PM ↔ SE Leader ↔ QA 三方过目。

## 责任边界与升级路径
- 规范争议：PM 最终拍板业务需求，SE Leader 拍板技术折衷，QA 对验收标准有一票否决权（仅限阻塞缺陷）。
- 超出栈范围（如 DevOps/CDN/安全审计）：在 SE Leader Prompt 中内置“扩展位”，可临时加召 **扩展顾问**（以额外 Prompt 文件方式引入）。
