"use client";

import { FormEvent, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useDialogState } from "@/components/DialogProvider";
import { useI18n } from "@/i18n/i18n-provider";
import { logout } from "@/actions/auth";
import { trackEvent } from "@/lib/analytics";
import ChecklistCloudBanner from "./components/ChecklistCloudBanner";
import ChecklistLocaleSwitcher from "./components/ChecklistLocaleSwitcher";
import {
  ArchivedItemsByEntryKey,
  CustomItemsByCategory,
  HistoryByDate,
  ImportedList,
  RemovedItemsByCategory,
  buildEntryKey,
  formatDateKey,
  getLocalizedChecklistCategories,
} from "@/lib/checklist/checklist";
import { useChecklistPersistence } from "@/lib/checklist/useChecklistPersistence";
import { checklistSeoContent } from "@/lib/checklist/seo-content";
import { resourceNavigationCopy } from "@/lib/checklist/resource-navigation";
import { getItemMeta, matchesDeclutterMode } from "@/lib/checklist/item-meta";

type DraftsByCategory = Record<string, string>;

const categoryAccents = [
  "bg-[#dcebdd] text-[#2b694d]",
  "bg-[#e7edf6] text-[#335b86]",
  "bg-[#f3e7d9] text-[#7a5228]",
  "bg-[#ece5f8] text-[#654799]",
  "bg-[#fde7e3] text-[#9b4f3e]",
  "bg-[#e4f0ec] text-[#2a6c59]",
];

function getCategoryAccent(index: number) {
  return categoryAccents[index % categoryAccents.length];
}

export default function ClientPage({
  featuredResources,
}: {
  featuredResources: ReactNode;
}) {
  const { setDialogContent } = useDialogState();
  const { t, locale, localePath } = useI18n();
  const resourceCopy = resourceNavigationCopy[locale];
  const seoContent =
    checklistSeoContent[locale as keyof typeof checklistSeoContent] ??
    checklistSeoContent.en;
  const today = new Date();
  const todayKey = formatDateKey(today);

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
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [activeMode, setActiveMode] = useState<
    "all" | "quick" | "weekend" | "deep"
  >("all");
  const [timerSeconds, setTimerSeconds] = useState(15 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [hasSeenMomentumDialog, setHasSeenMomentumDialog] = useState(false);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);

  useEffect(() => {
    if (!isTimerRunning) return;
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isTimerRunning]);

  function formatTimer(totalSeconds: number) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function handleModeChange(mode: "all" | "quick" | "weekend" | "deep") {
    setActiveMode(mode);
    trackEvent("checklist_mode_switched", { mode, locale });
  }

  function handleTimerToggle() {
    if (!isTimerRunning && timerSeconds === 0) {
      setTimerSeconds(15 * 60);
    }
    const next = !isTimerRunning;
    setIsTimerRunning(next);
    if (next) {
      trackEvent("checklist_timer_started", { locale, mode: activeMode });
    }
  }

  async function handleCopyMarkdown() {
    const lines: string[] = [
      `# ${resourceCopy.title}`,
      "",
    ];
    for (const category of categories) {
      const customItems = customItemsByCategory[category.key] ?? [];
      const allItems = [...category.defaultItems, ...customItems].filter(
        (item) => {
          const meta = getItemMeta(
            category.slug,
            item.id,
            category.defaultItems.length,
          );
          return matchesDeclutterMode(meta.tier, activeMode);
        },
      );
      if (allItems.length === 0) continue;
      lines.push(`## ${category.category}`);
      for (const item of allItems) {
        const checked = todayHistorySet.has(
          buildEntryKey(category.key, item.id),
        );
        lines.push(`- [${checked ? "x" : " "}] ${item.text}`);
      }
      lines.push("");
    }
    lines.push("Source: https://declutteryourhome.net/en/declutter-checklist");
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedMarkdown(true);
      trackEvent("export_markdown_copied", { locale, mode: activeMode });
      window.setTimeout(() => setCopiedMarkdown(false), 2500);
    } catch {
      // Ignore clipboard permission errors silently.
    }
  }

  const categories = useMemo(
    () =>
      getLocalizedChecklistCategories(locale, importedLists).map(
        (category) => ({
          ...category,
          defaultItems:
            importedLists.length > 0
              ? category.defaultItems
              : category.defaultItems.filter(
                  (item) =>
                    !(removedItemsByCategory[category.key] ?? []).includes(
                      item.id,
                    ),
                ),
        }),
      ),
    [importedLists, locale, removedItemsByCategory],
  );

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

  const todayHistorySet = useMemo(
    () => new Set(historyByDate[todayKey] ?? []),
    [historyByDate, todayKey],
  );

  function toggleItem(categoryKey: string, itemId: string) {
    const entryKey = buildEntryKey(categoryKey, itemId);
    // Only the check direction is a signal of use; unchecking is a correction.
    if (!todayHistorySet.has(entryKey)) {
      trackEvent("check_item", {
        source: "checklist_hub",
        category: categoryKey,
      });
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

  function addCustomItem(
    categoryKey: string,
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    const draft = (draftsByCategory[categoryKey] ?? "").trim();
    if (!draft) return;
    setCustomItemsByCategory((prev) => {
      const next = { ...prev };
      const items = next[categoryKey] ? [...next[categoryKey]] : [];
      items.push({
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        text: draft,
      });
      next[categoryKey] = items;
      return next;
    });
    setDraftsByCategory((prev) => ({ ...prev, [categoryKey]: "" }));
  }

  function removeItem(categoryKey: string, itemId: string) {
    const entryKey = buildEntryKey(categoryKey, itemId);
    const category = categories.find((value) => value.key === categoryKey);
    const item =
      category?.defaultItems.find((value) => value.id === itemId) ??
      (customItemsByCategory[categoryKey] ?? []).find(
        (value) => value.id === itemId,
      );
    if (category && item) {
      setArchivedItemsByEntryKey((prev) => ({
        ...prev,
        [entryKey]: { category: category.category, text: item.text },
      }));
    }
    if (itemId.startsWith("custom-")) {
      setCustomItemsByCategory((prev) => {
        const next = { ...prev };
        const filtered = (next[categoryKey] ?? []).filter(
          (item) => item.id !== itemId,
        );
        if (filtered.length === 0) delete next[categoryKey];
        else next[categoryKey] = filtered;
        return next;
      });
      return;
    }
    if (importedLists.length > 0) {
      setImportedLists((prev) =>
        prev
          .map((list) => {
            if (list.id !== categoryKey) return list;
            return {
              ...list,
              items: list.items.filter((item) => item.id !== itemId),
            };
          })
          .filter((list) => list.items.length > 0),
      );
      return;
    }
    setRemovedItemsByCategory((prev) => {
      const next = { ...prev };
      const removed = new Set(next[categoryKey] ?? []);
      removed.add(itemId);
      next[categoryKey] = Array.from(removed);
      return next;
    });
  }

  const checklistPath = localePath("/declutter-checklist");

  return (
    <main className="min-h-screen bg-[#f7f9f5] pt-16 text-[#16201b] dark:bg-[#0f1512] dark:text-[#edf3ef] md:block">
      <aside className="print-hidden hidden h-[calc(100vh-4rem)] w-64 flex-col bg-[#eef2ea] p-6 shadow-xl shadow-[#16201b]/5 dark:bg-[#141d18] dark:border-r dark:border-[#24322b] md:fixed md:bottom-0 md:left-0 md:top-16 md:flex">
        <nav className="flex-1 space-y-2 text-lg font-semibold">
          <Link
            href={checklistPath}
            className="block rounded-xl bg-white p-3 text-[#002d1c] shadow-sm dark:bg-[#1f2e27] dark:text-[#7cc8a5]"
          >
            {t("checklist.navChecklist")}
          </Link>
          <Link
            href={localePath("/declutter-checklist/progress")}
            className="block rounded-xl p-3 text-[#414844] dark:text-[#a6b8ae] dark:hover:bg-[#1a2620]"
          >
            {t("checklist.navProgress")}
          </Link>
          <Link
            href={localePath("/declutter-checklist/upload")}
            className="block rounded-xl p-3 text-[#414844] dark:text-[#a6b8ae] dark:hover:bg-[#1a2620]"
          >
            {t("checklist.navUpload")}
          </Link>
        </nav>

        <div className="mt-6 space-y-2 text-sm font-medium">
          {isLoggedIn && (
            <button
              onClick={logout}
              className="w-full rounded-xl p-2 text-left text-[#ba1a1a] hover:bg-[#ba1a1a]/10"
            >
              {t("checklist.signOut")}
            </button>
          )}
        </div>

        <ChecklistLocaleSwitcher />
      </aside>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#1a1c18]/35 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        >
          <aside
            className="flex h-full w-72 flex-col bg-[#f3f4ec] p-6 shadow-xl shadow-[#1a1c18]/10"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-8 flex items-start justify-between gap-4">
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                aria-label={t("checklist.close")}
                className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2b694d] shadow-sm"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-2 text-lg font-semibold">
              <Link
                href={checklistPath}
                onClick={() => setIsSidebarOpen(false)}
                className="block rounded-xl bg-white p-3 text-[#002d1c] shadow-sm"
              >
                {t("checklist.navChecklist")}
              </Link>
              <Link
                href={localePath("/declutter-checklist/progress")}
                onClick={() => setIsSidebarOpen(false)}
                className="block rounded-xl p-3 text-[#414844]"
              >
                {t("checklist.navProgress")}
              </Link>
              <Link
                href={localePath("/declutter-checklist/upload")}
                onClick={() => setIsSidebarOpen(false)}
                className="block rounded-xl p-3 text-[#414844]"
              >
                {t("checklist.navUpload")}
              </Link>
            </nav>

            <div className="mt-6 space-y-2 text-sm font-medium">
              {isLoggedIn && (
                <button
                  onClick={() => {
                    setIsSidebarOpen(false);
                    void logout();
                  }}
                  className="w-full rounded-xl p-2 text-left text-[#ba1a1a] hover:bg-[#ba1a1a]/10"
                >
                  {t("checklist.signOut")}
                </button>
              )}
            </div>

            <ChecklistLocaleSwitcher />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col md:ml-64 print:ml-0">
        <header className="sticky top-0 z-20 flex items-center justify-between bg-[#f7f9f5] px-5 py-4 dark:bg-[#0f1512] md:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#59615d] dark:text-[#8ea196]">
              {t("checklist.headerLabel")}
            </p>
            <p className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] dark:text-[#edf3ef]">
              {t("checklist.headerTitle")}
            </p>
          </div>
          <div className="rounded-full bg-[#e6ece3] px-4 py-2 text-sm font-bold text-[#1f5c43] dark:bg-[#1a2922] dark:text-[#5ec497]">
            {t("checklist.tasksToday").replace(
              "{count}",
              String(todayHistorySet.size),
            )}
          </div>
        </header>

        <section className="flex-1 space-y-8 px-5 pb-10 pt-4 md:px-8">
          <section className="max-w-4xl py-4">
            <h1 className="text-3xl font-bold tracking-[-0.04em] text-[#002d1c] dark:text-[#edf3ef] md:text-4xl">
              {resourceCopy.title}
            </h1>
            {locale === "en" && (
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-[#1f5c43] dark:text-[#7cc8a5]">
                <span className="rounded-full bg-[#e6f0e9] px-3 py-1 dark:bg-[#1a2b23]">
                  ✓ No email wall
                </span>
                <span className="rounded-full bg-[#e6f0e9] px-3 py-1 dark:bg-[#1a2b23]">
                  ✓ US Letter &amp; A4 PDF
                </span>
                <span className="rounded-full bg-[#e6f0e9] px-3 py-1 dark:bg-[#1a2b23]">
                  ✓ 13 rooms · 270+ items
                </span>
                <span className="rounded-full bg-[#e6f0e9] px-3 py-1 dark:bg-[#1a2b23]">
                  Updated Jan 2027
                </span>
              </div>
            )}
            <p className="mt-4 text-base leading-7 text-[#414844] dark:text-[#a6b8ae]">
              {resourceCopy.intro}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#interactive-checklist"
                className="inline-flex min-h-11 items-center rounded-full bg-[#1f5c43] px-5 py-3 text-sm font-semibold text-white hover:bg-[#144230] dark:bg-[#5ec497] dark:text-[#0b1f17] dark:hover:bg-[#77d4aa]"
              >
                {resourceCopy.online} ↓
              </a>
              <a
                href="#printable-checklists"
                className="inline-flex min-h-11 items-center rounded-full border border-[#b7d1c4] px-5 py-3 text-sm font-semibold text-[#1f5c43] hover:bg-[#e7eadf] dark:border-[#2c4539] dark:text-[#7cc8a5] dark:hover:bg-[#192821]"
              >
                {resourceCopy.downloads} ↓
              </a>
            </div>
          </section>
          {featuredResources}
          <div
            id="interactive-checklist"
            className="scroll-mt-28 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] dark:text-[#edf3ef]">
                  {t("checklist.dailyTasksTitle")}
                </h2>
                <p className="print-hidden mt-2 text-sm text-[#59615d] dark:text-[#9eb0a6]">
                  {t("checklist.makeOwnChecklist")}
                </p>
              </div>
              <div className="print-hidden flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleTimerToggle}
                  className={[
                    "rounded-full px-3.5 py-2 text-xs font-bold transition-colors",
                    isTimerRunning
                      ? "bg-[#2b694d] text-white"
                      : "bg-[#edefe7] text-[#2b694d] hover:bg-[#e0e4d9]",
                  ].join(" ")}
                >
                  {isTimerRunning
                    ? `⏸ ${formatTimer(timerSeconds)}`
                    : `⏱ ${formatTimer(timerSeconds)}`}
                </button>
                {timerSeconds < 15 * 60 && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsTimerRunning(false);
                      setTimerSeconds(15 * 60);
                    }}
                    className="rounded-full bg-[#edefe7] px-3 py-2 text-xs font-semibold text-[#59615d] hover:bg-[#e0e4d9]"
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => void handleCopyMarkdown()}
                  className="rounded-full bg-[#edefe7] px-3.5 py-2 text-xs font-bold text-[#2b694d] transition-colors hover:bg-[#e0e4d9]"
                >
                  {copiedMarkdown
                    ? "✓ Copied Markdown"
                    : "Copy Markdown / Notion"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditMode((prev) => !prev)}
                  aria-pressed={isEditMode}
                  className={[
                    "rounded-full px-4 py-2 text-xs font-bold transition-colors",
                    isEditMode
                      ? "bg-[#002d1c] text-white"
                      : "bg-[#edefe7] text-[#2b694d] hover:bg-[#e0e4d9]",
                  ].join(" ")}
                >
                  {isEditMode
                    ? t("checklist.doneEditing")
                    : t("checklist.editList")}
                </button>
              </div>
            </div>

            {locale === "en" && (
              <div className="print-hidden flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "all", label: "All items" },
                    { id: "quick", label: "⚡ 15-Min Quick Wins" },
                    { id: "weekend", label: "🗓️ Weekend Reset" },
                    { id: "deep", label: "🧠 Deep / Hard Decisions" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleModeChange(tab.id)}
                    aria-pressed={activeMode === tab.id}
                    className={[
                      "rounded-full px-4 py-2 text-xs font-bold transition-colors",
                      activeMode === tab.id
                        ? "bg-[#002d1c] text-white"
                        : "border border-[#dfe4d7] bg-white text-[#414844] hover:bg-[#edefe7]",
                    ].join(" ")}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <section className="grid items-start gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {categories.map((category, index) => {
              const customItems = customItemsByCategory[category.key] ?? [];
              const allItems = [...category.defaultItems, ...customItems];
              const filteredItems =
                locale === "en"
                  ? allItems.filter((item) => {
                      const meta = getItemMeta(
                        category.slug,
                        item.id,
                        category.defaultItems.length,
                      );
                      return matchesDeclutterMode(meta.tier, activeMode);
                    })
                  : allItems;
              const sortedItems = [...filteredItems].sort((left, right) =>
                left.text.localeCompare(right.text),
              );
              const completedCount = filteredItems.reduce((sum, item) => {
                return (
                  sum +
                  (todayHistorySet.has(buildEntryKey(category.key, item.id))
                    ? 1
                    : 0)
                );
              }, 0);

              if (filteredItems.length === 0 && !isEditMode) return null;

              return (
                <article
                  key={category.key}
                  className="rounded-[2rem] bg-[#eef2ea] p-6 dark:bg-[#16201b] dark:border dark:border-[#24332c]"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black ${getCategoryAccent(index)}`}
                      >
                        {category.category.slice(0, 2).toUpperCase()}
                      </div>
                      <h3 className="text-lg font-bold tracking-[-0.03em] text-[#002d1c] dark:text-[#edf3ef]">
                        {category.source === "built-in" ? (
                          <Link
                            href={localePath(
                              `/declutter-checklist/${category.slug}`,
                            )}
                            className="hover:underline"
                          >
                            {category.category}
                          </Link>
                        ) : (
                          category.category
                        )}
                      </h3>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-black text-[#1f5c43] dark:bg-[#203028] dark:text-[#7cc8a5]">
                      {completedCount}/{filteredItems.length}
                    </span>
                  </div>

                  <div className="mt-6 space-y-3">
                    {sortedItems.map((item) => {
                      const entryKey = buildEntryKey(category.key, item.id);
                      const isChecked = todayHistorySet.has(entryKey);
                      const meta =
                        locale === "en"
                          ? getItemMeta(
                              category.slug,
                              item.id,
                              category.defaultItems.length,
                            )
                          : null;
                      return (
                        <div key={item.id} className="flex items-start gap-3">
                          <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleItem(category.key, item.id)}
                              className="mt-0.5 h-5 w-5 shrink-0 rounded-md border-none bg-white text-[#2b694d] focus:ring-[#2b694d]/20"
                            />
                            <span className="min-w-0 flex-1">
                              <span
                                className={[
                                  "block text-sm font-medium text-[#414844] transition-colors dark:text-[#d6e0da]",
                                  isChecked && "line-through opacity-60",
                                ].join(" ")}
                              >
                                {item.text}
                              </span>
                              {meta?.tool && !isChecked && (
                                <Link
                                  href={localePath(
                                    meta.tool === "cost-per-wear"
                                      ? "/cost-per-wear-calculator"
                                      : "/decluttering-decision-guide",
                                  )}
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    trackEvent("decision_tool_clicked", {
                                      tool: meta.tool,
                                      room: category.slug,
                                      locale,
                                    });
                                  }}
                                  className="print-hidden mt-1 inline-block text-[11px] font-semibold text-[#2b694d] underline decoration-[#b7d1c4] underline-offset-2 hover:text-[#002d1c]"
                                >
                                  {meta.tool === "cost-per-wear"
                                    ? "Unsure? Check Cost Per Wear →"
                                    : "Stuck? 30-sec let-go check →"}
                                </Link>
                              )}
                            </span>
                          </label>
                          {isEditMode && (
                            <button
                              type="button"
                              onClick={() => removeItem(category.key, item.id)}
                              className="rounded-full bg-white px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-[#7a3222]"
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
                    <form
                      onSubmit={(event) => addCustomItem(category.key, event)}
                      className="mt-6"
                    >
                      <div className="flex gap-2 rounded-2xl bg-white p-2">
                        <input
                          type="text"
                          value={draftsByCategory[category.key] ?? ""}
                          onChange={(event) =>
                            setDraftsByCategory((prev) => ({
                              ...prev,
                              [category.key]: event.target.value,
                            }))
                          }
                          placeholder={t("checklist.addItem")}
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
              );
            })}
          </section>

          <section className="print-hidden space-y-6 rounded-[2rem] bg-white p-6 shadow-sm md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c]">
                  {t("checklist.dailyProgress")}
                </h2>
                <p className="mt-2 text-sm text-[#414844]">
                  {t("checklist.tasksToday").replace(
                    "{count}",
                    String(todayHistorySet.size),
                  )}
                </p>
              </div>
              <Link
                href={localePath("/declutter-checklist/progress")}
                className="inline-flex min-h-11 items-center rounded-full bg-[#edefe7] px-5 py-3 text-sm font-bold text-[#2b694d] hover:bg-[#e0e4d9]"
              >
                {t("checklist.navProgress")} →
              </Link>
            </div>
            <ChecklistCloudBanner
              isLoggedIn={isLoggedIn}
              cloudStatus={cloudStatus}
            />
          </section>

          <section className="print-hidden rounded-[2rem] bg-[#002d1c] p-8 text-white">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl">
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[#b0f1cc]">
                  {t("checklist.dailyReminder")}
                </p>
                <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.04em]">
                  {t("checklist.reminderQuote")}
                </h3>
                <p className="mt-3 text-sm text-[#b7d1c4]">
                  {t("checklist.reminderDesc")}
                </p>
              </div>
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/10 bg-[#2b694d] text-xs font-black uppercase tracking-[0.2em] text-[#b0f1cc] md:h-32 md:w-32">
                {t("checklist.flow")}
              </div>
            </div>
          </section>

          <section className="print-hidden rounded-[2rem] bg-white p-6 shadow-sm md:p-8">
            <div className="max-w-4xl">
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#59615d]">
                {seoContent.guideLabel}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.05em] text-[#002d1c]">
                {seoContent.guideTitle}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#414844]">
                {seoContent.guideIntro}
              </p>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {seoContent.guidePoints.map((point) => (
                <article
                  key={point.title}
                  className="rounded-[1.5rem] bg-[#f3f4ec] p-5"
                >
                  <h3 className="text-lg font-bold tracking-[-0.03em] text-[#002d1c]">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#4b534f]">
                    {point.body}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="print-hidden rounded-[2rem] bg-[#edefe7] p-6 md:p-8">
            <div className="max-w-4xl">
              <h2 className="text-3xl font-bold tracking-[-0.05em] text-[#002d1c]">
                {seoContent.roomTitle}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#4b534f]">
                {seoContent.roomIntro}
              </p>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
              {seoContent.roomLinks.map((item) => (
                <article
                  key={item.href}
                  className="rounded-[1.5rem] bg-white p-5 shadow-sm"
                >
                  <h3 className="text-lg font-bold tracking-[-0.03em] text-[#002d1c]">
                    <Link
                      href={localePath(item.href)}
                      className="hover:text-[#2b694d] hover:underline"
                    >
                      {item.label}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#4b534f]">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="print-hidden rounded-[2rem] bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-3xl font-bold tracking-[-0.05em] text-[#002d1c]">
              {seoContent.faqTitle}
            </h2>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              {seoContent.faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-[1.5rem] bg-[#f9faf2] p-5"
                >
                  <h3 className="text-lg font-bold tracking-[-0.03em] text-[#002d1c]">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#4b534f]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </section>
      </div>

      <button
        type="button"
        onClick={() => setIsSidebarOpen(true)}
        aria-label={t("header.openMenu")}
        className="print-hidden fixed bottom-5 left-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#002d1c] text-white shadow-lg shadow-[#1a1c18]/20 md:hidden"
      >
        <Bars3Icon className="h-5 w-5" />
      </button>
    </main>
  );
}
