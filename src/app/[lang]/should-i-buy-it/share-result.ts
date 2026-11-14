import { readSharedResult, readSharedState } from "./calculator";
import type { BuyCopy } from "./copy";
import { calculatePurchase, publicResult } from "./results";

export type ShareQuery = Record<string, string | string[] | undefined>;

/** Use the same validated public result for the page, metadata, and image. */
export function resolveSharedResult(query: ShareQuery, copy: BuyCopy["tool"]) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (typeof value === "string") search.set(key, value);
  }
  if (!query.result && query.share === "1") {
    const legacy = readSharedState(search.toString());
    const calculated = legacy ? calculatePurchase(legacy, copy) : null;
    return calculated ? publicResult(calculated) : null;
  }
  return readSharedResult(search.toString());
}
