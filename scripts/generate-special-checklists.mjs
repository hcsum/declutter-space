import { access, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";
import {
  afterDeathChecklistPhases,
  de50DingeCategories,
  digitalDeclutterPhases,
  overwhelmedMicroZones,
  overwhelmedResetPhases,
  paperworkPurgeSteps,
  paperworkRetentionRows,
  thirtyDayChallengeWeeks,
} from "../src/lib/special-checklists.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const escapeHtml = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );

const candidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
let executablePath;
for (const candidate of candidates) {
  if (await access(candidate).then(() => true, () => false)) {
    executablePath = candidate;
    break;
  }
}
if (!executablePath) {
  throw new Error("Install Chrome or set CHROME_PATH to its executable.");
}

const baseCss = `
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #002d1c; font-family: Arial, "Helvetica Neue", sans-serif; }
  .sheet { width: 210mm; height: 297mm; padding: 13mm 14mm 10mm; display: flex; flex-direction: column; background: #fff; break-after: page; }
  .sheet:last-child { break-after: auto; }
  header, footer { display: flex; justify-content: space-between; align-items: center; gap: 14px; }
  header { padding-bottom: 10px; border-bottom: 2px solid #2b694d; }
  .brand { font-size: 10.5px; letter-spacing: 2px; font-weight: 700; margin: 0; }
  .edition { font-size: 11px; color: #414844; margin: 0; }
  h1 { font-size: 25px; line-height: 1.18; letter-spacing: -0.6px; margin: 14px 0 6px; }
  .intro { font-size: 12.5px; line-height: 1.5; color: #414844; margin: 0 0 12px; }
  h2 { font-size: 13px; color: #002d1c; margin: 11px 0 5px; padding-bottom: 3px; border-bottom: 1px solid #dcebdd; }
  .note { font-size: 11px; color: #59615d; margin: 0 0 5px; }
  ul { list-style: none; margin: 0; padding: 0; }
  li { display: flex; align-items: flex-start; gap: 8px; font-size: 11.5px; line-height: 1.38; color: #1a1c18; padding: 3px 0; border-bottom: 1px solid #f0f2ea; }
  li:last-child { border-bottom: none; }
  .box { flex: 0 0 13px; width: 13px; height: 13px; border: 1.4px solid #7b9385; border-radius: 2px; margin-top: 1.5px; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .card { background: #f9faf2; border: 1px solid #dfe4d7; border-radius: 8px; padding: 9px 11px; margin-top: 10px; }
  .card h2 { margin-top: 0; border-bottom: none; padding-bottom: 0; }
  table { width: 100%; border-collapse: collapse; margin-top: 8px; }
  th { font-size: 10px; letter-spacing: 0.5px; text-transform: uppercase; color: #59615d; text-align: left; padding: 5px 6px; border-bottom: 1.5px solid #2b694d; background: #f3f4ec; }
  td { font-size: 11px; line-height: 1.35; padding: 5.5px 6px; border-bottom: 1px solid #e7eadf; vertical-align: top; }
  .pill { display: inline-block; font-weight: 700; color: #002d1c; background: #dcebdd; border-radius: 4px; padding: 1.5px 6px; font-size: 10.5px; white-space: nowrap; }
  .day-col { width: 46px; font-weight: 700; color: #2b694d; }
  .min-col { width: 52px; color: #59615d; text-align: right; white-space: nowrap; }
  .chk-col { width: 24px; }
  footer { margin-top: auto; padding-top: 10px; border-top: 1px solid #e7eadf; font-size: 10px; color: #59615d; }
  footer a { color: inherit; text-decoration: none; }
`;

const wrapHtml = (lang, title, body) =>
  `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>${baseCss}</style></head><body>${body}</body></html>`;

const renderList = (items) =>
  `<ul>${items
    .map(
      (item) =>
        `<li><span class="box"></span><span>${escapeHtml(item)}</span></li>`,
    )
    .join("")}</ul>`;

const renderSheet = ({
  edition,
  title,
  intro,
  content,
  url,
  page,
  total,
  pageLabel = "Page",
  ofLabel = "of",
}) => `
  <section class="sheet">
    <header>
      <p class="brand">DECLUTTER YOUR HOME</p>
      <p class="edition">${escapeHtml(edition)}</p>
    </header>
    <h1>${escapeHtml(title)}</h1>
    ${intro ? `<p class="intro">${escapeHtml(intro)}</p>` : ""}
    <div>${content}</div>
    <footer>
      <a href="https://declutteryourhome.net${url}">declutteryourhome.net${url}</a>
      <span>${pageLabel} ${page} ${ofLabel} ${total}</span>
    </footer>
  </section>`;

const documents = [
  // 1. German: 50 Dinge ausmisten (2 pages)
  {
    locale: "de",
    slug: "50-dinge-ausmisten",
    lang: "de",
    title: "50 Dinge, die du sofort ausmisten kannst",
    html: (() => {
      const p1 = de50DingeCategories
        .slice(0, 3)
        .map(
          (cat) =>
            `<h2>${escapeHtml(cat.heading)}</h2>${renderList(cat.items)}`,
        )
        .join("");
      const p2 =
        de50DingeCategories
          .slice(3)
          .map(
            (cat) =>
              `<h2>${escapeHtml(cat.heading)}</h2>${renderList(cat.items)}`,
          )
          .join("") +
        `<div class="card">
          <h2>Die 4-Kisten-Regel für schnelles Ausmisten</h2>
          ${renderList([
            "Behalten: bekommt sofort seinen festen Platz zurück.",
            "Spenden / Verschenken: sauber verpacken und direkt einen Abgabetermin festlegen.",
            "Verkaufen: Frist von 2 Wochen setzen – danach weitergeben.",
            "Entsorgen: Müll noch heute nach draußen bringen; Medikamente & Elektro getrennt entsorgen.",
          ])}
        </div>`;
      return wrapHtml(
        "de",
        "50 Dinge, die du sofort ausmisten kannst",
        renderSheet({
          edition: "AUSMISTEN-CHECKLISTE · DE",
          title: "50 Dinge, die du sofort ausmisten kannst",
          intro:
            "Leichte Entscheidungen zum Warmwerden ohne emotionale Hürden. Hake jeden Punkt ab, den du heute aussortierst – schon 10 Minuten bringen sichtbare Entlastung.",
          content: p1,
          url: "/de/50-dinge-ausmisten",
          page: 1,
          total: 2,
          pageLabel: "Seite",
          ofLabel: "von",
        }) +
          renderSheet({
            edition: "AUSMISTEN-CHECKLISTE · DE",
            title: "50 Dinge ausmisten (Teil 2)",
            intro: "",
            content: p2,
            url: "/de/50-dinge-ausmisten",
            page: 2,
            total: 2,
            pageLabel: "Seite",
            ofLabel: "von",
          }),
      );
    })(),
  },

  // 2. English: 30-Day Declutter Challenge (2 pages)
  {
    locale: "en",
    slug: "30-day-declutter-challenge",
    lang: "en",
    title: "30-Day Declutter Challenge Printable Checklist",
    html: (() => {
      const renderWeeks = (weeks) =>
        weeks
          .map(
            (w) => `
          <h2>${escapeHtml(w.weekTitle)}</h2>
          <p class="note">${escapeHtml(w.subtitle)}</p>
          <table>
            <thead><tr><th class="chk-col"></th><th class="day-col">Day</th><th>5–15 Minute Mission</th><th class="min-col">Time</th></tr></thead>
            <tbody>
              ${w.days
                .map(
                  (d) =>
                    `<tr><td class="chk-col"><span class="box"></span></td><td class="day-col">Day ${d.day}</td><td>${escapeHtml(d.task)}</td><td class="min-col">${escapeHtml(d.minutes)}</td></tr>`,
                )
                .join("")}
            </tbody>
          </table>`,
          )
          .join("");

      return wrapHtml(
        "en",
        "30-Day Declutter Challenge",
        renderSheet({
          edition: "30-DAY CHALLENGE · EN",
          title: "30-Day Declutter Challenge",
          intro:
            "One small 5 to 15 minute mission per day—no dumping out whole closets. Miss a day? Pick up on the next line without starting over.",
          content: renderWeeks(thirtyDayChallengeWeeks.slice(0, 2)),
          url: "/en/30-day-declutter-challenge",
          page: 1,
          total: 2,
        }) +
          renderSheet({
            edition: "30-DAY CHALLENGE · EN",
            title: "30-Day Declutter Challenge (Weeks 3–4)",
            intro: "",
            content:
              renderWeeks(thirtyDayChallengeWeeks.slice(2)) +
              `<div class="card"><h2>3-Box Rule</h2><p class="note" style="margin:0">Keep a Trash bag, a Donate box, and a Put-Back basket nearby. Take donations out of the house every weekend so clutter never creeps back in.</p></div>`,
            url: "/en/30-day-declutter-challenge",
            page: 2,
            total: 2,
          }),
      );
    })(),
  },

  // 3. English: Digital Declutter Checklist (1 page)
  {
    locale: "en",
    slug: "digital-declutter-checklist",
    lang: "en",
    title: "Digital Declutter Checklist",
    html: wrapHtml(
      "en",
      "Digital Declutter Checklist",
      renderSheet({
        edition: "DIGITAL DECLUTTER · EN",
        title: "Digital Declutter Checklist",
        intro:
          "Clear phone photos, screenshots, downloads, and noisy apps in five calm phases. Back up first, then reclaim storage and focus.",
        content: digitalDeclutterPhases
          .map(
            (p) =>
              `<h2>${escapeHtml(p.heading)}</h2>${p.note ? `<p class="note">${escapeHtml(p.note)}</p>` : ""}${renderList(p.items)}`,
          )
          .join(""),
        url: "/en/digital-declutter-checklist",
        page: 1,
        total: 1,
      }),
    ),
  },

  // 4. English: Overwhelmed 15-Minute Emergency Reset (1 page)
  {
    locale: "en",
    slug: "overwhelmed-declutter-reset",
    lang: "en",
    title: "15-Minute Overwhelmed Declutter Reset",
    html: wrapHtml(
      "en",
      "15-Minute Overwhelmed Declutter Reset",
      renderSheet({
        edition: "EMERGENCY RESET · EN",
        title: "15-Minute Overwhelmed Declutter Reset",
        intro:
          "When you don't know where to start, shrink the target. One micro-zone, one timer, zero closet-dumping. Stop the moment the timer rings.",
        content:
          overwhelmedResetPhases
            .map(
              (p) =>
                `<h2>${escapeHtml(p.heading)}</h2>${p.note ? `<p class="note">${escapeHtml(p.note)}</p>` : ""}${renderList(p.items)}`,
            )
            .join("") +
          `<div class="card">
            <h2>8 Low-Stress Micro-Zones to Pick From</h2>
            <div class="grid2">
              ${renderList(overwhelmedMicroZones.slice(0, 4))}
              ${renderList(overwhelmedMicroZones.slice(4))}
            </div>
          </div>`,
        url: "/en/how-to-declutter-when-overwhelmed",
        page: 1,
        total: 1,
      }),
    ),
  },

  // 5. English: Paperwork Declutter & Retention Cheat Sheet (2 pages)
  {
    locale: "en",
    slug: "paperwork-declutter-checklist",
    lang: "en",
    title: "Paperwork Declutter Checklist & Retention Cheat Sheet",
    html: wrapHtml(
      "en",
      "Paperwork Declutter Checklist",
      renderSheet({
        edition: "PAPERWORK CHEAT SHEET · EN",
        title: "Paperwork Retention Cheat Sheet",
        intro:
          "How long to keep household bills, warranties, manuals, and tax records before shredding. General household guide—verify local tax or legal requirements when unsure.",
        content: `<table>
          <thead><tr><th style="width:32%">Document Type</th><th style="width:18%">Keep For</th><th>What to Do</th></tr></thead>
          <tbody>
            ${paperworkRetentionRows
              .map(
                (r) =>
                  `<tr><td><strong>${escapeHtml(r.category)}</strong></td><td><span class="pill">${escapeHtml(r.keepFor)}</span></td><td>${escapeHtml(r.action)}</td></tr>`,
              )
              .join("")}
          </tbody>
        </table>`,
        url: "/en/paperwork-declutter-checklist",
        page: 1,
        total: 2,
      }) +
        renderSheet({
          edition: "PAPERWORK PURGE · EN",
          title: "Step-by-Step Paperwork Declutter Checklist",
          intro:
            "Clear paper piles without fear of throwing away something important. Work in one 20-minute batch.",
          content:
            `<h2>6-Step Paper Purge</h2>${renderList(paperworkPurgeSteps)}` +
            `<div class="card"><h2>Safety Net: The "Review — Next Year" Folder</h2><p class="note" style="margin:0">Not sure if a document matters? Place it in one dated folder. If you never open it for 12 months, you can shred it with confidence.</p></div>`,
          url: "/en/paperwork-declutter-checklist",
          page: 2,
          total: 2,
        }),
    ),
  },

  // 6. English: Decluttering After a Death Checklist (2 pages)
  {
    locale: "en",
    slug: "decluttering-after-a-death-checklist",
    lang: "en",
    title: "Gentle Checklist for Decluttering After a Death",
    html: wrapHtml(
      "en",
      "Gentle Checklist for Decluttering After a Death",
      renderSheet({
        edition: "GENTLE ESTATE GUIDE · EN",
        title: "Decluttering After a Death: Gentle Checklist",
        intro:
          "Sorting a loved one's belongings is grief work, not a weekend chore. Start with vital paperwork, move at your own pace, and pause whenever you need to.",
        content: afterDeathChecklistPhases
          .slice(0, 2)
          .map(
            (p) =>
              `<h2>${escapeHtml(p.heading)}</h2>${p.note ? `<p class="note">${escapeHtml(p.note)}</p>` : ""}${renderList(p.items)}`,
          )
          .join(""),
        url: "/en/decluttering-after-a-death",
        page: 1,
        total: 2,
      }) +
        renderSheet({
          edition: "GENTLE ESTATE GUIDE · EN",
          title: "Adapted 4-Box Method & Room Order",
          intro: "",
          content:
            afterDeathChecklistPhases
              .slice(2)
              .map(
                (p) =>
                  `<h2>${escapeHtml(p.heading)}</h2>${p.note ? `<p class="note">${escapeHtml(p.note)}</p>` : ""}${renderList(p.items)}`,
              )
              .join("") +
            `<div class="card"><h2>Reminder</h2><p class="note" style="margin:0">Keeping a few meaningful pieces honors your loved one far better than keeping unopened boxes. You never have to finish everything in one day.</p></div>`,
          url: "/en/decluttering-after-a-death",
          page: 2,
          total: 2,
        }),
    ),
  },
];

const browser = await chromium.launch({ executablePath, headless: true });
try {
  for (const doc of documents) {
    const outDir = resolve(root, "public/checklists", doc.locale);
    await mkdir(outDir, { recursive: true });
    const base = resolve(outDir, doc.slug);
    const page = await browser.newPage({
      viewport: { width: 794, height: 1123 },
      deviceScaleFactor: 1.5,
    });
    await page.setContent(doc.html);
    await page.evaluate(() => document.fonts.ready);
    const overflowing = await page
      .locator(".sheet")
      .evaluateAll((nodes) =>
        nodes.some((node) => node.scrollHeight > node.clientHeight + 1),
      );
    if (overflowing) {
      throw new Error(`Print layout overflow in ${doc.locale}/${doc.slug}`);
    }
    await page.pdf({
      path: `${base}.pdf`,
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
    const preview = await page.locator(".sheet").first().screenshot();
    await sharp(preview)
      .resize({ width: 960 })
      .webp({ quality: 85 })
      .toFile(`${base}.webp`);
    await page.close();
    console.log(`Generated ${doc.locale}/${doc.slug}.{pdf,webp}`);
  }
} finally {
  await browser.close();
}
