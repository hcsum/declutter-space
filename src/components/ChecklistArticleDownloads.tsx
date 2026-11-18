import Link from "next/link";
import type { Locale } from "@/i18n/config";
import {
  getChecklistPrintable,
  printableCopy,
} from "@/lib/checklist/printables";
import ChecklistDownloadButton from "./ChecklistDownloadButton";

export default function ChecklistArticleDownloads({
  locale,
  slugs,
}: {
  locale: Locale;
  slugs: string[];
}) {
  const copy = printableCopy[locale];
  return (
    <section className="print-hidden rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5 md:p-8">
      <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#002d1c] md:text-3xl">
        {copy.collectionTitle}
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-[#414844]">
        {copy.collectionIntro}
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {slugs.map((slug) => {
          const resource = getChecklistPrintable(slug, locale);
          if (!resource) return null;
          return (
            <article
              key={slug}
              className="rounded-3xl border border-[#dfe4d7] bg-[#f9faf2] p-5"
            >
              <h3 className="text-xl font-bold text-[#002d1c]">
                {resource.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#59615d]">
                {resource.specs}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <ChecklistDownloadButton slug={slug} locale={locale} />
                <Link
                  href={`/${locale}/declutter-checklist/${slug}#interactive-checklist`}
                  className="py-2 text-sm font-semibold text-[#2b694d] underline underline-offset-4"
                >
                  {copy.online} →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
