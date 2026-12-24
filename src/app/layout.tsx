import type { Metadata } from "next";
import { linkPreview, SITE_URL } from "@/lib/link-preview";
import Script from "next/script";
import { GA_ID } from "@/lib/analytics";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peachy Kean DevOps LLC — West Asheville, NC",
  description:
    "Simple, affordable digital tools for independent local businesses in Asheville, NC.",
  metadataBase: new URL(SITE_URL),
  ...linkPreview({
    title: "Peachy Kean DevOps",
    description:
      "Digital loyalty and data for the independent shops that make Asheville worth living in.",
    path: "",
    image: "home",
  }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍑</text></svg>"
        />
      </head>
      <body>
        {children}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
            <AnalyticsEvents />
          </>
        )}
      </body>
    </html>
  );
}
