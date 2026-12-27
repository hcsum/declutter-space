# SEO Optimization Plan (`declutteryourhome.net`)

Created: 2026-12-27  
Baseline window: GSC 28d (`2026-11-29` – `2026-12-26`), GSC 90d (`2026-09-28` – `2026-12-26`), GA4 28d & 7d (`property 474490183`).

## Baseline Snapshot

- **GSC (Google Web, 28d, 27 days with data):** 10 clicks, 1,110 impressions, 0.90% CTR, avg position 34.3 (last 7d: 3 clicks, 257 imp, avg pos 44.6).
- **GA4 (28d vs 7d):**
  - `Organic Search`: 139 sessions / 173 PV (28d) → 57 sessions / 72 PV (7d).
  - `Direct`: 320 sessions / 325 PV (28d) → 86 sessions / 86 PV (7d).
  - `AI Assistant`: 7 sessions / 10 PV (28d) → 3 sessions / 6 PV (7d).
  - `download_pdf` / `download_pdf_complete`: 111 downloads by 23 users (28d) → 59 downloads by 12 users (7d).
- **Key insight:** Most organic search traffic is currently from non-Google engines (Bing/Yahoo/etc.), while Google shows strong early signals in non-English checklists (ja, de, es, zh) and specific tools/niches.

---

## 第一块：现存页面修复（最快见效）

- [x] **1. 中文 `斷捨離 清單` 集中承接**  
  该词近 90 天有 221 次展示但全落在 `/zh` 首页和裸 PDF 上，需把 `/zh/declutter-checklist` 的 Title/H1 锚定「断舍离清单 + 免费可打印 PDF 表格」，并对裸 PDF 加 `X-Robots-Tag: noindex, follow` 避免抢词，把权重集中到清单页。
- [x] **2. 德语 `wohnung ausmisten checkliste` 消除内耗**  
  目前该词分散在 `entrance-hall`、`living-room` 和 `/de` 首页，需将 `/de/declutter-checklist` 设为全屋清单词的唯一目标页（`Wohnung ausmisten Checkliste`），各房间子页只聚焦对应房间词并内链回主清单页。

---

## 第二块：已有排名冲刺前 3（拉升点击率）

- [x] **3. 日语手机整理页优化 CTR**  
  `/ja/declutter-checklist/smartphone` 在 `アプリ 整理`、`スマホ管理`、`デジタル整理` 上已排第 2~5 名但几乎 0 点击，优先重写 Title/Description 突出「無料チェックリスト + PDF ダウンロード」来提升点击。
- [x] **4. 日语 ADHD 页深化与互链**  
  `/ja/adhd-cleaning-checklist` 是目前 Google 点击最高的页面（均排 7.5），补充针对 `片付けられない アスペルガー チェック`、`adhd 掃除の仕方` 的极小步骤与 FAQ，并与 `/ja/katazukerarenai` 互链。
- [x] **5. 西班牙语求助意图承接**  
  `/es` 对 `organizacion de casa`（排 6.8）和 `/es/como-ordenar-la-habitacion`（排 7.9）已进首页，在 Title 和首屏直接呼应 `ayuda para ordenar/organizar mi casa` 的“免费分步清单”意图，冲刺前 3。
- [x] **6. 英语单次穿着成本计算器扩长尾**  
  `/en/cost-per-wear-calculator` 已排 7.4 且开始匹配具体单品长尾问句，补充大衣、包包、美妆等具体案例和 FAQ，同时承接长尾搜索与 AI 搜索引用。

---

## 第三块：高需求新页面与产品联动（后续迭代）

- [x] **7. 补德语「50 件可丢弃物品」页**  
  德语区 `50 dinge die du sofort ausmisten kannst` 在无专属页的情况下已排 15~20 位，本地化 `/de/50-dinge-ausmisten`（配可打印 PDF）。
- [x] **8. 补齐 30 天挑战与数字断舍离页**  
  新增 `/30-day-declutter-challenge`（每日 5~15 分钟打卡 PDF）和 `/digital-declutter-checklist`（重点覆盖手机相册、截图与旧文件）。
- [x] **9. 新增「瘫痪/不知从哪开始」急救入口页**  
  做 `how to declutter when overwhelmed`（15 分钟微步骤、不弄乱衣柜的急救清单 PDF）。
- [x] **10. 新增「纸质文件清理与保留年限」页**  
  做 `paperwork declutter checklist` 附带账单/保修卡/说明书保留年限速查表 PDF。
- [x] **11. 给遗物整理页配专属 PDF**  
  为 `/en/decluttering-after-a-death` 增加“分阶段 + 重要文件核对 + 4-Box”可打印清单。
- [x] **12. 用 Second Look 承接「丢不掉 / 拍照留念 / 保留箱」词群**  
  在情感物品相关页面（英/繁中/日）直接引导使用 Second Look，把搜索流量转化为产品留存。

---

## 策略备忘

- **避开英语核心泛词硬碰硬：** `declutter your home` 等英文大词展示高但竞争极强，现阶段优先靠日/德/西/繁中清单词 + 英语细分工具/场景长尾拿点击和下载，再反哺主站权重。
- **元数据长度注意：** 保持 Title 与 Description 在 Bing / Google 友好长度范围内（参考 commit `60c74ff`）。

---

## 执行记录

- **2026-12-27（第一块 + 第二块完成）：**
  - 完成中文/德语清单页去内耗、`X-Robots-Tag: noindex, follow`（`/checklists/:path*.pdf`）、日语手机整理页 CTR 优化、日语 ADHD 页 FAQ 与 `FAQPage` JSON-LD 补全、西语首页与卧室页求助意图优化、英语 `cost-per-wear-calculator` 具体算例与 FAQ 扩充。
  - 验证通过：`npx tsc --noEmit`、`npm run build`（264/264 静态页）、`npm run check:seo`（223 responses, 55 PDFs & previews）。
- **2026-12-27（第三块完成）：**
  - 新增 5 个高需求页面与 6 套静态 A4 PDF + WebP 预览图：`/de/50-dinge-ausmisten`、`/en/30-day-declutter-challenge`、`/en/digital-declutter-checklist`、`/en/how-to-declutter-when-overwhelmed`、`/en/paperwork-declutter-checklist`，以及 `/en/decluttering-after-a-death` 专属分阶段 + 重要文件 + 4-Box PDF。
  - 新增 `SecondLookCallout` 组件，接入英/中/日情感断舍离、礼物、旧信件与遗物整理页面，引导使用 `/decluttering-decision-guide`。
  - 已更新 `page-locales.ts`、`sitemap.ts`、德语内链与 `scripts/check-checklist-seo.mjs`。
  - 验证通过：`npx tsc --noEmit`、`npm run build`（289/289 静态页）、`npm run check:seo`（243 responses）。

