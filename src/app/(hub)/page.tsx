import Image from "next/image";
import Link from "next/link";
import { HeroStage, type Slide } from "@/components/hub/HeroStage";
import { highlights } from "@/content/highlights";
import { HubObject } from "@/components/hub/HubObjects";
import { OrderButton, PhoneLink } from "@/components/Buttons";
import { PageTransition } from "@/components/PageTransition";
import { Rich } from "@/components/Rich";
import { company, guarantee, vasalok } from "@/content/company";
import { services } from "@/content/services";
import { Wipe } from "@/components/Wipe";
import { SalonPicker } from "@/components/SalonPicker";

const drum: Record<string, string> = {
  home: "/img/home-takarito.webp",
  office: "/img/office-lobby.webp",
  yacht: "/img/yacht-kikoto.webp",
  dress: "/img/galeria-szalon.webp",
  ozone: "/img/ozon-viz.webp",
};

const look: Record<string, { image: string; alt: string; disc: string; bg: string; ink: string; chips: string[] }> = {
  home: {
    image: "/img/hero/home.webp",
    alt: "Mosolygó takarítónő egy vödör tisztítószerrel",
    disc: "#9A6BB3",
    bg: "#F3EEF7",
    ink: "#5A2A6E",
    chips: ["Bejárónőszolgálat", "Nagytakarítás", "Függöny- és szőnyegtisztítás"],
  },
  office: {
    image: "/img/hero/office-2.webp",
    alt: "Mosolygó takarító egyenruhában",
    disc: "#C9A15F",
    bg: "#F6F1E8",
    ink: "#7A5520",
    chips: ["Irodatakarítás", "Szállodai takarítás", "BIO tisztítószerek"],
  },
  yacht: {
    image: "/img/hero/yacht.webp",
    alt: "Két takarító egyenruhában, felmosóval",
    disc: "#3A86C8",
    bg: "#EAF3FA",
    ink: "#1D6BB0",
    chips: ["Eseti megbízások", "Havi vagy szezonális törődés", "100%-ban lebomló szerek"],
  },
  dress: {
    image: "/img/hero/dress.webp",
    alt: "Mosolygó nő vállfán lógó kabáttal",
    disc: "#CF6FA6",
    bg: "#FBEFF5",
    ink: "#9C3F78",
    chips: ["Ruhatisztítás", "Ruhajavítás", "Vasalás háztól házig"],
  },
  ozone: {
    image: "/img/hero/ozone.webp",
    alt: "Védőruhás szakember fertőtlenítő spray-vel",
    disc: "#2FA7A2",
    bg: "#E6F5F4",
    ink: "#167C78",
    chips: ["Szagtalanítás", "Penész és poratka ellen", "Vírusok, baktériumok ellen"],
  },
};

const heroSlides: Slide[] = services.map((s) => ({
  key: s.key,
  brand: s.brand,
  href: `/${s.slug}`,
  short: s.short,
  fact: highlights[s.key][0],
  ...look[s.key],
}));

export default function HomePage() {
  return (
    <PageTransition>
      <HeroStage slides={heroSlides} />

      {/* The street: one shopfront per brand */}
      <section
        id="mosoda"
        className="hub-hero relative scroll-mt-16 overflow-hidden bg-bg pt-24 text-ink transition-[background-color,color] duration-500 lg:pt-32"
        aria-labelledby="mosoda-cim"
      >
        <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <h2 id="mosoda-cim" className="display text-[clamp(2.8rem,6.4vw,6rem)] lg:col-span-8"><Wipe>Hat szolgáltatás, egy&nbsp;család</Wipe></h2>
            <p className="max-w-[34ch] pb-2 text-[1.15rem] leading-relaxed text-muted transition-colors duration-500 lg:col-span-4">
              Takarítás otthonra, irodába és hajóra, ruhatisztítás, vasalás és ózonos fertőtlenítés. Válasszon
              szolgáltatást, a többit mi intézzük.
            </p>
          </div>
        </div>

        <div className="relative mt-12 pb-10 sm:mt-16">
          <ul className="street mx-auto flex max-w-[88rem] snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 pt-4 [scrollbar-width:none] sm:px-8 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible">
            {services.map((s, i) => (
              <li key={s.key} className="rise w-[38vw] shrink-0 snap-start sm:w-[28vw] lg:w-auto">
                <div style={{ animationDelay: `${0.2 + i * 0.08}s` }}>
                  <HubObject kind={s.key} href={`/${s.slug}`} brand={s.brand} name={s.name} image={drum[s.key]} vt={`porthole-${s.key}`} priority />
                </div>
              </li>
            ))}
            <li className="rise w-[38vw] shrink-0 snap-start sm:w-[28vw] lg:w-auto">
              <div style={{ animationDelay: "0.68s" }}>
                <HubObject kind="vasalok" href={vasalok.url} external brand="VasalOK" name={vasalok.name} image={vasalok.image} />
              </div>
            </li>
          </ul>
          <div className="mx-auto mt-6 flex max-w-[88rem] items-center justify-between gap-6 border-t border-line px-5 pt-5 text-[0.95rem] text-muted transition-colors duration-500 sm:px-8">
            <span>2008 óta Gödöllőn, Veresegyházon és Budapesten</span>
            <span className="hidden sm:inline">{company.phone}</span>
          </div>
        </div>
      </section>

      {/* Rendelés */}
      <section className="mx-auto max-w-[88rem] px-5 pt-28 sm:px-8 lg:pt-40" aria-labelledby="rendeles-cim">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="rendeles-cim" className="display text-[clamp(2.4rem,4.8vw,4.2rem)]"><Wipe>
              Velünk a rendelés is gyerekjáték…
            </Wipe></h2>
            <ol className="mt-10 flex flex-col">
              {[
                ["Jöjjön be hozzánk", "Gödöllőn, Veresegyházon és Budapesten várjuk szalonjainkban."],
                ["Hívja futárunkat", "Kiszállás Budapest és Gödöllő 20 km-es körzetében."],
                ["Vagy kattintson a rendelésre", "Hogy a tisztaságra többé nem legyen gondja!"],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-5">
                  <span className="display text-[1.6rem] text-muted tabular-nums">{i + 1}</span>
                  <div>
                    <p className="display text-[1.5rem] leading-tight">{t}</p>
                    <p className="mt-1 text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <OrderButton tone="ink">Rendelésfelvétel most!</OrderButton>
              <PhoneLink phone={company.phone} />
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] lg:col-span-5 lg:col-start-8">
            <Image src="/img/furdo.webp" alt="Kád tisztítása szivaccsal" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Garancia */}
      <section className="mx-auto max-w-[88rem] px-5 pt-28 sm:px-8 lg:pt-40" aria-labelledby="garancia">
        <div className="grid gap-10 rounded-[2.5rem] bg-surface p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="lg:col-span-5">
            <p className="display text-[clamp(4rem,9vw,7.5rem)] leading-[0.9] tabular-nums">15M</p>
            <h2 id="garancia" className="display mt-4 text-[clamp(1.6rem,2.6vw,2.2rem)]">
              Garancia
            </h2>
            <p className="mt-2 max-w-[28ch] text-muted">15 millió forintos felelősségbiztosítás minden munkánk mögött.</p>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-6 lg:col-start-7">
            {guarantee.map((b, i) =>
              b.t === "p" ? (
                <p key={i} className="prose-tf">
                  <Rich text={b.text} />
                </p>
              ) : null,
            )}
          </div>
        </div>
      </section>

      {/* Szalonok */}
      <section className="mx-auto max-w-[88rem] px-5 py-28 sm:px-8 lg:py-40" aria-labelledby="szalonok">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="szalonok" className="display scroll-mt-28 text-[clamp(2.6rem,5vw,4.5rem)]"><Wipe>
            Szalonjaink
          </Wipe></h2>
          <p className="max-w-[44ch] text-muted">Vasalás, ruhatisztítás, ruhajavítás. Minden egy helyen szalonjainkban!</p>
        </div>
        <div className="mt-12">
          <SalonPicker />
        </div>
        <p className="mt-6 text-sm text-muted">
          Kiszállás Budapest és Gödöllő 20 km-es körzetében. A részletekért lásd az{" "}
          <Link href="/aszf" className="link-u">ÁSZF-et</Link>.
        </p>
      </section>
    </PageTransition>
  );
}
