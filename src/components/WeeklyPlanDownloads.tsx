"use client";

import { trackEvent } from "@/lib/analytics";
import ChecklistPdfLink from "./ChecklistPdfLink";
import { DownloadLoaderModal, useDownloadLoader } from "./DownloadLoaderModal";

const CSV_HREF = "/checklists/es/plan-de-limpieza-semanal.csv";

export default function WeeklyPlanDownloads() {
  const csvLoader = useDownloadLoader();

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
        aria-busy={csvLoader.isOpen}
        onClick={async (event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return;
          event.preventDefault();
          try {
            await csvLoader.runWithLoader({
              prepare: async () => {
                const response = await fetch(CSV_HREF);
                if (!response.ok) throw new Error("CSV unavailable");
                return response.blob();
              },
              onReady: (blob) => {
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "plan-de-limpieza-semanal.csv";
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
                trackEvent("download_csv", {
                  source: "article",
                  area: "plan-semanal",
                  locale: "es",
                  format: "csv",
                });
              },
            });
          } catch {
            window.location.assign(CSV_HREF);
          }
        }}
        className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#335748] bg-white px-6 py-3 text-center text-sm font-bold text-[#002d1c] hover:bg-[#f9faf2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002d1c]"
      >
        Descargar en Excel (CSV)
      </a>
      <DownloadLoaderModal
        isOpen={csvLoader.isOpen}
        progress={csvLoader.progress}
        isReady={csvLoader.isReady}
        secondsRemaining={csvLoader.secondsRemaining}
        locale="es"
        format="csv"
      />
    </div>
  );
}
