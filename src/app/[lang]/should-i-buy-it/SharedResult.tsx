"use client";

import Link from "next/link";
import { useEffect } from "react";
import type { BuyCopy } from "./copy";
import {
  BREAKDOWN_FIELDS,
  buildShareUrl,
  clearShareUrl,
  formatLocalizedMoney,
  formatLocalizedHours,
  type ResultSummary,
} from "./calculator";
import poster from "./share-poster.module.css";
import { posterTextLength } from "./poster-typography";

export default function SharedResult({
  result,
  copy,
  locale,
}: {
  result: ResultSummary | null;
  copy: BuyCopy["tool"];
  locale: string;
}) {
  useEffect(() => {
    // Also strip private fields from previously generated, legacy share links.
    const url = result
      ? buildShareUrl(window.location.href, result)
      : clearShareUrl(window.location.href);
    window.history.replaceState(window.history.state, "", url);
  }, [result]);
  const action = (
    <Link href={`/${locale}/should-i-buy-it`} className={poster.action}>
      {copy.startOwnCalculation}
      <span aria-hidden="true">↗</span>
    </Link>
  );
  if (!result)
    return (
      <section className="mx-auto max-w-3xl px-6 pb-20 pt-32">
        <h1 className="text-2xl font-semibold">{copy.invalidShare}</h1>
        {action}
      </section>
    );
  const verdict =
    copy.verdicts.find((entry) => result.score >= entry.min) ??
    copy.verdicts[copy.verdicts.length - 1];
  const hours =
    result.lifeHours === null
      ? null
      : formatLocalizedHours(result.lifeHours, locale);
  const rows =
    result.breakdown?.flatMap((points, index) =>
      points === null ? [] : [{ ...BREAKDOWN_FIELDS[index], points }],
    ) ?? [];

  return (
    <div className={poster.poster}>
      <section className={poster.sheet} aria-labelledby="shared-item">
        <div className={poster.scorePanel}>
          <div className={poster.masthead}>
            <Link href={`/${locale}`} className={poster.brand}>
              Declutter<span>YourHome</span>
            </Link>
            <span className={poster.edition}>{copy.resultTitle}</span>
          </div>
          <h1 id="shared-item" className={poster.item}>
            {result.item || copy.unnamedItem}
          </h1>
          <div
            className={poster.scoreBlock}
            aria-label={`${result.score} ${copy.scoreOutOf}`}
          >
            <span className={poster.score} data-hundred={result.score === 100}>
              {result.score}
            </span>
            <span className={poster.outOf}>/100</span>
          </div>
          <div className={poster.scale} aria-hidden="true">
            <span style={{ width: `${result.score}%` }} />
          </div>
          <div className={poster.scoreCaption}>
            <span>{copy.scoreOutOf}</span>
            <span aria-hidden="true">↓</span>
          </div>
        </div>
        <div className={poster.verdictPanel}>
          <div className={poster.conclusion}>
            <p className={poster.kicker}>{copy.resultTitle}</p>
            <h2
              className={poster.verdict}
              data-long={posterTextLength(verdict.title) > 28}
            >
              {verdict.title}
              <span className={poster.period}>
                {locale === "zh" || locale === "ja" ? "。" : "."}
              </span>
            </h2>
            <p className={poster.explanation}>{verdict.body}</p>
          </div>
          <dl className={poster.metrics}>
            <div>
              <dt>{copy.costPerUseLabel}</dt>
              <dd>
                {formatLocalizedMoney(
                  result.costPerUse,
                  result.currency,
                  locale,
                )}
                <span>{copy.costPerUseSuffix}</span>
              </dd>
            </div>
            <div>
              <dt>{copy.lifeHoursLabel}</dt>
              <dd>
                {hours?.value ?? copy.notCalculated}
                {hours && <span>{hours.unit}</span>}
              </dd>
            </div>
          </dl>
          <div className={poster.bottomLine}>
            {action}
            <span className={poster.site}>declutteryourhome.net</span>
          </div>
        </div>
      </section>
      <details className={poster.details}>
        <summary>
          {rows.length > 0 ? copy.breakdownTitle : copy.resultTitle}
          <span aria-hidden="true">＋</span>
        </summary>
        <p className={poster.detailsExplanation}>{verdict.body}</p>
        <ul>
          {rows.map((row) => (
            <li key={row.label}>
              <div>
                <span>{copy[row.label]}</span>
                <strong>
                  {row.points} / {row.max}
                </strong>
              </div>
              <div className={poster.rowTrack}>
                <span style={{ width: `${(row.points / row.max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
