# 清单 PDF 扩充 + 下载入口优化 — 执行计划

写于 2026-11-18。所有数字来自 GA4（property `474490183`，时区 America/Los_Angeles）与 Search Console（`sc-domain:declutteryourhome.net`），窗口以文中标注为准。

## 0. 目标

把「下载清单 PDF」做成站点的主转化动作。理由是现有流量已经在这么做，但供给和入口都不够：

- 90 天 `download_pdf` 48 次 / 约 20 个用户，全部集中在 checklist 区域页；同期 organic search 只有 372 sessions——下载是这台站点目前唯一跑得通的转化。
- 11 个清单区域里只有 3 个有真正的静态 PDF，另外 8 个只能靠浏览器端现场生成。

## 1. 现状

### 1.1 供给：3 个静态 PDF，8 个区域 404

`src/lib/checklist/printables.json` 的 `areas` 只有 `kitchen` / `bedroom` / `closets`，脚本按 `copy` 的 5 种语言生成，共 15 个文件（`public/checklists/<locale>/<slug>-declutter-checklist.{pdf,webp}`）。

线上逐个验证过（2026-11-18，`/en/declutter-checklist/<area>` 页面 + 对应 `/checklists/en/<area>-declutter-checklist.pdf`）：

| 区域 | 页面 | 静态 PDF | 条目数（5 语言一致） |
|---|---|---|---|
| kitchen | 200 | 200 | 29 |
| bedroom | 200 | 200 | 36 |
| closets | 200 | 200 | 10 |
| entrance-hall | 200 | **404** | 24 |
| living-room | 200 | **404** | 26 |
| bathroom-laundry | 200 | **404** | 13 |
| smartphone | 200 | **404** | 14 |
| balcony | 200 | **404** | 10 |
| life-philosophy | 200 | **404** | 10 |
| home-office | 200 | **404** | 7 |
| kids-items | 200 | **404** | 7 |

`src/const/declutter-checklist*.json` 五份数据的区域顺序一致、每个区域的 items 数在 5 种语言里完全相等，所以补 PDF **不需要翻译工作**，只受 `scripts/generate-checklist-assets.mjs` 的完整性校验（`items.length` 必须一致）约束。

### 1.2 两条下载路径

| 路径 | 代码 | 触发条件 | 现状问题 |
|---|---|---|---|
| 静态 PDF | `src/components/ChecklistPdfLink.tsx`（`format: "static_pdf"`） | 该 slug 在 `printables.json` 里 | 只有 3 个区域有 |
| 前端生成 | `src/app/[lang]/declutter-checklist/components/AreaChecklistSection.tsx` `downloadPdf()`（html2canvas + jsPDF） | 所有区域页 | 慢、图片型 PDF、移动端易失败，失败静默 fallback 到 `window.print()` |

### 1.3 入口缺口

- `ChecklistPrintable`（区域页顶部下载卡片，`[slug]/page.tsx:319`）拿不到 resource 时返回 `null` → 8 个区域页**顶部没有下载位**。
- `ChecklistResources`（`[slug]/page.tsx:353`）在每个页面渲染另外 3 个可下载区域的交叉推荐，所以页面看起来「有下载入口」，但都不是本页清单。
- 文章页 `how-to-declutter-*` 90 天 87 sessions（sentimental-items 37 / your-kitchen 28 / your-bathroom 22），页面只链到清单页，没有 PDF 按钮。
- `/es/rutina-de-limpieza-del-hogar`（28 天 15 sessions / 66s）、`/es/plan-de-limpieza-semanal`（9 / 57s）、`/ja/adhd-cleaning-checklist`（10 / 61s）参与度最高，但 0 下载，没有清单出口。
- `/de/*` 90 天 3 sessions、GSC 0 曝光，不值得为德语单独投入。

### 1.4 埋点缺陷（会影响后面判断效果）

`AreaChecklistSection.tsx:287` 在开始生成 PDF **之前**就发 `download_pdf`，且不带 `format` / `locale`。所以现在的 48 次里混着「点了按钮但生成失败」的情况，也无法把静态下载和现场生成分开统计。`ChecklistPdfLink` 带 `format` 但不带 `locale`。

### 1.5 需求排序依据（90 天 `download_pdf`）

| 区域 | 下载次数 | 用户 | 备注 |
|---|---|---|---|
| bedroom | 8 | 5 | 已有 PDF |
| hub `/en/declutter-checklist` | 7 | 3 | 已有 |
| closets | 4 | 2 | 已有 |
| kitchen | 4 | 4 | 已有 |
| **bathroom-laundry** | 3 | 3 | 无 PDF，已在忍受现场生成 |
| **entrance-hall** | 3 | 3 | 无 PDF |
| **living-room** | 3 | 3 | 无 PDF，80s 停留 |
| balcony / home-office / kids-items / life-philosophy / smartphone | 各 1 | 各 1 | 无 PDF，条目偏薄 |

---

## 2. 阶段 1：补齐 3 个区域的静态 PDF（优先做）

范围：`entrance-hall`、`living-room`、`bathroom-laundry` × 5 语言 = 15 个 PDF + 15 个 webp 预览。

改动：

1. `src/lib/checklist/printables.json` → `areas` 追加：
   ```json
   { "slug": "entrance-hall", "sourceCategory": "Entrance Hall" },
   { "slug": "living-room", "sourceCategory": "Living Room" },
   { "slug": "bathroom-laundry", "sourceCategory": "Bathroom & Laundry" }
   ```
2. 视生成效果决定是否在 `titleOverrides` 里覆盖标题。默认模板是 `<area> Declutter Checklist` / `<area>断舍离清单` / `<area>片付けチェックリスト` / `Lista para ordenar: <area>` / `<area>: Ausmisten-Checkliste`，现有 `closets` 的英文就用了 override 才读顺。
3. 生成资源：`npm run assets:checklists`（Playwright + 本机 Chrome + sharp）。

验收：

- `public/checklists/{en,zh,ja,es,de}/` 各多出 3 个 pdf + 3 个 webp，文件非 0 字节。
- 逐份抽查：页数 = `ceil(items / 12)`（entrance-hall 2 页、living-room 3 页、bathroom-laundry 2 页）、条目数与 `src/const` 一致、中日韩字形无缺字、德语长词不溢出、页脚链接指向正确 locale。
- `npm run build` 通过；本地起服务后 `/en/declutter-checklist/entrance-hall` 顶部出现 `ChecklistPrintable` 卡片，`/checklists/en/entrance-hall-declutter-checklist.pdf` 返回 200。
- hub `/en/declutter-checklist` 的网格从 3 张变 6 张。

预计 0.5 天（生成 + 人工抽查 15 份 PDF 占大头）。

## 3. 阶段 2：入口补齐

按性价比排序，每条独立可上线：

1. **文章页 PDF CTA**（最大增量，87 sessions/90 天完全没有出口）
   - `how-to-declutter-your-kitchen` → `kitchen`，`your-bathroom` → `bathroom-laundry`，`your-bedroom` → `bedroom`，`your-closet` → `closets`，`your-living-room` → `living-room`，`your-home-office` → `home-office`。
   - 用现有 `ChecklistPdfLink`，`source` 新增 `"article"`（需要同步放宽 props 联合类型），并补 `locale` 参数（见阶段 3）。
   - **需要决策**：`how-to-declutter-sentimental-items` 是流量第一的文章（37 sessions），但没有对应区域。二选一：映射到 `life-philosophy` 的 PDF，或者新做一份 sentimental checklist（后者需要 5 语言 × 新条目，成本高，建议先映射）。
2. **西语/日语计划类页面 CTA**：`/es/rutina-de-limpieza-del-hogar`、`/es/plan-de-limpieza-semanal`、`/ja/adhd-cleaning-checklist` 各加一个指向对应语言清单页 PDF 的按钮（ja 只有 kitchen/bedroom/closets 有 PDF 的话，先指 kitchen 或等阶段 1 补齐后指 bathroom-laundry）。
3. **hub 网格排序按数据**：`printableAreas` 顺序改成 bedroom / kitchen / closets / entrance-hall / living-room / bathroom-laundry，前两个是 90 天下载和流量最高的。
4. **thin 区域的清单页加引导**：`home-office`（7 条）、`kids-items`（7 条）等页面的下载按钮文案改成「在线勾选」优先，避免用户下到一张半空的纸。

## 4. 阶段 3：埋点修正（与阶段 2 同批上线，否则看不到阶段 1/2 的效果）

- `AreaChecklistSection.tsx`：`download_pdf` 从「点击即发」改成生成成功后发；或拆成 `download_pdf_start` + `download_pdf_complete`，两者都带 `{ format: "generated", locale, area }`。
- `ChecklistPdfLink.tsx`：参数补 `locale`，保持 `format: "static_pdf"`。
- 判定标准：上线一周后 GA4 能按 `format` 拆出静态/生成两路，`complete/start` 比率反映移动端生成失败率。
- 注意事项：新增 event 参数需要在 GA4 里注册自定义维度后才能在报表里分组；不改动已有事件名，避免历史数据断档。

## 5. 阶段 4：薄区域扩条目（可延后，取决于阶段 1 后的下载数据）

`home-office` 7 条、`kids-items` 7 条、`balcony` 10 条、`life-philosophy` 10 条、`smartphone` 14 条，做成一页纸价值偏低。扩到 20+ 条再进 `printables.json`。

约束：`src/const/declutter-checklist*.json` 必须五份同步改，且同一区域的 items 数必须完全相等，否则 `generate-checklist-assets.mjs` 会直接报 `Incomplete checklist translation`。

## 6. 上线后的观察指标

基线（截至 2026-11-17）：

- 90 天：`download_pdf` 48 次 / 20 用户；organic search 372 sessions；站点总 sessions 90 天约 600。
- 28 天：organic search 157 sessions、`download_pdf` 27 次 / 9 用户；Bing 占搜索流量 71%，Google 8 sessions。

上线 2 周 / 4 周后对比：

1. `download_pdf_complete` 总量与按 `format` 的分布（静态占比应该从 0 抬到多数）。
2. 新增 3 个区域的下载数（`bathroom-laundry` / `entrance-hall` / `living-room` 90 天各 3 次，是判断补齐是否有效的直接指标）。
3. 区域页 sessions → 下载的事件用户比（per-page，不做跨语言求和）。
4. 文章页 `how-to-declutter-*` 的下载数与 GSC 曝光，确认 CTA 没伤害阅读指标。
5. es/ja 计划页的下载是否从 0 起来。

## 7. 明确不做

- 不重构 `AreaChecklistSection` 的交互逻辑，`window.print()` fallback 保留。
- 不为德语单独优化（90 天 3 sessions、0 曝光）。
- 不新增清单区域，先把现有 11 个区域的供给补齐。
- 不加 offset/limit 分页、不改清单数据结构。

## 8. 风险

| 风险 | 处理 |
|---|---|
| 生成脚本依赖本机 Chrome + playwright-core + sharp | 生成在本地跑，产物提交进 `public/`；CI 不跑生成 |
| 中日韩字体缺失导致方框字 | 抽查时放大看 ja/zh 的 chrome 首屏；脚本字体栈已有 PingFang SC / Hiragino Sans |
| 德语长词溢出 A4 | 抽查 de 的 bathroom-laundry（`Badezimmer & Wäscherei` 类长词） |
| 生成 PDF 体积大 | 复用现有 1.5x deviceScaleFactor + webp 85，不额外调高 |
| 阶段 1 上线但埋点没改，效果无法归因 | 把阶段 3 和阶段 1 放同一批发布 |

## 9. 执行记录（2026-11-18）

- [x] 阶段 1：新增 entrance-hall / living-room / bathroom-laundry × 5 语言，共 15 个 PDF + 15 张 WebP 预览；站点现有 6 个可打印区域、30 个 PDF。复用原有文本型 A4 模板，生成过程通过五语言完整性及版面溢出校验。
- [x] 阶段 2：新区域自动接入顶部下载卡片、清单总页、交叉推荐；5 个已有 PDF 的房间指南首屏加入直下按钮；sentimental-items 提供明确标注的卧室 / 衣柜清单；两篇西语计划页和日语 ADHD 页增加相关区域下载与在线入口。其余薄区域顶部突出在线使用，现场导出统一标为「导出我编辑后的清单」。
- [x] 阶段 3：两路统一发送 `download_pdf_start`，成功交给浏览器后发送原 `download_pdf` 和新增 `download_pdf_complete`，均包含 `{ source, area, format, locale }`。静态下载先检查 PDF 响应并读取文件，再交给浏览器；预览图下载同样埋点。生成失败保留 `window.print()`，不发送成功事件。`complete` 表示浏览器接收下载，不表示用户最终保存到磁盘。
- [x] 验证：`npm run build` 通过（仅现有页面的 img lint 警告）；`npm run check:seo` 通过 140 个响应检查，覆盖全部 30 个 PDF 及预览和新增文章链接；浏览器验证静态下载防重复点击、两路成功事件参数、生成失败仅上报 start 并打印回退；5 个代表页面在 390px iframe 视口无横向溢出；人工抽查 ja / zh / de 预览。
- [x] GA4 property `474490183` 已注册 4 个事件范围自定义维度：PDF format (`format`)、Checklist locale (`locale`)、Checklist area (`area`)、Checklist source (`source`)。
- [x] 按后续「do them all」指令提前执行阶段 4：home-office / kids-items / balcony / life-philosophy / smartphone 均扩充至 21 项，五语言同步追加；现有条目顺序保留，全部 11 区域已提供静态 PDF（55 个 PDF + 55 张预览）。家庭办公室文章同步增加 PDF 按钮。

### 首页清单区块

- [x] `ChecklistResources` 增加可选 `variant="home"` 与 `featured`，默认内页样式及完整列表保留。首页使用同一卡片，前 6 个房间按 bedroom → kitchen → closets → entrance-hall → living-room → bathroom-laundry 排序，其余 5 个区域通过 hub 访问。
- [x] en / zh 放在 `#room-by-room` 与 `#beyond-rooms` 之间；es / ja 的独立首页布局放在对应指南区块后；de 复用同一组件附加到现有指南布局，无新卡片设计。hero 保留原样。
- [x] 标题及简介复用五语言 copy；德语简介改为不限定房间名；缩略图默认懒加载，首页下载统一带 `source=home` 和当前 `locale` / `area`。
- [x] 最新 `npm run build` 通过；`npm run check:seo` 通过 223 个响应检查，覆盖全部 55 份 PDF、预览、文章及五语言首页的 6 张卡片；五语言首页 390px 单列、无横向溢出、图片懒加载及实际下载 start / success / complete 参数均通过浏览器检查。
- [x] 在 Google Calendar 安排 2026-11-25、2026-12-02、2026-12-16 的 09:00–09:30 检查（按日历时区，提前 15 分钟提醒）。事项含 GA4 / 执行计划链接及指标；4 周事项明确首页若仍 0 下载则缩成一张卡或撤掉。
### 上线验证

- [x] 功能提交 `9c0f6b4` 已推送 `main`，Vercel 生产部署成功：<https://vercel.com/hcsums-projects/declutter-space/9xGYpV4FGRm1mTSmSrtFB4JXWZEF>。
- [x] 生产站点运行 `SEO_BASE_URL=https://declutteryourhome.net npm run check:seo`，223 个响应检查通过，覆盖 55 份 PDF、预览、首页和文章下载入口。
- [x] 生产日语首页实际下载验证：`/checklists/ja/bedroom-declutter-checklist.pdf`，浏览器依次收到 `download_pdf_start` / `download_pdf` / `download_pdf_complete`，参数为 `{ source: "home", locale: "ja", area: "bedroom", format: "static_pdf" }`。GA4 四个维度已确认保存；DebugView 尚未显示测试设备，不能据此声称报表已经收到测试事件，留在一周检查中确认。
- [x] 上线前后 hero 截图一致；首页卡片图片均为 lazy，首屏无清单缩略图请求，CLS 为 0。Lighthouse 13.6 手机性能分 65 → 87 / 83；实际观测 LCP 2.56s → 1.23s / 1.13s，但模拟 LCP 2.44s → 3.16s / 3.51s。
- [ ] **模拟 LCP 无回退这一验收项尚未通过**：实测与模拟结果方向不同，需进一步进行受控前后对比，不能只根据性能总分宣称通过。
- 开发服务器：`npm run dev -- --port 3001`，<http://localhost:3001/en>（3000 已有其他服务）。
