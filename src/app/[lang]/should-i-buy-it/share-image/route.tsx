import { ImageResponse } from "next/og";
import { defaultLocale, isValidLocale } from "@/i18n/config";
import { formatMoney } from "../calculator";
import { getBuyCopy } from "../copy";
import { resolveSharedResult } from "../share-result";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ lang: string }> },
) {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : defaultLocale;
  const copy = getBuyCopy(locale);
  const result = resolveSharedResult(
    Object.fromEntries(new URL(request.url).searchParams),
    copy.tool,
  );
  const verdict = result
    ? (copy.tool.verdicts.find((entry) => result.score >= entry.min) ??
      copy.tool.verdicts[copy.tool.verdicts.length - 1])
    : null;
  const scoreColor =
    !result || result.score >= 75
      ? "#2b694d"
      : result.score >= 55
        ? "#7a5228"
        : result.score >= 35
          ? "#9a5a2b"
          : "#ba1a1a";
  const numberFormat = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2,
  });
  // Keep user-supplied names from crowding out the result at link-preview sizes.
  const item = result?.item || copy.tool.unnamedItem;
  const displayItem =
    Array.from(item).length > 65
      ? `${Array.from(item).slice(0, 64).join("")}…`
      : item;

  return new ImageResponse(
    (
      <div
        lang={locale}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#f7f3ec",
          color: "#1f2d24",
          padding: "44px 56px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#8b5c47",
            fontSize: 22,
          }}
        >
          <span style={{ fontWeight: 700 }}>DeclutterYourHome</span>
          <span>{copy.breadcrumbLabel}</span>
        </div>
        {result && verdict ? (
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                display: "flex",
                flex: 1,
                alignItems: "center",
                gap: 48,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  width: 245,
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    color: scoreColor,
                  }}
                >
                  <span
                    style={{
                      fontSize: result.score === 100 ? 116 : 152,
                      fontWeight: 700,
                      letterSpacing: -10,
                      lineHeight: 1,
                    }}
                  >
                    {result.score}
                  </span>
                  <span style={{ fontSize: 30, marginLeft: 12 }}>/100</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    height: 8,
                    background: "#e6ddd8",
                    borderRadius: 8,
                    marginTop: 24,
                  }}
                >
                  <div
                    style={{
                      width: `${result.score}%`,
                      height: "100%",
                      background: scoreColor,
                      borderRadius: 8,
                    }}
                  />
                </div>
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", flex: 1 }}
              >
                <div
                  style={{
                    fontSize: 30,
                    color: "#52645a",
                    lineHeight: 1.3,
                    wordBreak: "break-word",
                  }}
                >
                  {displayItem}
                </div>
                <div
                  style={{
                    fontSize: 50,
                    fontWeight: 700,
                    letterSpacing: -1.5,
                    lineHeight: 1.15,
                    marginTop: 14,
                  }}
                >
                  {verdict.title}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 20 }}>
              {[
                {
                  label: copy.tool.costPerUseLabel,
                  value: formatMoney(
                    result.costPerUse,
                    result.currency,
                    locale,
                  ),
                  suffix: copy.tool.costPerUseSuffix,
                },
                {
                  label: copy.tool.lifeHoursLabel,
                  value:
                    result.lifeHours === null
                      ? "—"
                      : numberFormat.format(result.lifeHours),
                  suffix: copy.tool.lifeHoursSuffix,
                },
              ].map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    background: "#ffffff",
                    padding: "24px 28px",
                    borderRadius: 24,
                  }}
                >
                  <div style={{ fontSize: 21, color: "#8b5c47" }}>
                    {metric.label}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: 10,
                      marginTop: 10,
                    }}
                  >
                    <span
                      style={{
                        fontSize: metric.value.length > 18 ? 24 : 34,
                        fontWeight: 700,
                      }}
                    >
                      {metric.value}
                    </span>
                    <span style={{ fontSize: 20, color: "#52645a" }}>
                      {metric.suffix}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flex: 1,
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -3 }}>
              {copy.heroTitle}
            </div>
            <div style={{ fontSize: 28, color: "#52645a", marginTop: 24 }}>
              {copy.metaDescription}
            </div>
          </div>
        )}
        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 18,
            color: "#52645a",
          }}
        >
          declutteryourhome.net
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" },
    },
  );
}
