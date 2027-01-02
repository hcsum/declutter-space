export type DeclutterTier = "quick" | "weekend" | "deep";
export type DecisionToolHook = "let-go" | "cost-per-wear";

export type ItemMeta = {
  tier: DeclutterTier;
  tool?: DecisionToolHook;
};

/**
 * Tier boundaries per room slug for built-in default items (0-indexed):
 * [0, quickCount) => "quick" (15-Min Quick Wins)
 * [quickCount, quickCount + weekendCount) => "weekend" (Weekend Reset)
 * [quickCount + weekendCount, ...) => "deep" (Deep / Decision)
 */
const ROOM_TIER_COUNTS: Record<string, { quick: number; weekend: number }> = {
  "entrance-hall": { quick: 7, weekend: 10 },
  bedroom: { quick: 9, weekend: 11 },
  kitchen: { quick: 11, weekend: 11 },
  "living-room": { quick: 8, weekend: 10 },
  balcony: { quick: 8, weekend: 8 },
  smartphone: { quick: 8, weekend: 9 },
  "life-philosophy": { quick: 4, weekend: 6 },
  "bathroom-laundry": { quick: 10, weekend: 10 },
  "home-office": { quick: 8, weekend: 11 },
  closets: { quick: 7, weekend: 9 },
  "kids-items": { quick: 7, weekend: 11 },
  pantry: { quick: 8, weekend: 9 },
  garage: { quick: 8, weekend: 10 },
};

const DECISION_HOOKS: Record<string, Record<number, DecisionToolHook>> = {
  "entrance-hall": { 17: "cost-per-wear", 18: "let-go", 19: "let-go" },
  bedroom: { 20: "let-go", 22: "let-go" },
  kitchen: { 22: "let-go", 23: "let-go" },
  "living-room": { 18: "let-go", 19: "let-go" },
  "life-philosophy": { 10: "let-go" },
  "bathroom-laundry": { 20: "let-go" },
  "home-office": { 19: "let-go" },
  closets: { 16: "let-go", 17: "let-go", 18: "cost-per-wear", 19: "let-go" },
  "kids-items": { 18: "let-go" },
  garage: { 18: "let-go", 19: "let-go" },
};

export function getItemMeta(
  roomSlug: string,
  itemId: string,
  totalItems?: number,
): ItemMeta {
  if (!itemId.startsWith("default-")) {
    return { tier: "weekend" };
  }
  const index = Number(itemId.slice("default-".length));
  if (!Number.isFinite(index) || index < 0) {
    return { tier: "weekend" };
  }

  const counts = ROOM_TIER_COUNTS[roomSlug];
  if (!counts) {
    const quickLimit = Math.max(3, Math.floor((totalItems ?? 12) * 0.35));
    const weekendLimit = Math.max(6, Math.floor((totalItems ?? 12) * 0.8));
    if (index < quickLimit) return { tier: "quick" };
    if (index < weekendLimit) return { tier: "weekend" };
    return { tier: "deep" };
  }

  const tool = DECISION_HOOKS[roomSlug]?.[index];
  if (index < counts.quick) return { tier: "quick", tool };
  if (index < counts.quick + counts.weekend) return { tier: "weekend", tool };
  return { tier: "deep", tool };
}

export function matchesDeclutterMode(
  tier: DeclutterTier,
  mode: "all" | "quick" | "weekend" | "deep",
): boolean {
  if (mode === "all") return true;
  if (mode === "quick") return tier === "quick";
  if (mode === "weekend") return tier === "quick" || tier === "weekend";
  return tier === "deep";
}
