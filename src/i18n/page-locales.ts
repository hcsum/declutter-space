import { defaultLocale, locales, type Locale } from "./config";

export const ES_ONLY_PATHS = [
  "/rutina-de-limpieza-del-hogar",
  "/plan-de-limpieza-semanal",
  "/como-ordenar-armarios",
  "/como-ordenar-la-cocina",
  "/como-ordenar-la-habitacion",
] as const;

export const JA_ONLY_PATHS = [
  "/katazukerarenai",
  "/danshari-yarikata",
] as const;

export const NON_SPANISH_PATHS = [
  "/decluttering-decision-guide",
  "/cost-per-wear-calculator",
  "/things-to-declutter",
  "/things-to-stop-buying",
  "/how-to-declutter-sentimental-items",
  "/how-to-declutter-unwanted-gifts",
  "/decluttering-after-a-death",
  "/swedish-death-cleaning",
  "/decluttering-before-a-move",
  "/adhd-cleaning-checklist",
  "/how-to-declutter-your-bedroom",
  "/how-to-declutter-your-living-room",
  "/how-to-declutter-your-kitchen",
  "/how-to-declutter-your-bathroom",
  "/how-to-declutter-your-home-office",
  "/how-to-declutter-your-closet",
] as const;

export const DE_ONLY_PATHS = [
  "/kleiderschrank-ausmisten",
  "/50-dinge-ausmisten",
] as const;

export const EN_ONLY_PATHS = [
  "/how-to-declutter-old-cards-and-letters",
  "/30-day-declutter-challenge",
  "/digital-declutter-checklist",
  "/how-to-declutter-when-overwhelmed",
  "/paperwork-declutter-checklist",
] as const;

export function isEsOnlyPath(path: string) {
  return (ES_ONLY_PATHS as readonly string[]).includes(path);
}

export function isJaOnlyPath(path: string) {
  return (JA_ONLY_PATHS as readonly string[]).includes(path);
}

/** Shared by route metadata, language navigation and sitemap generation. */
export function localesForPath(path: string): readonly Locale[] {
  path = path === "/" ? "" : path;
  if ((DE_ONLY_PATHS as readonly string[]).includes(path)) return ["de"];
  const germanAvailable =
    path === "" ||
    path === "/should-i-buy-it" ||
    path === "/declutter-checklist" ||
    /^\/declutter-checklist\/(?:entrance-hall|bedroom|kitchen|living-room|balcony|smartphone|life-philosophy|bathroom-laundry|home-office|closets|kids-items|pantry|garage|progress|upload)$/.test(
      path,
    );
  if (!germanAvailable) return localesForNonGermanPath(path);
  return locales;
}

function localesForNonGermanPath(path: string): readonly Locale[] {
  const existingLocales = locales.filter((locale) => locale !== "de");
  if ((EN_ONLY_PATHS as readonly string[]).includes(path)) return ["en"];
  if (isEsOnlyPath(path)) return ["es"];
  if (isJaOnlyPath(path)) return ["ja"];
  if ((NON_SPANISH_PATHS as readonly string[]).includes(path)) {
    return existingLocales.filter((locale) => locale !== "es");
  }
  return existingLocales;
}

export function isPageAvailable(locale: Locale, path: string) {
  return localesForPath(path === "/" ? "" : path).includes(locale);
}

export function defaultLocaleForPath(path: string) {
  const available = localesForPath(path);
  return available.includes(defaultLocale) ? defaultLocale : available[0];
}
