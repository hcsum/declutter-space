import type { Locale } from "@/i18n/config";
import {
  getChecklistPrintable,
  printableCopy,
} from "@/lib/checklist/printables";
import ChecklistPdfLink from "./ChecklistPdfLink";

export default function ChecklistDownloadButton({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const resource = getChecklistPrintable(slug, locale);
  if (!resource) return null;
  return (
    <ChecklistPdfLink
      href={resource.pdf}
      area={slug}
      locale={locale}
      source="article"
      className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#002d1c] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#00432a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b694d]"
    >
      {printableCopy[locale].download}
    </ChecklistPdfLink>
  );
}
