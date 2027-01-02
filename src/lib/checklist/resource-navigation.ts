import type { Locale } from "@/i18n/config";
import { isPageAvailable } from "@/i18n/page-locales";
import { checklistSeoContent } from "./seo-content";

export const resourceNavigationCopy = {
  de: {
    title: "Wohnung ausmisten Checkliste (kostenloses PDF)",
    intro:
      "Lade ein deutsches PDF direkt herunter oder bearbeite die Liste online. Ohne Anmeldung bleiben Änderungen und Fortschritt in diesem Browser gespeichert. Melde dich nur an, wenn du die Cloud-Sicherung nutzen möchtest.",
    online: "Online-Checkliste starten",
    downloads: "Kostenlose PDF-Checklisten ansehen",
    resources: "Checklisten zum Ausdrucken",
    guides: "Anleitungen zum Ausmisten",
  },
  en: {
    title: "Free Room-by-Room Declutter Checklist (Online & Printable PDF)",
    intro:
      "Pick a room, filter by how much time you have, or download clean US Letter & A4 PDFs—with zero email signup and no ad clutter. Your edits and progress save automatically in this browser; sign in only if you want cloud sync.",
    online: "Start the online checklist",
    downloads: "Browse free PDF checklists",
    resources: "Printable checklists",
    guides: "Room-by-room guides",
  },
  zh: {
    title: "免费断舍离清单（13 个区域可打印 PDF 表格）",
    intro:
      "选一个房间，下载可打印的 PDF，或直接在线勾选任务。无需注册即可免费开始，修改和进度会保存在当前浏览器中；需要云同步时再登录。",
    online: "开始在线勾选",
    downloads: "浏览免费 PDF 清单",
    resources: "可打印清单",
    guides: "分房间整理指南",
  },
  ja: {
    title: "部屋別の無料断捨離チェックリスト",
    intro:
      "部屋を選んで印刷用PDFをダウンロードするか、オンラインで項目をチェックできます。登録不要で無料で始められ、編集内容と進捗はこのブラウザに保存されます。クラウド同期を使う場合のみログインしてください。",
    online: "オンラインでチェックを始める",
    downloads: "無料PDFチェックリストを見る",
    resources: "印刷用チェックリスト",
    guides: "部屋別の片付けガイド",
  },
  es: {
    title: "Listas gratuitas para ordenar cada habitación",
    intro:
      "Elige una habitación, descarga un PDF para imprimir o marca las tareas en línea. Empieza gratis y sin cuenta: tus cambios y avances se guardan en este navegador. Inicia sesión solo si quieres sincronizarlos en la nube.",
    online: "Empezar la lista en línea",
    downloads: "Ver listas PDF gratuitas",
    resources: "Listas para imprimir",
    guides: "Guías por habitación",
  },
} satisfies Record<Locale, Record<string, string>>;

export function getResourceGuideLinks(locale: Locale) {
  return checklistSeoContent[locale].roomLinks.filter((link) =>
    isPageAvailable(locale, link.href),
  );
}
