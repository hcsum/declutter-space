import { ImageResponse } from "next/og";
import { defaultLocale, isValidLocale } from "@/i18n/config";
import { formatLocalizedMoney, formatLocalizedHours } from "../calculator";
import { getBuyCopy } from "../copy";
import { resolveSharedResult } from "../share-result";
import { posterTextLength } from "../poster-typography";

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
  const item = result?.item || copy.tool.unnamedItem;
  const characters = Array.from(item);
  while (posterTextLength(characters.join("")) > 48) characters.pop();
  const displayItem =
    characters.join("") +
    (characters.length < Array.from(item).length ? "…" : "");
  const money = result
    ? formatLocalizedMoney(result.costPerUse, result.currency, locale)
    : "";
  const titleLength = posterTextLength(verdict?.title ?? "");
  const hours =
    result?.lifeHours == null
      ? null
      : formatLocalizedHours(result.lifeHours, locale);

  return new ImageResponse(
    (
      <div
        lang={locale}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f4f0e6",
          color: "#143d30",
          fontFamily: "sans-serif",
        }}
      >
        {result && verdict ? (
          <div style={{ display: "flex", width: "100%", height: "100%" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: 560,
                padding: "36px 44px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 25,
                  fontWeight: 700,
                  paddingBottom: 22,
                  borderBottom: "1px solid #143d3040",
                  letterSpacing: -1,
                }}
              >
                DeclutterYourHome
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: posterTextLength(displayItem) > 30 ? 36 : 44,
                  lineHeight: 1.15,
                  letterSpacing: -1.5,
                  marginTop: 30,
                  wordBreak: "break-word",
                }}
              >
                {displayItem}
              </div>
              <div style={{ display: "flex", flex: 1, alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "baseline" }}>
                  <span
                    style={{
                      fontSize: result.score === 100 ? 244 : 300,
                      lineHeight: 1,
                      fontWeight: 700,
                      letterSpacing: -23,
                      marginLeft: -12,
                    }}
                  >
                    {result.score}
                  </span>
                  <span
                    style={{ fontSize: 40, marginLeft: 22, letterSpacing: -2 }}
                  >
                    /100
                  </span>
                </div>
              </div>
              <div
                style={{ display: "flex", height: 6, background: "#143d3022" }}
              >
                <div
                  style={{
                    display: "flex",
                    height: "100%",
                    width: `${result.score}%`,
                    background: "#143d30",
                  }}
                />
              </div>
              <div style={{ fontSize: 23, marginTop: 18 }}>
                {copy.tool.scoreOutOf}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: 640,
                background: "#143d30",
                color: "#f4f0e6",
                padding: "36px 44px",
              }}
            >
              <div style={{ fontSize: 28, color: "#d7ed9e" }}>
                {copy.tool.resultTitle}
              </div>
              <div
                style={{
                  display: "flex",
                  flex: 1,
                  alignItems: "center",
                  padding: "20px 0",
                }}
              >
                <div
                  style={{
                    fontSize:
                      titleLength > 52
                        ? 48
                        : titleLength > 34
                          ? 54
                          : titleLength > 22
                            ? 64
                            : titleLength > 16
                              ? 76
                              : 104,
                    lineHeight: 1.02,
                    fontWeight: 700,
                    letterSpacing: -3,
                    wordBreak: "break-word",
                  }}
                >
                  {verdict.title}
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderTop: "1px solid #f4f0e655",
                  paddingTop: 24,
                  gap: 20,
                }}
              >
                {[
                  {
                    value: money,
                    suffix: copy.tool.costPerUseSuffix,
                    label: "",
                  },
                  {
                    value: hours?.value ?? copy.tool.notCalculated,
                    suffix: hours?.unit ?? "",
                    label: copy.tool.lifeHoursLabel,
                  },
                ].map((metric, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    {metric.label && (
                      <div style={{ fontSize: 22, color: "#f4f0e6aa" }}>
                        {metric.label}
                      </div>
                    )}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        flexWrap: "wrap",
                        gap: 12,
                      }}
                    >
                      <span
                        style={{
                          fontSize: metric.value.length > 20 ? 30 : 44,
                          fontWeight: 700,
                          letterSpacing: -1,
                          wordBreak: "break-word",
                        }}
                      >
                        {metric.value}
                      </span>
                      <span style={{ fontSize: 27, color: "#d7ed9e" }}>
                        {metric.suffix}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 23, color: "#f4f0e6aa", marginTop: 26 }}>
                declutteryourhome.net
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: 56,
              width: "100%",
              borderRight: "28px solid #143d30",
            }}
          >
            <div style={{ fontSize: 30, fontWeight: 700 }}>
              DeclutterYourHome
            </div>
            <div
              style={{
                fontSize: 100,
                lineHeight: 1.05,
                letterSpacing: -5,
                fontWeight: 700,
              }}
            >
              {copy.heroTitle}
            </div>
            <div style={{ fontSize: 30 }}>declutteryourhome.net</div>
          </div>
        )}
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" },
    },
  );
}
