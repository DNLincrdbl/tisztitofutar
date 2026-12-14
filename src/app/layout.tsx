import type { Metadata, Viewport } from "next";
import { Figtree, Marcellus, Nunito } from "next/font/google";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SITE_URL, company, salons } from "@/content/company";
import { services } from "@/content/services";
import "./globals.css";

// Rounded, chunky display face with full Hungarian coverage (ő, ű)
const display = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Flared serif, only for the brand marks (close to the client's logo lettering)
const mark = Marcellus({
  variable: "--font-mark",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tisztítófutár – takarítás, ruhatisztítás, vasalás, ózonos fertőtlenítés",
    template: "%s",
  },
  description:
    "Lakás- és irodatakarítás, yacht takarítás, ruhatisztítás, ruhajavítás, vasalás házhozszállítással és ózonos fertőtlenítés Gödöllőn, Veresegyházon, Budapesten és környékén. IRON MADE Kft., 2008 óta.",
  openGraph: { type: "website", locale: "hu_HU", siteName: "Tisztítófutár" },
};

export const viewport: Viewport = { themeColor: "#F2F5F8" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Tisztítófutár – IRON MADE Kft.",
  url: SITE_URL,
  telephone: company.phoneHref,
  email: company.email,
  image: `${SITE_URL}/img/galeria-szalon.webp`,
  priceRange: "Ft",
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    addressLocality: company.city,
    postalCode: company.zip,
    addressCountry: "HU",
  },
  areaServed: ["Budapest", "Gödöllő", "Veresegyház", "Csomád"],
  department: salons.map((s) => ({
    "@type": "DryCleaningOrLaundry",
    name: `Clean Dress tisztítószalon – ${s.city}`,
    address: s.address,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Szolgáltatások",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, url: `${SITE_URL}/${s.slug}` },
    })),
  },
};

// Runs before paint: skip the loader on repeat visits in the same session.
const seenScript = `try{if(sessionStorage.getItem('tf-seen'))document.documentElement.classList.add('seen')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hu" className={`${display.variable} ${sans.variable} ${mark.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: seenScript }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#tartalom"
          className="sr-only z-[300] rounded-full bg-ink px-5 py-3 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Ugrás a tartalomra
        </a>
        <Preloader />
        <SmoothScroll />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
