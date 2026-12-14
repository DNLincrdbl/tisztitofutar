import { Footer } from "@/components/Footer";
import { SiteHeader, SiteLogo } from "@/components/SiteHeader";
import { company } from "@/content/company";
import { services } from "@/content/services";
import { familyLinks } from "@/content/family";
import { hubTheme, themeVars } from "@/content/themes";

export default function HubLayout({ children }: LayoutProps<"/">) {
  return (
    <div style={themeVars(hubTheme)} className="min-h-dvh bg-bg text-ink">
      <SiteHeader
        home="/"
        logo={<SiteLogo>tisztítófutár</SiteLogo>}
        links={[
          { href: "/#szalonok", label: "Szalonok" },
          { href: "/rolunk", label: "Rólunk" },
          { href: "/gyik", label: "GYIK" },
        ]}
        menuTop={services.map((s) => ({ href: `/${s.slug}`, label: s.brand, note: s.name }))}
        menuBottom={[
          { href: "/rolunk", label: "Rólunk" },
          { href: "/kapcsolat", label: "Kapcsolat" },
          { href: "/gyik", label: "GYIK" },
        ]}
        phone={company.phone}
        family={familyLinks()}
        heroGlass
      />
      <main id="tartalom">{children}</main>
      <Footer />
    </div>
  );
}
