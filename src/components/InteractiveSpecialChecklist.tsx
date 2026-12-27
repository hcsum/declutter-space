"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { printWorksheet } from "@/lib/print-worksheet";

export interface ChecklistItemData {
  id: string;
  text: string;
  badge?: string;
}

export interface ChecklistSectionData {
  heading: string;
  note?: string;
  items: ChecklistItemData[];
}

type UiCopy = {
  progress: (done: number, total: number) => string;
  edit: string;
  doneEditing: string;
  print: string;
  reset: string;
  addPlaceholder: string;
  addButton: string;
  removeLabel: string;
  localNote: string;
};

const uiByLocale: Record<"de" | "en", UiCopy> = {
  de: {
    progress: (done, total) => `${done} von ${total} abgehakt`,
    edit: "Liste bearbeiten",
    doneEditing: "Bearbeitung beenden",
    print: "Eigene Liste drucken / als PDF",
    reset: "Zurücksetzen",
    addPlaceholder: "Eigenen Punkt hinzufügen …",
    addButton: "Hinzufügen",
    removeLabel: "Punkt entfernen",
    localNote:
      "Häkchen und Änderungen werden nur lokal in deinem Browser gespeichert – ohne Konto.",
  },
  en: {
    progress: (done, total) => `${done} of ${total} checked`,
    edit: "Edit list",
    doneEditing: "Done editing",
    print: "Print / Save my PDF",
    reset: "Reset",
    addPlaceholder: "Add your own item…",
    addButton: "Add",
    removeLabel: "Remove item",
    localNote:
      "Checks and edits stay saved locally in your browser—no account required.",
  },
};

type StoredState = {
  sections: ChecklistSectionData[];
  checked: Record<string, boolean>;
};

export default function InteractiveSpecialChecklist({
  storageKey,
  locale,
  title,
  printTitle,
  subtitle,
  initialSections,
  columns = 2,
}: {
  storageKey: string;
  locale: "de" | "en";
  title: string;
  printTitle: string;
  subtitle?: string;
  initialSections: ChecklistSectionData[];
  columns?: 1 | 2;
}) {
  const ui = uiByLocale[locale];
  const sheetRef = useRef<HTMLDivElement>(null);
  const [sections, setSections] =
    useState<ChecklistSectionData[]>(initialSections);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [isEditing, setIsEditing] = useState(false);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredState>;
        if (Array.isArray(parsed.sections) && parsed.sections.length > 0) {
          setSections(parsed.sections);
        }
        if (parsed.checked && typeof parsed.checked === "object") {
          setChecked(parsed.checked);
        }
      }
    } catch {
      // Ignore storage errors in private browsing modes.
    } finally {
      setHydrated(true);
    }
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredState = { sections, checked };
      window.localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      // Ignore quota / storage errors.
    }
  }, [sections, checked, hydrated, storageKey]);

  const totalItems = sections.reduce((sum, s) => sum + s.items.length, 0);
  const doneItems = sections.reduce(
    (sum, s) => sum + s.items.filter((item) => checked[item.id]).length,
    0,
  );

  function toggleItem(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function updateItemText(sectionIdx: number, itemId: string, text: string) {
    setSections((prev) =>
      prev.map((sec, idx) =>
        idx !== sectionIdx
          ? sec
          : {
              ...sec,
              items: sec.items.map((item) =>
                item.id === itemId ? { ...item, text } : item,
              ),
            },
      ),
    );
  }

  function removeItem(sectionIdx: number, itemId: string) {
    setSections((prev) =>
      prev.map((sec, idx) =>
        idx !== sectionIdx
          ? sec
          : { ...sec, items: sec.items.filter((item) => item.id !== itemId) },
      ),
    );
    setChecked((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  }

  function addItem(sectionIdx: number) {
    const text = (drafts[sectionIdx] || "").trim();
    if (!text) return;
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setSections((prev) =>
      prev.map((sec, idx) =>
        idx !== sectionIdx
          ? sec
          : { ...sec, items: [...sec.items, { id, text }] },
      ),
    );
    setDrafts((prev) => ({ ...prev, [sectionIdx]: "" }));
  }

  function resetAll() {
    setSections(initialSections);
    setChecked({});
    setDrafts({});
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage errors.
    }
  }

  function handlePrint() {
    if (!sheetRef.current) return;
    trackEvent("worksheet_print_requested", {
      worksheet: storageKey,
      locale,
    });
    printWorksheet(sheetRef.current, printTitle);
  }

  return (
    <section
      id="interactive-checklist"
      className="scroll-mt-24 rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#59615d] md:text-base">
              {subtitle}
            </p>
          )}
        </div>
        <span className="rounded-full bg-[#dcebdd] px-4 py-1.5 text-xs font-bold text-[#002d1c]">
          {ui.progress(doneItems, totalItems)}
        </span>
      </div>

      <div
        data-no-print
        className="mt-5 flex flex-wrap items-center gap-3 border-b border-[#e7eadf] pb-5"
      >
        <button
          type="button"
          onClick={() => setIsEditing((v) => !v)}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${
            isEditing
              ? "bg-[#2b694d] text-white"
              : "bg-[#f3f4ec] text-[#002d1c] hover:bg-[#dcebdd]"
          }`}
        >
          {isEditing ? ui.doneEditing : ui.edit}
        </button>
        <button
          type="button"
          onClick={handlePrint}
          className="rounded-full bg-[#002d1c] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#335748]"
        >
          {ui.print}
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="rounded-full px-4 py-2 text-sm font-semibold text-[#59615d] underline underline-offset-4 hover:text-[#002d1c]"
        >
          {ui.reset}
        </button>
        <p className="w-full text-xs text-[#59615d]">{ui.localNote}</p>
      </div>

      <div ref={sheetRef} lang={locale} className="mt-6">
        <div
          className={
            columns === 2 ? "grid gap-6 md:grid-cols-2" : "space-y-4"
          }
        >
          {sections.map((section, sectionIdx) => (
            <article
              key={section.heading}
              className="rounded-[1.5rem] bg-[#f9faf2] p-5"
            >
              <h3 className="text-lg font-bold text-[#002d1c]">
                {section.heading}
              </h3>
              {section.note && (
                <p className="mt-1 text-sm text-[#59615d]">{section.note}</p>
              )}
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#414844]">
                {section.items.map((item) => {
                  const isDone = Boolean(checked[item.id]);
                  return (
                    <li
                      key={item.id}
                      className="flex items-start gap-2.5 border-b border-[#e7eadf] pb-2 last:border-b-0 last:pb-0"
                    >
                      {isEditing ? (
                        <>
                          <input
                            type="checkbox"
                            checked={isDone}
                            onChange={() => toggleItem(item.id)}
                            aria-label={item.text}
                            className="mt-1.5 h-4 w-4 shrink-0 cursor-pointer accent-[#2b694d]"
                          />
                          <div className="flex flex-1 items-center gap-2">
                            <input
                              type="text"
                              value={item.text}
                              onChange={(e) =>
                                updateItemText(
                                  sectionIdx,
                                  item.id,
                                  e.target.value,
                                )
                              }
                              className="w-full rounded-lg border border-[#335748]/30 bg-white px-2.5 py-1 text-sm text-[#1a1c18] focus:outline-none focus:ring-2 focus:ring-[#335748]"
                            />
                            <button
                              type="button"
                              data-no-print
                              aria-label={ui.removeLabel}
                              onClick={() => removeItem(sectionIdx, item.id)}
                              className="shrink-0 rounded-lg px-2 py-1 text-xs font-bold text-[#7a2d2d] hover:bg-white"
                            >
                              ✕
                            </button>
                          </div>
                        </>
                      ) : (
                        <label
                          className={`flex flex-1 cursor-pointer items-start justify-between gap-3 ${
                            isDone ? "text-[#7b8781] line-through" : ""
                          }`}
                        >
                          <span className="flex items-start gap-2.5">
                            <input
                              type="checkbox"
                              checked={isDone}
                              onChange={() => toggleItem(item.id)}
                              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#2b694d]"
                            />
                            <span>{item.text}</span>
                          </span>
                          {item.badge && (
                            <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#59615d]">
                              {item.badge}
                            </span>
                          )}
                        </label>
                      )}
                    </li>
                  );
                })}
              </ul>

              {isEditing && (
                <form
                  data-no-print
                  onSubmit={(e) => {
                    e.preventDefault();
                    addItem(sectionIdx);
                  }}
                  className="mt-3 flex gap-2"
                >
                  <input
                    type="text"
                    value={drafts[sectionIdx] || ""}
                    onChange={(e) =>
                      setDrafts((prev) => ({
                        ...prev,
                        [sectionIdx]: e.target.value,
                      }))
                    }
                    placeholder={ui.addPlaceholder}
                    className="w-full rounded-lg border border-[#335748]/30 bg-white px-3 py-1.5 text-sm text-[#1a1c18] focus:outline-none focus:ring-2 focus:ring-[#335748]"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-lg bg-[#2b694d] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#002d1c]"
                  >
                    {ui.addButton}
                  </button>
                </form>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
