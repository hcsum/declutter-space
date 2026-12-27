"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/i18n/config";

export const DOWNLOAD_LOADER_DURATION_MS = 3000;
const READY_HOLD_MS = 450;

type DownloadFormat = "pdf" | "csv";

type LoaderCopy = {
  eyebrow: string;
  titlePdf: string;
  titleCsv: string;
  stepsPdf: [string, string, string];
  stepsCsv: [string, string, string];
  ready: string;
  secondsLeft: (seconds: number) => string;
};

const COPY: Record<Locale, LoaderCopy> = {
  en: {
    eyebrow: "Preparing download",
    titlePdf: "Preparing your printable PDF",
    titleCsv: "Preparing your spreadsheet",
    stepsPdf: [
      "Gathering your checklist items",
      "Formatting clean printable layout",
      "Finalizing your PDF file",
    ],
    stepsCsv: [
      "Gathering your weekly plan",
      "Formatting spreadsheet columns",
      "Finalizing your CSV file",
    ],
    ready: "Download started!",
    secondsLeft: (s) => `${s}s`,
  },
  zh: {
    eyebrow: "准备下载",
    titlePdf: "正在准备可打印 PDF 清单",
    titleCsv: "正在准备表格文件",
    stepsPdf: ["整理清单内容", "优化 A4 打印排版", "生成最终 PDF 文件"],
    stepsCsv: ["整理每周计划内容", "格式化表格列宽", "生成最终 CSV 文件"],
    ready: "已开始下载！",
    secondsLeft: (s) => `${s} 秒`,
  },
  ja: {
    eyebrow: "ダウンロード準備中",
    titlePdf: "印刷用PDFを準備しています",
    titleCsv: "スプレッドシートを準備しています",
    stepsPdf: [
      "チェックリスト項目を整理中",
      "印刷しやすいレイアウトに調整中",
      "PDFファイルを仕上げています",
    ],
    stepsCsv: [
      "週間プランを整理中",
      "表のレイアウトを調整中",
      "CSVファイルを仕上げています",
    ],
    ready: "ダウンロードを開始しました",
    secondsLeft: (s) => `残り ${s}秒`,
  },
  es: {
    eyebrow: "Preparando descarga",
    titlePdf: "Preparando tu PDF imprimible",
    titleCsv: "Preparando tu hoja de cálculo",
    stepsPdf: [
      "Reuniendo los elementos de tu lista",
      "Ajustando el diseño imprimible",
      "Finalizando tu archivo PDF",
    ],
    stepsCsv: [
      "Reuniendo tu plan semanal",
      "Formateando las columnas",
      "Finalizando tu archivo CSV",
    ],
    ready: "¡Descarga iniciada!",
    secondsLeft: (s) => `${s} s`,
  },
  de: {
    eyebrow: "Download wird vorbereitet",
    titlePdf: "Druckfertiges PDF wird erstellt",
    titleCsv: "Tabelle wird vorbereitet",
    stepsPdf: [
      "Checklisten-Punkte werden gesammelt",
      "Drucklayout wird optimiert",
      "PDF-Datei wird fertiggestellt",
    ],
    stepsCsv: [
      "Wochenplan wird gesammelt",
      "Tabellenspalten werden formatiert",
      "CSV-Datei wird fertiggestellt",
    ],
    ready: "Download gestartet!",
    secondsLeft: (s) => `${s} Sek.`,
  },
};

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export function useDownloadLoader(durationMs = DOWNLOAD_LOADER_DURATION_MS) {
  const runningRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  const [isOpen, setIsOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(
    Math.ceil(durationMs / 1000),
  );

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const runWithLoader = useCallback(
    async <T,>({
      prepare,
      onReady,
    }: {
      prepare: () => Promise<T> | T;
      onReady: (prepared: T) => Promise<void> | void;
    }): Promise<boolean> => {
      if (runningRef.current) return false;
      runningRef.current = true;

      setIsOpen(true);
      setIsReady(false);
      setProgress(0);
      setSecondsRemaining(Math.ceil(durationMs / 1000));

      const startTime = performance.now();
      const tick = (now: number) => {
        if (!mountedRef.current) return;
        const elapsed = now - startTime;
        const ratio = Math.min(1, elapsed / durationMs);
        // Smooth ease-out curve capped at 96% until both timer and prepare settle.
        const eased = 1 - Math.pow(1 - ratio, 2.2);
        setProgress(Math.min(96, Math.round(eased * 96)));
        setSecondsRemaining(
          Math.max(1, Math.ceil((durationMs - elapsed) / 1000)),
        );
        if (ratio < 1) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };
      rafRef.current = requestAnimationFrame(tick);

      try {
        const [prepared] = await Promise.all([
          Promise.resolve().then(() => prepare()),
          sleep(durationMs),
        ]);

        stopAnimation();
        if (mountedRef.current) {
          setProgress(100);
          setIsReady(true);
        }

        await onReady(prepared);
        await sleep(READY_HOLD_MS);
        return true;
      } finally {
        stopAnimation();
        runningRef.current = false;
        if (mountedRef.current) {
          setIsOpen(false);
          setIsReady(false);
          setProgress(0);
        }
      }
    },
    [durationMs, stopAnimation],
  );

  return {
    isOpen,
    progress,
    isReady,
    secondsRemaining,
    runWithLoader,
  };
}

export function DownloadLoaderModal({
  isOpen,
  progress,
  isReady,
  secondsRemaining,
  locale,
  format = "pdf",
}: {
  isOpen: boolean;
  progress: number;
  isReady: boolean;
  secondsRemaining: number;
  locale: Locale;
  format?: DownloadFormat;
}) {
  if (!isOpen || typeof document === "undefined") return null;

  const copy = COPY[locale] ?? COPY.en;
  const title = format === "csv" ? copy.titleCsv : copy.titlePdf;
  const steps = format === "csv" ? copy.stepsCsv : copy.stepsPdf;
  const activeStep = isReady ? 3 : progress < 35 ? 0 : progress < 74 ? 1 : 2;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-live="polite"
      aria-label={title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#002d1c]/40 px-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-sm rounded-[2rem] bg-[#f9faf2] p-7 text-[#1a1c18] shadow-2xl ring-1 ring-black/10">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#2b694d]">
            {copy.eyebrow}
          </span>
          <span className="rounded-full bg-[#dcebdd] px-3 py-1 text-xs font-bold tabular-nums text-[#002d1c]">
            {isReady ? "100%" : copy.secondsLeft(secondsRemaining)}
          </span>
        </div>

        <div className="mt-5 flex items-center gap-4">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#002d1c] text-white shadow-sm">
            {isReady ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-[#dcebdd]"
                aria-hidden="true"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <>
                <span className="absolute inset-0 animate-ping rounded-2xl bg-[#2b694d]/30" />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="relative h-6 w-6 animate-pulse text-[#f9faf2]"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="11" x2="12" y2="17" />
                  <polyline points="9 14 12 17 15 14" />
                </svg>
              </>
            )}
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-bold leading-snug tracking-[-0.02em] text-[#002d1c]">
              {isReady ? copy.ready : title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#59615d]">
              {isReady ? steps[2] : steps[Math.min(activeStep, 2)]}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#dcebdd]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2b694d] to-[#002d1c] transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <ul className="mt-5 space-y-2.5">
          {steps.map((step, index) => {
            const completed = isReady || index < activeStep;
            const current = !isReady && index === activeStep;
            return (
              <li
                key={step}
                className="flex items-center gap-2.5 text-xs font-medium"
              >
                <span
                  className={[
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors",
                    completed
                      ? "bg-[#2b694d] text-white"
                      : current
                        ? "border-2 border-[#002d1c] bg-white"
                        : "bg-[#dfe4d7]",
                  ].join(" ")}
                >
                  {completed && (
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-2.5 w-2.5"
                      aria-hidden="true"
                    >
                      <path d="M3.5 8.5l3 3 6-6.5" />
                    </svg>
                  )}
                </span>
                <span
                  className={
                    completed || current ? "text-[#002d1c]" : "text-[#8a938d]"
                  }
                >
                  {step}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>,
    document.body,
  );
}
