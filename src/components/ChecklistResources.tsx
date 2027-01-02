import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getAreaContent } from "@/lib/checklist/area-content";
import {
  getChecklistPrintable,
  getFullHomeBundle,
  printableAreas,
  printableCopy,
} from "@/lib/checklist/printables";
import ChecklistPdfLink from "./ChecklistPdfLink";

export default function ChecklistResources({
  locale,
  excludeSlug,
  variant = "page",
  featured,
}: {
  locale: Locale;
  excludeSlug?: string;
  variant?: "page" | "home";
  featured?: number;
}) {
  const copy = printableCopy[locale];
  const isHome = variant === "home";
  const areas = printableAreas.filter((area) => area.slug !== excludeSlug);
  const shownAreas =
    featured === undefined ? areas : areas.slice(0, Math.max(0, featured));
  const fullHomeBundle =
    !isHome && !excludeSlug ? getFullHomeBundle(locale) : null;
  return (
    <section
      id={isHome || excludeSlug ? undefined : "printable-checklists"}
      className={
        isHome
          ? "print-hidden scroll-mt-24"
          : "print-hidden scroll-mt-24 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5 dark:bg-[#16201b] dark:ring-white/10 md:p-8"
      }
    >
      <h2
        className={
          isHome
            ? "text-headline-lg font-headline-lg mb-4 text-center text-on-surface dark:text-white"
            : "text-3xl font-bold tracking-[-0.04em] text-[#002d1c] dark:text-[#edf3ef]"
        }
      >
        {excludeSlug ? copy.relatedTitle : copy.collectionTitle}
      </h2>
      {!excludeSlug && (
        <p
          className={
            isHome
              ? "mx-auto max-w-3xl text-center text-body-lg text-on-surface-variant dark:text-gray-400"
              : "mt-3 max-w-3xl text-base leading-7 text-[#414844] dark:text-[#a6b8ae]"
          }
        >
          {copy.collectionIntro}
        </p>
      )}
      {fullHomeBundle && (
        <div className="mt-6 flex flex-col gap-4 rounded-3xl border border-[#b7d1c4] bg-[#eef5ef] p-5 dark:border-[#2a4236] dark:bg-[#1a2922] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1f5c43] dark:text-[#7cc8a5]">
              All 13 rooms · 270+ items · No email required
            </p>
            <h3 className="mt-1 text-lg font-bold tracking-tight text-[#002d1c] dark:text-[#edf3ef]">
              Download the Full-Home Declutter Checklist Bundle (PDF)
            </h3>
            <p className="mt-1 text-sm text-[#414844] dark:text-[#a6b8ae]">
              Every room in one clean printable pack—pick US Letter or A4 and
              start right away.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 sm:shrink-0">
            <ChecklistPdfLink
              href={fullHomeBundle.pdfLetter}
              area="full-home-bundle"
              locale={locale}
              source="checklist_bundle"
              paperSize="letter"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#1f5c43] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#144230] dark:bg-[#5ec497] dark:text-[#0b1f17] dark:hover:bg-[#77d4aa]"
            >
              US Letter PDF
            </ChecklistPdfLink>
            <ChecklistPdfLink
              href={fullHomeBundle.pdfA4}
              area="full-home-bundle"
              locale={locale}
              source="checklist_bundle"
              paperSize="a4"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#1f5c43] bg-white px-5 py-2.5 text-sm font-semibold text-[#002d1c] transition-colors hover:bg-[#e7eadf] dark:border-[#3b5d4c] dark:bg-[#141f1a] dark:text-[#edf3ef] dark:hover:bg-[#1e2f27]"
            >
              A4 PDF
            </ChecklistPdfLink>
          </div>
        </div>
      )}
      <div
        className={`grid gap-6 ${isHome ? "mt-12 md:grid-cols-2 lg:grid-cols-3" : excludeSlug ? "mt-6 sm:grid-cols-2" : "mt-6 sm:grid-cols-2 xl:grid-cols-3"}`}
      >
        {shownAreas.map(({ slug }) => {
          const resource = getChecklistPrintable(slug, locale);
          if (!resource) return null;
          const href = `/${locale}/declutter-checklist/${slug}`;
          return (
            <article
              key={slug}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#dfe4d7] bg-[#f7f9f5] dark:border-[#24332c] dark:bg-[#1a2520]"
            >
              <Link
                href={href}
                className="block bg-[#e7eadf] p-5 transition-colors hover:bg-[#dcebdd] dark:bg-[#22312a] dark:hover:bg-[#2a3c33] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2b694d]"
              >
                <Image
                  src={resource.preview}
                  alt={resource.previewAlt}
                  width={960}
                  height={1358}
                  sizes="(min-width: 1280px) 320px, (min-width: 640px) 45vw, 90vw"
                  className="mx-auto h-auto w-full max-w-[280px] rounded-sm shadow-md"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold tracking-tight text-[#002d1c] dark:text-[#edf3ef]">
                  <Link href={href} className="hover:underline">
                    {resource.title}
                  </Link>
                </h3>
                <p className="mt-2 text-xs font-semibold leading-6 text-[#59615d] dark:text-[#8ea196]">
                  {resource.specs}
                </p>
                <p className="mb-5 mt-3 text-sm leading-6 text-[#414844] dark:text-[#b4c4bb]">
                  {getAreaContent(slug, locale)?.resetDescription}
                </p>
                <div className="mt-auto flex flex-col gap-3">
                  {resource.pdfLetter ? (
                    <div className="grid grid-cols-2 gap-2">
                      <ChecklistPdfLink
                        href={resource.pdfLetter}
                        area={slug}
                        locale={locale}
                        source={isHome ? "home" : "checklist_resources"}
                        paperSize="letter"
                        className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#002d1c] px-3 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-[#00432a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b694d]"
                      >
                        US Letter PDF
                      </ChecklistPdfLink>
                      <ChecklistPdfLink
                        href={resource.pdf}
                        area={slug}
                        locale={locale}
                        source={isHome ? "home" : "checklist_resources"}
                        paperSize="a4"
                        className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#2b694d] bg-white px-3 py-2.5 text-center text-xs font-semibold text-[#002d1c] transition-colors hover:bg-[#e7eadf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b694d]"
                      >
                        A4 PDF
                      </ChecklistPdfLink>
                    </div>
                  ) : (
                    <ChecklistPdfLink
                      href={resource.pdf}
                      area={slug}
                      locale={locale}
                      source={isHome ? "home" : "checklist_resources"}
                      paperSize="a4"
                      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#002d1c] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#00432a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b694d]"
                    >
                      {copy.download}
                    </ChecklistPdfLink>
                  )}
                  <Link
                    href={`${href}#interactive-checklist`}
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#b7d1c4] px-4 py-2 text-center text-sm font-semibold text-[#2b694d] transition-colors hover:bg-[#e7eadf]"
                  >
                    {copy.online} →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {shownAreas.length < areas.length && (
        <div className="mt-8 text-center">
          <Link
            href={`/${locale}/declutter-checklist`}
            className="inline-flex min-h-11 items-center rounded-full border border-[#b7d1c4] px-6 py-3 text-sm font-semibold text-[#2b694d] transition-colors hover:bg-[#e7eadf] dark:text-green-200"
          >
            {copy.collectionTitle} →
          </Link>
        </div>
      )}
    </section>
  );
}
