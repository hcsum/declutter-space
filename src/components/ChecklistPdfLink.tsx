"use client";

import { useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { trackEvent } from "@/lib/analytics";

export default function ChecklistPdfLink({
  href,
  area,
  locale,
  source,
  ariaLabel,
  className,
  children,
}: {
  href: string;
  area: string;
  locale: Locale;
  source: "checklist_resources" | "checklist_printable" | "article" | "home";
  ariaLabel?: string;
  className: string;
  children: ReactNode;
}) {
  const downloading = useRef(false);
  const [isDownloading, setIsDownloading] = useState(false);

  return (
    <a
      href={href}
      download
      aria-label={ariaLabel}
      aria-busy={isDownloading}
      className={className}
      onClick={async (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        if (downloading.current) return;
        downloading.current = true;
        setIsDownloading(true);
        const params = { source, area, locale, format: "static_pdf" };
        trackEvent("download_pdf_start", params);
        try {
          const response = await fetch(href);
          if (
            !response.ok ||
            !response.headers.get("content-type")?.includes("application/pdf")
          ) {
            throw new Error("Checklist PDF unavailable");
          }
          const blob = await response.blob();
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
        } catch {
          // Keep the native download path available if fetching is blocked.
          window.location.assign(href);
        } finally {
          downloading.current = false;
          setIsDownloading(false);
        }
      }}
    >
      {children}
    </a>
  );
}
