import { access, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";
import {
  cleaningDays,
  dailyCleaningTasks,
  monthlyCleaningTasks,
  weeklyCleaningTasks,
  weekendCleaningTasks,
} from "../src/lib/cleaning-plan.ts";
import { buildWeeklyPlanCsv } from "../src/lib/cleaning-plan-csv.ts";

// Static PDF + CSV for /es/plan-de-limpieza-semanal. Run after editing
// src/lib/cleaning-plan.ts so the printed sheet and the page share one source.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "public/checklists/es");
const base = resolve(output, "plan-de-limpieza-semanal");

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
if (!executablePath)
  throw new Error("Install Chrome or set CHROME_PATH to its executable.");

const weekRows = (tasks) =>
  cleaningDays
    .map(
      (day, index) => `
      <tr>
        <td class="check"><span class="box"></span></td>
        <td class="day">${escapeHtml(day)}</td>
        <td class="task">${escapeHtml(tasks[index])}</td>
        <td class="owner"></td>
      </tr>`,
    )
    .join("");

const listItems = (tasks) =>
  tasks
    .map(
      (task) =>
        `<li><span class="box"></span><span>${escapeHtml(task)}</span></li>`,
    )
    .join("");

const sheet = ({ title, intro, tasks, showDaily, tip, noteLines, page, total }) => `
  <section class="sheet">
    <header>
      <p class="brand">DECLUTTER YOUR HOME</p>
      <p class="edition">PLANTILLA SEMANAL · ES</p>
    </header>
    <h1>${escapeHtml(title)}</h1>
    <p class="intro">${escapeHtml(intro)}</p>
    <p class="week">Semana del <span class="line"></span></p>
    <table>
      <thead>
        <tr><th class="check">Hecho</th><th class="day">Día</th><th class="task">Zona y tarea</th><th class="owner">Responsable</th></tr>
      </thead>
      <tbody>${weekRows(tasks)}</tbody>
    </table>
    ${
      showDaily
        ? `<section class="block">
            <h2>Cada día: repaso de 5 a 10 minutos</h2>
            <ul>${listItems(dailyCleaningTasks)}</ul>
          </section>
          <section class="block">
            <h2>Este mes: elige una sola tarea</h2>
            <ul>${listItems(monthlyCleaningTasks)}</ul>
          </section>`
        : ""
    }
    ${
      tip
        ? `<section class="block">
            <h2>${escapeHtml(tip.heading)}</h2>
            <ul>${listItems(tip.items)}</ul>
          </section>`
        : ""
    }
    <div class="notes"><p>Notas: lo que se aplaza y cuándo se retoma</p>${Array.from(
      { length: noteLines },
      () => "<div></div>",
    ).join("")}</div>
    <footer>
      <a href="https://declutteryourhome.net/es/plan-de-limpieza-semanal">declutteryourhome.net/es/plan-de-limpieza-semanal</a>
      <span>Página ${page} de ${total}</span>
    </footer>
  </section>`;

const sheets = [
  sheet({
    title: "Plan de limpieza semanal",
    intro:
      "Una zona por día, con un repaso corto y un espacio para el responsable. Escribe la semana, reparte las tareas antes de empezar y deja por escrito lo que se aplaza.",
    tasks: weeklyCleaningTasks,
    showDaily: true,
    noteLines: 7,
    page: 1,
    total: 2,
  }),
  sheet({
    title: "Plan de limpieza del fin de semana",
    intro:
      "Mantenimiento corto de lunes a viernes y dos bloques el sábado o el domingo. Ajusta el alcance al tiempo y la energía que tengas, no a la casa ideal.",
    tasks: weekendCleaningTasks,
    showDaily: false,
    tip: {
      heading: "Cómo sacar los dos bloques adelante",
      items: [
        "El viernes, deja los productos y los trapos a mano y despeja las superficies de la cocina y el baño.",
        "Haz una pausa de quince minutos entre un bloque y otro; si se encadenan, la calidad baja y el cansancio sube.",
        "Si solo tienes una hora, haz el bloque 1 y pasa el 2 a la semana siguiente. Media limpieza hecha vale más que una completa aplazada.",
      ],
    },
    noteLines: 5,
    page: 2,
    total: 2,
  }),
].join("");

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Plan de limpieza semanal para imprimir</title><style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; color: #002d1c; font-family: Arial, "Helvetica Neue", sans-serif; }
  .sheet { width: 210mm; height: 297mm; padding: 14mm 15mm 10mm; display: flex; flex-direction: column; background: #fff; break-after: page; }
  .sheet:last-child { break-after: auto; }
  header, footer { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
  header { padding-bottom: 12px; border-bottom: 2px solid #2b694d; }
  .brand { font-size: 11px; letter-spacing: 2px; font-weight: 700; }
  .edition { font-size: 12px; }
  h1 { font-size: 30px; line-height: 1.2; letter-spacing: -0.8px; margin: 20px 0 10px; }
  .intro { font-size: 14px; line-height: 1.55; color: #414844; margin: 0; }
  .week { font-size: 13px; margin: 14px 0 0; display: flex; align-items: flex-end; gap: 8px; }
  .week .line { flex: 1; border-bottom: 1px solid #7b9385; height: 16px; }
  table { width: 100%; border-collapse: collapse; margin-top: 14px; table-layout: fixed; }
  th { font-size: 10px; letter-spacing: 0.6px; text-transform: uppercase; color: #59615d; text-align: left; padding: 0 0 6px; border-bottom: 1px solid #2b694d; }
  td { padding: 9px 0; border-bottom: 1px solid #e7eadf; font-size: 12.5px; line-height: 1.4; vertical-align: top; }
  .check { width: 42px; }
  .day { width: 72px; font-weight: 700; }
  .owner { width: 108px; border-left: 1px solid #e7eadf; }
  .task { padding-right: 10px; }
  .box { display: inline-block; width: 15px; height: 15px; border: 1.4px solid #7b9385; border-radius: 2px; }
  .block { margin-top: 16px; }
  .block h2 { font-size: 13px; margin: 0 0 6px; }
  ul { list-style: none; margin: 0; padding: 0; }
  li { display: flex; align-items: flex-start; gap: 10px; font-size: 12px; line-height: 1.4; color: #28302c; padding: 3px 0; }
  .notes { margin-top: auto; padding-top: 14px; font-size: 11px; color: #59615d; }
  .notes div { height: 21px; border-bottom: 1px solid #e7eadf; }
  footer { margin-top: 14px; font-size: 10.5px; color: #59615d; }
  footer a { color: inherit; text-decoration: none; }
</style></head><body>${sheets}</body></html>`;

await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath, headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 794, height: 1123 },
    deviceScaleFactor: 1.5,
  });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const overflowing = await page
    .locator(".sheet")
    .evaluateAll((nodes) =>
      nodes.some((node) => node.scrollHeight > node.clientHeight + 1),
    );
  if (overflowing) throw new Error("Weekly plan print layout overflow");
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
} finally {
  await browser.close();
}

await writeFile(
  `${base}.csv`,
  buildWeeklyPlanCsv({
    versionLabel: "Un poco cada día",
    days: cleaningDays,
    tasks: weeklyCleaningTasks,
    dailyTasks: dailyCleaningTasks,
    monthlyTasks: monthlyCleaningTasks,
  }),
  "utf8",
);

console.log("es/weekly-plan: 2 PDF pages, preview, CSV");
