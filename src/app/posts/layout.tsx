import { GoogleAnalytics } from "@next/third-parties/google";
import { defaultLocale } from "@/i18n/config";
import {
  materialSymbolsStylesheet,
  siteBodyClassName,
  siteMetadata,
  SiteShell,
} from "../shared-layout";

export const metadata = siteMetadata;

export default function PostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={defaultLocale}>
      <head>
        <link href={materialSymbolsStylesheet} rel="stylesheet" />
      </head>
      <body className={siteBodyClassName}>
        <SiteShell>{children}</SiteShell>
      </body>
      <GoogleAnalytics gaId="G-LT4QGDFCR2" />
    </html>
  );
}
