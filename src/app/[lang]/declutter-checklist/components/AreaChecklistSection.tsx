"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import { useDialogState } from "@/components/DialogProvider";
import { useI18n } from "@/i18n/i18n-provider";
import {
  ArchivedItemsByEntryKey,
  buildEntryKey,
  CustomItemsByCategory,
  formatDateKey,
  getChecklistCategoryBySlug,
  HistoryByDate,
  ImportedList,
  RemovedItemsByCategory,
} from "@/lib/checklist/checklist";
import { useChecklistPersistence } from "@/lib/checklist/useChecklistPersistence";
import { trackEvent } from "@/lib/analytics";
import {
  DownloadLoaderModal,
  useDownloadLoader,
} from "@/components/DownloadLoaderModal";
import ChecklistCloudBanner from "./ChecklistCloudBanner";

type DraftsByCategory = Record<string, string>;

type AreaChecklistSectionProps = {
  areaSlug: string;
  heading: string;
  description: string;
  nextPath: string;
};

export default function AreaChecklistSection({
  areaSlug,
  heading,
  description,
  nextPath,
}: AreaChecklistSectionProps) {
  const { setDialogContent } = useDialogState();
  const { t, locale } = useI18n();
  const todayKey = formatDateKey(new Date());

  const [customItemsByCategory, setCustomItemsByCategory] =
    useState<CustomItemsByCategory>({});
  const [archivedItemsByEntryKey, setArchivedItemsByEntryKey] =
    useState<ArchivedItemsByEntryKey>({});
  const [removedItemsByCategory, setRemovedItemsByCategory] =
    useState<RemovedItemsByCategory>({});
  const [historyByDate, setHistoryByDate] = useState<HistoryByDate>({});
  const [importedLists, setImportedLists] = useState<ImportedList[]>([]);
  const [draftsByCategory, setDraftsByCategory] = useState<DraftsByCategory>(
    {},
  );
  const [hasSeenMomentumDialog, setHasSeenMomentumDialog] = useState(false);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const pdfContentRef = useRef<HTMLDivElement | null>(null);
  const pdfLoader = useDownloadLoader();

  const checklistState = useMemo(
    () => ({
      customItemsByCategory,
      archivedItemsByEntryKey,
      removedItemsByCategory,
      historyByDate,
      importedLists,
      hasSeenMomentumDialog,
    }),
    [
      archivedItemsByEntryKey,
      customItemsByCategory,
      hasSeenMomentumDialog,
      historyByDate,
      importedLists,
      removedItemsByCategory,
    ],
  );

  const { isLoggedIn, cloudStatus } = useChecklistPersistence({
    state: checklistState,
    hasLoadedStorage,
    setters: {
      setCustomItemsByCategory,
      setArchivedItemsByEntryKey,
      setRemovedItemsByCategory,
      setHistoryByDate,
      setImportedLists,
      setHasSeenMomentumDialog,
      setHasLoadedStorage,
    },
  });

  const category = useMemo(
    () => getChecklistCategoryBySlug(areaSlug, locale),
    [areaSlug, locale],
  );

  const visibleCategory = useMemo(() => {
    if (!category) return null;

    return {
      ...category,
      defaultItems: category.defaultItems.filter(
        (item) =>
          !(removedItemsByCategory[category.key] ?? []).includes(item.id),
      ),
    };
  }, [category, removedItemsByCategory]);

  const customItems = useMemo(
    () =>
      visibleCategory ? (customItemsByCategory[visibleCategory.key] ?? []) : [],
    [customItemsByCategory, visibleCategory],
  );
  const allItems = useMemo(
    () =>
      visibleCategory ? [...visibleCategory.defaultItems, ...customItems] : [],
    [customItems, visibleCategory],
  );
  const sortedItems = useMemo(
    () =>
      [...allItems].sort((left, right) =>
        left.text.localeCompare(right.text, locale),
      ),
    [allItems, locale],
  );
  const pdfPages = useMemo(() => {
    const itemsPerPage = 18;
    const pages = [];

    for (let index = 0; index < sortedItems.length; index += itemsPerPage) {
      pages.push(sortedItems.slice(index, index + itemsPerPage));
    }

    return pages;
  }, [sortedItems]);
  const todayHistorySet = useMemo(
    () => new Set(historyByDate[todayKey] ?? []),
    [historyByDate, todayKey],
  );
  const completedCount = useMemo(
    () =>
      allItems.reduce(
        (sum, item) =>
          sum +
          (visibleCategory &&
          todayHistorySet.has(buildEntryKey(visibleCategory.key, item.id))
            ? 1
            : 0),
        0,
      ),
    [allItems, todayHistorySet, visibleCategory],
  );

  function toggleItem(itemId: string) {
    if (!visibleCategory) return;

    const entryKey = buildEntryKey(visibleCategory.key, itemId);
    // Only the check direction is a signal of use; unchecking is a correction.
    if (!todayHistorySet.has(entryKey)) {
      trackEvent("check_item", { source: "checklist_area", area: areaSlug });
    }
    if (hasLoadedStorage && !hasSeenMomentumDialog) {
      setHasSeenMomentumDialog(true);
      setDialogContent({
        title: t("checklist.momentumTitle"),
        content: (
          <p className="text-base leading-7 text-neutral-700 dark:text-neutral-300">
            {t("checklist.momentumDesc")}
          </p>
        ),
        actions: (
          <button
            type="button"
            onClick={() => setDialogContent(undefined)}
            className="rounded-xl bg-[#002d1c] px-5 py-2.5 text-sm font-bold text-white"
          >
            {t("checklist.keepGoing")}
          </button>
        ),
      });
    }

    setHistoryByDate((prev) => {
      const next = { ...prev };
      const entries = new Set(next[todayKey] ?? []);
      if (entries.has(entryKey)) entries.delete(entryKey);
      else entries.add(entryKey);
      if (entries.size === 0) delete next[todayKey];
      else next[todayKey] = Array.from(entries);
      return next;
    });
  }

  function addCustomItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!visibleCategory) return;

    const draft = (draftsByCategory[visibleCategory.key] ?? "").trim();
    if (!draft) return;

    trackEvent("checklist_item_add", {
      source: "checklist_area",
      area: areaSlug,
      locale,
    });

    setCustomItemsByCategory((prev) => {
      const next = { ...prev };
      const items = next[visibleCategory.key]
        ? [...next[visibleCategory.key]]
        : [];
      items.push({
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        text: draft,
      });
      next[visibleCategory.key] = items;
      return next;
    });
    setDraftsByCategory((prev) => ({ ...prev, [visibleCategory.key]: "" }));
  }

  function removeItem(itemId: string) {
    if (!visibleCategory) return;

    trackEvent("checklist_item_remove", {
      source: "checklist_area",
      area: areaSlug,
      locale,
      item_type: itemId.startsWith("custom-") ? "custom" : "default",
    });

    const entryKey = buildEntryKey(visibleCategory.key, itemId);
    const item =
      visibleCategory.defaultItems.find((value) => value.id === itemId) ??
      customItems.find((value) => value.id === itemId);
    if (item) {
      setArchivedItemsByEntryKey((prev) => ({
        ...prev,
        [entryKey]: { category: visibleCategory.category, text: item.text },
      }));
    }
    if (itemId.startsWith("custom-")) {
      setCustomItemsByCategory((prev) => {
        const next = { ...prev };
        const filtered = (next[visibleCategory.key] ?? []).filter(
          (currentItem) => currentItem.id !== itemId,
        );
        if (filtered.length === 0) delete next[visibleCategory.key];
        else next[visibleCategory.key] = filtered;
        return next;
      });
      return;
    }

    setRemovedItemsByCategory((prev) => {
      const next = { ...prev };
      const removed = new Set(next[visibleCategory.key] ?? []);
      removed.add(itemId);
      next[visibleCategory.key] = Array.from(removed);
      return next;
    });
  }

  async function downloadPdf() {
    if (!visibleCategory || !pdfContentRef.current || isGeneratingPdf) return;

    setIsGeneratingPdf(true);
    const hasEdits =
      customItems.length > 0 ||
      (removedItemsByCategory[visibleCategory.key]?.length ?? 0) > 0;
    const params = {
      source: "checklist_area",
      area: areaSlug,
      format: "generated",
      locale,
      has_edits: hasEdits,
    };
    try {
      await pdfLoader.runWithLoader({
        prepare: async () => {
          trackEvent("download_pdf_start", params);

          const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
            import("html2canvas"),
            import("jspdf"),
          ]);
          await document.fonts?.ready;

          const pages = Array.from(
            pdfContentRef.current?.querySelectorAll<HTMLElement>(
              "[data-pdf-page]",
            ) ?? [],
          );
          if (pages.length === 0) return null;

          const pdf = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4",
          });

          for (const [index, page] of pages.entries()) {
            const canvas = await html2canvas(page, {
              backgroundColor: "#f9faf2",
              scale: Math.min(2, window.devicePixelRatio || 1.5),
              useCORS: true,
              width: 794,
              height: 1123,
              windowWidth: 794,
            });
            if (index > 0) pdf.addPage();
            pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, 210, 297);
          }

          return pdf;
        },
        onReady: async (pdf) => {
          if (!pdf) return;
          await pdf.save(`${areaSlug}-declutter-checklist.pdf`, {
            returnPromise: true,
          });
          trackEvent("download_pdf", params);
          trackEvent("download_pdf_complete", params);
        },
      });
    } catch (error) {
      console.error("Failed to generate checklist PDF", error);
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  }

  if (!visibleCategory) return null;

  return (
    <section className="rounded-[2rem] bg-[#f9faf2] p-6 text-[#1a1c18] shadow-sm ring-1 ring-black/5 md:p-8">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-base leading-7 text-[#414844]">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#2b694d] shadow-sm">
              {completedCount}/{allItems.length} {t("checklist.items")}
            </div>
            <button
              type="button"
              onClick={downloadPdf}
              disabled={isGeneratingPdf || allItems.length === 0}
              className="print-hidden rounded-full bg-[#002d1c] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#00432a] disabled:cursor-wait disabled:opacity-60"
            >
              {t("checklist.downloadMyPdf")}
            </button>
          </div>
        </div>

        <div className="print-hidden">
          <ChecklistCloudBanner
            isLoggedIn={isLoggedIn}
            cloudStatus={cloudStatus}
            nextPath={nextPath}
          />
        </div>

        <article className="rounded-[2rem] bg-[#f3f4ec] p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c]">
                {visibleCategory.category}
              </h3>
              <p className="mt-2 text-sm text-[#59615d]">
                {t("checklist.makeOwnChecklist")}
              </p>
              <p className="print-hidden mt-2 text-sm leading-6 text-[#59615d]">
                {t("checklist.customizeChecklistDesc")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (!isEditMode) {
                  trackEvent("checklist_edit_start", {
                    source: "checklist_area",
                    area: areaSlug,
                    locale,
                  });
                }
                setIsEditMode((prev) => !prev);
              }}
              aria-pressed={isEditMode}
              className={[
                "print-hidden min-h-11 shrink-0 self-start rounded-full px-4 py-2 text-sm font-bold transition-colors md:self-auto",
                isEditMode
                  ? "bg-[#002d1c] text-white hover:bg-[#00432a]"
                  : "bg-white text-[#2b694d] hover:bg-[#edefe7]",
              ].join(" ")}
            >
              {isEditMode
                ? t("checklist.doneEditing")
                : t("checklist.editList")}
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {sortedItems.map((item) => {
              const entryKey = buildEntryKey(visibleCategory.key, item.id);
              const isChecked = todayHistorySet.has(entryKey);
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3"
                >
                  <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleItem(item.id)}
                      className="h-5 w-5 shrink-0 rounded-md border-none bg-white text-[#2b694d] focus:ring-[#2b694d]/20"
                    />
                    <span
                      className={[
                        "min-w-0 text-sm font-medium text-[#414844] transition-colors",
                        isChecked && "line-through opacity-60",
                      ].join(" ")}
                    >
                      {item.text}
                    </span>
                  </label>
                  {isEditMode && (
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="print-hidden min-h-11 shrink-0 rounded-full bg-[#f9faf2] px-3 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#7a3222] hover:bg-[#f3e7d9]"
                      aria-label={`${t("checklist.remove")} ${item.text}`}
                    >
                      {t("checklist.remove")}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {isEditMode && (
            <form onSubmit={addCustomItem} className="print-hidden mt-6">
              <div className="flex gap-2 rounded-2xl bg-white p-2">
                <input
                  type="text"
                  value={draftsByCategory[visibleCategory.key] ?? ""}
                  onChange={(event) =>
                    setDraftsByCategory((prev) => ({
                      ...prev,
                      [visibleCategory.key]: event.target.value,
                    }))
                  }
                  placeholder={t("checklist.addItem")}
                  aria-label={t("checklist.addItem")}
                  className="min-w-0 flex-1 border-none bg-transparent px-3 py-2 text-sm focus:ring-0"
                />
                <button
                  type="submit"
                  className="rounded-2xl bg-[#002d1c] px-4 py-2 text-sm font-bold text-white"
                >
                  {t("checklist.add")}
                </button>
              </div>
            </form>
          )}
        </article>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] top-0 w-[794px]"
      >
        <div ref={pdfContentRef} className="font-sans text-[#1a1c18]">
          {pdfPages.map((pageItems, pageIndex) => (
            <div
              key={pageIndex}
              data-pdf-page
              className="h-[1123px] w-[794px] overflow-hidden bg-[#f9faf2] p-8"
            >
              <div className="flex h-full flex-col rounded-[28px] bg-white p-7 ring-1 ring-[#dfe4d7]">
                <div className="flex shrink-0 items-start justify-between gap-7 border-b border-[#dfe4d7] pb-5">
                  <div className="min-w-0">
                    <p className="text-[11px] font-black uppercase tracking-[0.24em] text-[#59615d]">
                      {t("checklist.downloadPdf")}
                    </p>
                    <div className="mt-2 text-[31px] font-black leading-tight text-[#002d1c]">
                      {heading}
                    </div>
                    <p className="mt-2 text-[14px] leading-[22px] text-[#414844]">
                      {description}
                    </p>
                  </div>
                  <div className="shrink-0 rounded-2xl bg-[#edefe7] px-5 py-4 text-center text-[#2b694d]">
                    <div className="text-[28px] font-black leading-none">
                      0/{allItems.length}
                    </div>
                    <div className="mt-2 text-[11px] font-black uppercase tracking-[0.18em]">
                      {t("checklist.items")}
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid flex-1 auto-rows-fr grid-cols-2 gap-2.5">
                  {pageItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex min-h-0 items-center gap-3 rounded-2xl bg-[#f3f4ec] px-4 py-2.5"
                    >
                      <div className="h-5 w-5 shrink-0 rounded-md border-2 border-[#93a096] bg-white" />
                      <div className="min-w-0 text-[13px] font-semibold leading-[18px] text-[#28302c]">
                        {item.text}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex shrink-0 items-center justify-between border-t border-[#dfe4d7] pt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d766f]">
                  <span>{visibleCategory.category}</span>
                  <span>
                    {pageIndex + 1}/{pdfPages.length}
                  </span>
                  <span>{t("checklist.printFooterNote")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <DownloadLoaderModal
        isOpen={pdfLoader.isOpen}
        progress={pdfLoader.progress}
        isReady={pdfLoader.isReady}
        secondsRemaining={pdfLoader.secondsRemaining}
        locale={locale}
        format="pdf"
      />
    </section>
  );
}
