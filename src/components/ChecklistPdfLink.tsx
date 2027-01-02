"use client";

import { type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { trackEvent } from "@/lib/analytics";
import { DownloadLoaderModal, useDownloadLoader } from "./DownloadLoaderModal";

export default function ChecklistPdfLink({
  href,
  area,
  locale,
  source,
  paperSize,
  ariaLabel,
  className,
  children,
}: {
  href: string;
  area: string;
  locale: Locale;
  source:
    | "checklist_resources"
    | "checklist_printable"
    | "checklist_bundle"
    | "article"
    | "home";
  paperSize?: "letter" | "a4";
  ariaLabel?: string;
  className: string;
  children: ReactNode;
}) {
  const loader = useDownloadLoader();

  return (
    <>
      <a
        href={href}
        download
        aria-label={ariaLabel}
        aria-busy={loader.isOpen}
        className={className}
        onClick={async (event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return;
          event.preventDefault();
          const params = {
            source,
            area,
            locale,
            format: "static_pdf",
            ...(paperSize ? { paper_size: paperSize } : {}),
          };
          try {
            await loader.runWithLoader({
              prepare: async () => {
                trackEvent("download_pdf_start", params);
                const response = await fetch(href);
                if (
                  !response.ok ||
                  !response.headers
                    .get("content-type")
                    ?.includes("application/pdf")
                ) {
                  throw new Error("Checklist PDF unavailable");
                }
                return response.blob();
              },
              onReady: (blob) => {
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = href.split("/").pop() || "checklist.pdf";
                document.body.appendChild(link);
                link.click();
                link.remove();
                window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
                // Completion means the PDF was handed to the browser, not saved to disk.
                trackEvent("download_pdf", params);
                trackEvent("download_pdf_complete", params);
              },
            });
          } catch {
            // Keep the native download path available if fetching is blocked.
            window.location.assign(href);
          }
        }}
      >
        {children}
      </a>
      <DownloadLoaderModal
        isOpen={loader.isOpen}
        progress={loader.progress}
        isReady={loader.isReady}
        secondsRemaining={loader.secondsRemaining}
        locale={locale}
        format="pdf"
      />
    </>
  );
}
