"use client";

import { trackEvent } from "@/lib/analytics";
import ChecklistPdfLink from "./ChecklistPdfLink";

const CSV_HREF = "/checklists/es/plan-de-limpieza-semanal.csv";

export default function WeeklyPlanDownloads() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <ChecklistPdfLink
        href="/checklists/es/plan-de-limpieza-semanal.pdf"
        area="plan-semanal"
        locale="es"
        source="article"
        ariaLabel="Descargar la plantilla de limpieza semanal en PDF"
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#002d1c] px-6 py-3 text-center text-sm font-bold text-white hover:bg-[#00432a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002d1c]"
      >
        Descargar plantilla en PDF (2 páginas)
      </ChecklistPdfLink>
      <a
        href={CSV_HREF}
        download
        onClick={() =>
          trackEvent("download_csv", {
            source: "article",
            area: "plan-semanal",
            locale: "es",
            format: "csv",
          })
        }
        className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#335748] bg-white px-6 py-3 text-center text-sm font-bold text-[#002d1c] hover:bg-[#f9faf2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002d1c]"
      >
        Descargar en Excel (CSV)
      </a>
    </div>
  );
}
