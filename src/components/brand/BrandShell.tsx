import { Footer } from "../Footer";
import Image from "next/image";
import { SiteHeader } from "../SiteHeader";
import { logos } from "@/content/logos";
import type { Service } from "@/content/types";
import { themes, themeVars } from "@/content/themes";
import { familyLinks } from "@/content/family";

/** Subpages shown in the desktop header (the mobile menu lists all of them). */
const desktopNav: Record<Service["key"], string[]> = {
  home: ["bejaronoszolgalat", "nagytakaritas", "hogyan-dolgozunk", "arak"],
  office: ["hogyan-dolgozunk", "mivel-takaritunk", "arak"],
  yacht: ["hogyan-dolgozunk", "mivel-takaritunk", "arak"],
  dress: ["mit-tisztitunk", "ruhatisztitasi-arak", "vasalas", "hazhozszallitas"],
  ozone: [],
};

/** In-page anchors for brands without (enough) subpages. */
const extraNav: Partial<Record<Service["key"], { href: string; label: string }[]>> = {
  ozone: [
    { href: "/ozonos-fertotlenites#ozon-vs", label: "Ózon vs. vegyszer" },
    { href: "/ozonos-fertotlenites#garancia", label: "Garancia" },
  ],
};

/** Each brand is its own little site: own theme, header, nav. */
export function BrandShell({ service, children }: { service: Service; children: React.ReactNode }) {
  const t = themes[service.key];
  const base = `/${service.slug}`;
  const links = desktopNav[service.key]
    .map((slug) => service.subpages.find((p) => p.slug === slug))
    .filter((p) => p !== undefined)
    .map((p) => ({ href: `${base}/${p.slug}`, label: p.nav }));

  return (
    <div style={themeVars(t)} className="min-h-dvh bg-bg text-ink selection:bg-accent selection:text-on-accent">
      <SiteHeader
        home={base}
        logo={<Image src={logos[service.key].src} alt={service.brand} width={logos[service.key].w} height={logos[service.key].h} priority className="h-8 w-auto sm:h-9" />}
        links={[...links, ...(extraNav[service.key] ?? [])]}
        family={familyLinks(service.key)}
        menuTop={[{ href: base, label: service.name }, ...service.subpages.map((p) => ({ href: `${base}/${p.slug}`, label: p.nav }))]}
        menuBottom={[
          { href: "/#mosoda", label: "Többi szolgáltatás" },
          { href: "/kapcsolat", label: "Kapcsolat" },
          { href: "/aszf", label: "ÁSZF" },
        ]}
        phone={service.phone}
        orderHref={`/rendeles#${service.key}`}
        accentButton
      />
      <main id="tartalom">{children}</main>
      <Footer brand={service.key} />
    </div>
  );
}
