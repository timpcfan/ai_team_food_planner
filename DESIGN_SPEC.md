# DESIGN_SPEC — 设计规范与原型
- 版本：v0.1.0
- 日期：2025-09-06
- 作者：设计师（AI）

## 设计原则 & 可访问性目标
- 清晰优先：以任务为中心（规划-采购-做菜-盘点）最短路径完成。
- 渐进暴露：先给结果与默认建议，再允许深入编辑（偏好/器材/排程）。
- 单手操作：拇指可达，核心操作置于底部（H5 Tab + 底部主按钮）。
- 离线友好：关键数据本地缓存；生成/识别中断可恢复与重试。
- 可靠反馈：LLM 生成采用流式/分步回显，OCR/ASR显示解析实时状态与可撤销。
- 可访问性：
  - 对比度≥4.5:1，正文最小 14px；触控目标≥44x44。
  - 使用系统字体与语义化标签，屏幕阅读器可读；键盘/开关均有清晰焦点态。

## Design Tokens（颜色/字体/间距/圆角/阴影/状态）
- 颜色（CSS 变量建议）：
  - `--color-primary: #2AA271`（健康绿，主色）
  - `--color-accent: #2FB4A8`（点缀青）
  - `--color-bg: #F7FAF9`，`--color-surface: #FFFFFF`
  - `--color-text: #111827`，`--color-subtle: #6B7280`
  - 语义：`--success: #10B981`，`--warning: #F59E0B`，`--error: #EF4444`，`--info: #3B82F6`
  - 分隔/描边：`--line: #E5E7EB`
- 字体：
  - 家族：`-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'PingFang SC', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`
  - 字号：12/14/16/18/20/24；正文 14/16，标题 18/20/24
- 间距：`4, 8, 12, 16, 20, 24, 32`（单位 px）
- 圆角：`--radius-sm: 6px`，`--radius-md: 8px`，`--radius-lg: 12px`
- 阴影（iOS 风格）：
  - `--shadow-sm: 0 1px 2px rgba(0,0,0,0.06)`
  - `--shadow-md: 0 2px 8px rgba(0,0,0,0.08)`
  - `--shadow-lg: 0 8px 24px rgba(0,0,0,0.12)`
- 状态：
  - 悬停（H5 减弱使用）：轻微明度变化；按压：缩放 0.98；禁用：不透明度 0.4。
  - 焦点：1px 内描边 + 2px 外发光（info 色）。

## 组件清单与属性表
- AppHeader：`title`，`back`，`actions[]`
- TabBar：`tabs=[计划, 库存, 清单, 器材]`，`active`
- PrimaryButton：`label`，`icon?`，`loading`，`disabled`
- Segmented：`options[]`（如 冷藏/冷冻/常温），`value`
- RecipeCard：`title`，`kcal`，`type`（staple/soup/dish），`method`（蒸/…），`servings`，`badges[]`（低卡/高蛋白），`onReplace`，`onDetail`
- PlanDayCard：`weekday`，`meals=[早/午/晚]`，`items[]`（含主食(0/1)、菜品列表(多)、可含汤），`targetServings`，`kcalTotal`，`includeStaple`，`includeSoup`，`lockable`
- EquipmentCard：`name`（设备名），`slots`（可同时烹饪数，内部代号：并发位），`usable`，`onEdit`
- IngredientRow：`name`，`qty`，`unit`，`location`，`expiry`
- QuantityInput：`value`，`unit`（可切换：克/个/盒/斤/千克），`step`
- Badge：`type`（expiry-warning/success/info），`text`
- GanttTimeline（排程时间线）：
  - `lanes=[设备-位]`（按设备的“可同时烹饪数”展开：设备A-位1/位2/位3…）
  - `items=[{id, laneId, label, startMin, endMin, deps[]}]`
  - 交互：缩放/水平滚动、碰撞高亮、冲突提示、重排（拖拽）
 - TagInput（偏好标签/自由文本摘要）：`value`（字符串/标签数组），`suggestions[]`
 - HouseholdPicker（家庭人数）：`adults`，`children`（用于份量推导）
- MealTargetBar（餐量目标条）：`targetServings`，`currentServings`，`stapleIncluded`
 - DishCountHint：`suggestedCount`（按 household 与 perCapita 推导）
 - Switch（设置开关）：`label`，`checked`（用于“是否需要汤”“主食必含”）
- UploadTile（入库渠道卡片）：`type`（订单截图/小票/实物/语音/手工），`status`（idle/processing/ok/error）
- OCRResultList：`items=[{name, qty, unit, confidence}]`，多选合并
- VoiceMic：`recording`，`asrText`，`slots={name, qty, unit}`
- Empty/Skeleton/Toast/Dialog 通用组件

## 页面原型说明（ASCII 线框 + 交互说明）
1) 首次配置（偏好 + 人数 + 器材）
```
[ Header ]  返回 | 首次配置
────────────────────────────────
 偏好（自由文本/标签，示例）
[ 仅蒸 ]  [ 低卡 ]  [ 少油 ]  [+ 添加…]
也可直接输入： ____________________________

家庭人数（默认）
成人  [ 2 ][-][+]
儿童  [ 1 ][-][+]（按 0.5 成人份计算）

器材
 [设备A] 可同时烹饪数(3)  [－][3][＋]   [可用 ✓]
 [设备B] 可同时烹饪数(1)  [－][1][＋]   [可用 ✓]

 [ 继续 → ]（主按钮）
```
- 交互：主按钮固定底部；输入有即时校验；后续可在“器材”页调整。
  设置项（可稍后在设置中修改）：
  [✓] 主食必含   [✓] 是否需要汤

2) 周计划（首页/计划）
```
[ Header ] 周计划        (⟳ 生成)
────────────────────────────────
 周一  目标餐量：2.5 人份   主食：开｜汤：开
      早：主食｜馒头 2 个；菜品｜蒸鸡蛋；菜品｜清蒸青菜  [时间线][替换][锁定]
      午：主食｜米饭（需烹饪）；菜品｜清蒸鱼；菜品｜西兰花  [时间线]
      晚：主食｜红薯；菜品｜紫菜蛋花汤；菜品｜凉拌黄瓜     [时间线]
 周二  …

[ 重新生成 ]（流式回显：逐天填充；可随时取消）
 底部 Tab：计划 | 库存 | 清单 | 器材
```
- 交互：
  - 生成采用流式：骨架占位 → 日/餐逐步填充；
  - [替换] 单餐重生成；[锁定] 在下次生成中保留；
  - [时间线] 进入排程页。

3) 单餐排程（时间线）
```
[ Header ] 周一·午餐：清蒸鱼 + 西兰花 + 米饭
预计总时长：22 分钟       (⟳ 重排)
────────────────────────────────
 设备  设备A-位1 |■■ 清蒸鱼 0-12  |   |■■ 静置 15-20|
       设备A-位2 |■■ 西兰花 0-8   |   |             |
       设备B-位1 |■■ 米饭 0-20    |   |             |

 关键步骤：解冻→腌制(可并行)→上锅→静置→装盘
 [ 开始烹饪 ]    [ 查看步骤详情 ]
```
- 交互：冲突高亮；支持拖拽重排；按设备“可同时烹饪数”展开位；偏好由自由文本传递给 LLM 作为上下文。

4) 库存
```
[ Header ] 库存
分段： 冷藏 | 冷冻 | 常温
────────────────────────────────
 西兰花     500 g   冷藏   [3天到期]
 鸡蛋       10  个  冷藏   [新鲜]
 …
[ + 入库 ] → 入库方式（订单截图/小票/实物/语音/手工）
```
- 交互：到期前3天标黄；入库后可合并同名；支持批量出库（做菜扣减）。

5) 入库方式 Hub（P1）
```
[ Header ] 入库
────────────────────────────────
 [ 订单截图 ]  [ 购物小票 ]  [ 实物拍照 ]
 [ 语音输入 ]  [ 手工输入 ]
```
- 订单截图/小票：上传→OCR→结果列表（可编辑、置信度显示）→批量确认；
- 实物拍照：拍照→识别分类→数量单位→确认；
- 语音：按住说话→即时转写→结构化槽位→确认；
- 手工：近采模板与常用单位快速选择；≤3次点击完成。

6) 购物清单
```
[ Header ] 购物清单   (来自本周计划差额)
────────────────────────────────
 [ ] 西兰花  1 棵
 [ ] 鲈鱼    1 条
 [ 全选已购 ]   [ 同名合并 ]
```

7) 器材管理
```
[ Header ] 器材
────────────────────────────────
 设备A     可同时烹饪数(3)   [编辑]
 设备B     可同时烹饪数(1)   [编辑]
 [ + 添加器材 ]
```

## 上下文结构（前端→LLM）
- preferences_text：自由文本/标签拼接，示例：“只用蒸，低卡，少油，忌口：香菜”。
- household：`{ adults: 2, children: 1 }`（儿童按 0.5 成人份折算）。
- meal_targets：`{ breakfast: servings, lunch: servings, dinner: servings }`（从 household 推导，可在设置中微调）。
- staple_required：布尔（默认 true）。
- soup_required：布尔（默认 false，可全局/按餐覆盖）。
- equipment：`[{ name: string, slots: number, usable: boolean }]`（“slots=可同时烹饪数”）。
- per_capita_dish_ratio：数值，默认 1.0（份/人），用于估算菜品数量。
- expected_outputs：每餐需满足 `targetServings`；若 `staple_required=true`，包含主食；若 `soup_required=true`，菜品中至少包含一种汤类；其余菜品不区分主/配，仅作为“菜品列表”。

## 响应式与国际化注意点
- 机型：iPhone 12/13/14/15 逻辑分辨率适配，刘海/底部安全区处理（`env(safe-area-inset-*)`）。
- 方向：竖屏优先；时间线支持横向滚动；不强制横屏。
- 键盘：输入区域上移，提供“完成/下一项”；长列表使用虚拟滚动。
- 文案与长度：中文优先；保留英文 fallback；单位中英转换（g/克、kg/千克、piece/个）。
- 无障碍：为图标与时间线条目标注 aria-label；颜色+图形双编码表达状态。

## 资源与命名规范
- Tokens：`tokens/color.*.json`，`--color-*`，`--space-*`，`--radius-*`
- Icons：`ic_tab_plan.svg`，`ic_tab_inventory.svg`，`ic_tab_list.svg`，`ic_tab_equipment.svg`，`ic_replace.svg`，`ic_lock.svg`，`ic_ocr.svg`，`ic_mic.svg`
- 图片：占位 `img/placeholder_recipe@2x.jpg`
- 原型命名：`wireframe/onboarding_v1`, `wireframe/plan_v1`, `wireframe/schedule_v1`, `wireframe/intake_v1`

## 变更记录
- v0.1.0（2025-09-06）：首版设计规范与线框，覆盖 MVP（器材管理、周计划、时间线、库存与多渠道入库 Hub）。
- v0.2.0（2025-09-06）：简化器材为单一属性“可同时烹饪数（slots）”；偏好改为自由文本+标签并加入家庭人数；周计划每餐满足餐量且包含主食（如蒸米饭）。
