import type { Metadata, Viewport } from "next";
import { Anton, DM_Sans, JetBrains_Mono, Kalam } from "next/font/google";
import "./globals.css";
import { site, flagship, branches } from "@/lib/site";
import { menu, categories, formatRs } from "@/lib/menu";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });
const script = Kalam({ weight: "700", subsets: ["latin"], variable: "--font-script-face", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-face", display: "swap", weight: ["500"] });

const description =
  "Chicago-inspired deep-dish pizzas, indulgent burgers and bold flavours in DHA Phase 1, Lahore. Explore the full menu and order online from Chicago Street.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Chicago Street — Deep Dish Pizza & Burgers | DHA Phase 1, Lahore",
  description,
  keywords: ["Chicago Street", "deep dish pizza Lahore", "DHA Phase 1 restaurant", "molten lava burger", "loaded fries Lahore"],
  openGraph: {
    title: "Chicago Street — Go Deep. Eat Big.",
    description,
    type: "website",
    locale: "en_PK",
    siteName: "Chicago Street",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Chicago Street deep dish pizza cheese pull" }],
  },
  twitter: { card: "summary_large_image", title: "Chicago Street — Go Deep. Eat Big.", description, images: ["/images/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#1abac1",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  image: [`${site.url}/images/og.jpg`],
  logo: `${site.url}/images/logo-original.jpg`,
  url: site.url,
  telephone: flagship.tel,
  servesCuisine: ["Pizza", "Burgers", "Fast Food"],
  priceRange: "Rs 59 – Rs 2,300",
  acceptsReservations: false,
  menu: site.orderUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: "32/2, Street 14, Sector A Commercial, DHA Phase 1",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    postalCode: "54000",
    addressCountry: "PK",
  },
  geo: { "@type": "GeoCoordinates", latitude: flagship.lat, longitude: flagship.lng },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "15:00",
      closes: "02:00",
    },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: site.google.rating, reviewCount: site.google.count },
  sameAs: [site.instagram],
  potentialAction: { "@type": "OrderAction", target: site.orderUrl },
  department: branches.slice(1).map((b) => ({
    "@type": "Restaurant",
    name: `${site.name} — ${b.name}`,
    telephone: b.tel,
    address: { "@type": "PostalAddress", streetAddress: b.address, addressLocality: "Lahore", addressCountry: "PK" },
    geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng },
  })),
  hasMenu: {
    "@type": "Menu",
    hasMenuSection: categories.map((c) => ({
      "@type": "MenuSection",
      name: c.name,
      hasMenuItem: menu
        .filter((m) => m.category === c.id)
        .map((m) => ({
          "@type": "MenuItem",
          name: m.name,
          offers: { "@type": "Offer", price: m.price, priceCurrency: "PKR", url: m.url, description: formatRs(m.price) },
        })),
    })),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${dm.variable} ${mono.variable} ${script.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
