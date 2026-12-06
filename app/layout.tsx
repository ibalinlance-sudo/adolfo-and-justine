import type { Metadata, Viewport } from "next";
import { Playfair_Display, EB_Garamond, Pinyon_Script } from "next/font/google";
import { getContent } from "@/lib/content";
import { shareMeta, siteUrl } from "@/lib/seo";
import { themeCss } from "@/lib/theme";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-display" });
const garamond = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-body" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export async function generateMetadata(): Promise<Metadata> {
  const w = await getContent();
  const couple = `${w.groom} & ${w.bride}`;
  return {
    metadataBase: new URL(siteUrl),
    applicationName: couple,
    keywords: [couple, `${w.groom} and ${w.bride}`, "wedding", "wedding invitation", "RSVP", w.dateLabel, w.ceremony.name, w.hashtag].filter(Boolean),
    authors: [{ name: couple }],
    creator: couple,
    category: "wedding",
    appleWebApp: { capable: true, title: couple, statusBarStyle: "black-translucent" },
    formatDetection: { telephone: false, email: false, address: false },
    ...shareMeta(w),
  };
}

export const viewport: Viewport = { themeColor: "#6e0f22", colorScheme: "light", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // fonts & colours chosen in the dashboard (validated in lib/theme.ts)
  const w = await getContent();
  const theme = themeCss(w.theme);
  // structured data: search engines can show the wedding as an event (date, time, venue)
  const event = {
    "@context": "https://schema.org", "@type": "Event",
    name: `${w.groom} & ${w.bride}'s Wedding`, description: w.meta.description,
    startDate: w.dateISO, eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [new URL(w.meta.image, siteUrl).toString()], url: siteUrl,
    location: { "@type": "Place", name: w.ceremony.name, address: w.ceremony.address },
    organizer: { "@type": "Person", name: `${w.groom} & ${w.bride}` },
  };
  // the dashboard keeps the original fonts, whatever the site uses
  const css = theme && `${theme}html:root:has(.db){--font-display:${playfair.style.fontFamily};--font-body:${garamond.style.fontFamily};--font-script:${script.style.fontFamily}}`;
  return (
    <html lang="en" className={`${playfair.variable} ${garamond.variable} ${script.variable}`}>
      {css && <head><style id="wedding-theme" dangerouslySetInnerHTML={{ __html: css }} /></head>}
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
