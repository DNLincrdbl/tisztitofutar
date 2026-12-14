import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlockView, Sections } from "../Blocks";
import { ServiceIndex } from "./ServiceIndex";
import { SubHero } from "./SubHero";
import { logos } from "@/content/logos";
import { Ribbons } from "../BrandMark";
import { OrderButton, PhoneLink } from "../Buttons";
import { PageTransition } from "../PageTransition";
import { Rich } from "../Rich";
import { guarantee, SITE_URL } from "@/content/company";
import { dressGuarantee, getServiceByKey } from "@/content/services";
import type { Block, Service, ServiceKey } from "@/content/types";
import { highlights } from "@/content/highlights";
import { Wipe } from "@/components/Wipe";

export function svc(key: ServiceKey) {
  return getServiceByKey(key)!;
}

/* ---------------- metadata helpers ---------------- */

export function brandMetadata(s: Service): Metadata {
  return {
    title: `${s.name} – ${s.brand} | Tisztítófutár`,
    description: s.description,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { title: `${s.brand} – ${s.name}`, description: s.description, images: [s.heroImages[0].src] },
  };
}

export function subMetadata(s: Service, slug: string): Metadata {
  const p = s.subpages.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} | ${s.brand}`,
    description: p.description,
    alternates: { canonical: `/${s.slug}/${p.slug}` },
    openGraph: { title: p.title, description: p.description, images: [p.image] },
  };
}

function crumbsLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  };
}

/* ---------------- brand home ---------------- */

/** First price block among the brand's price pages, for the teaser. */
function priceTeaser(s: Service) {
  const page = s.subpages.find((p) => /(^|-)ar(ak|a)?$/.test(p.slug) && p.blocks.some((b) => b.t === "prices" || b.t === "priceGroups"));
  if (!page) return null;
  const b = page.blocks.find((x) => x.t === "prices" || x.t === "priceGroups")!;
  const block: Block = b.t === "priceGroups" ? { ...b, groups: b.groups.slice(0, 2) } : b;
  return { page, block };
}

export function BrandHome({
  service: s,
  hero,
  feature,
  story,
}: {
  service: Service;
  hero: React.ReactNode;
  feature?: React.ReactNode;
  /** replaces the generic section flow with a page-specific composition */
  story?: React.ReactNode;
}) {
  const base = `/${s.slug}`;
  const facts = highlights[s.key];
  const teaser = feature ? null : priceTeaser(s);
  const gallery = s.heroImages.length >= 3 ? s.heroImages.slice(0, 4) : null;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: `${SITE_URL}${base}`,
    provider: { "@type": "LocalBusiness", name: "IRON MADE Kft. – Tisztítófutár", telephone: s.phone },
    areaServed: ["Budapest", "Gödöllő", "Veresegyház"],
  };

  return (
    <PageTransition>
      {hero}

      {/* key facts */}
      <section className="mx-auto max-w-[88rem] px-5 sm:px-8" aria-label="Röviden">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-line bg-line lg:grid-cols-4">
          {facts.map(([v, l]) => (
            <div key={v} className="flex flex-col gap-2 bg-surface p-6 sm:p-8">
              <dt className="display order-1 text-[clamp(2rem,4vw,3.4rem)] leading-none tabular-nums text-accent-text">{v}</dt>
              <dd className="order-2 max-w-[24ch] text-[0.95rem] leading-snug text-muted">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* story */}
      {story ?? (
        <div className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:pt-36">
          <Sections blocks={s.blocks} first={s.name} />
        </div>
      )}

      {feature}

      {/* photos */}
      {gallery && (
        <section className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:pt-36" aria-label="Képek a munkánkról">
          <div className="grid h-[28rem] grid-cols-6 grid-rows-2 gap-3 sm:h-[34rem] sm:gap-4">
            {gallery.map((g, i) => (
              <figure
                key={g.src}
                className={`relative overflow-hidden rounded-[1.75rem] ${
                  ["col-span-6 row-span-1 sm:col-span-3 sm:row-span-2", "col-span-3 sm:col-span-3", "col-span-3 sm:col-span-2", "hidden sm:col-span-1 sm:block"][i]
                }`}
              >
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* services */}
      {s.subpages.length > 0 && (
        <section className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:pt-36" aria-labelledby="aloldalak">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 id="aloldalak" className="display max-w-[14ch] text-[clamp(2.4rem,5vw,4.4rem)]"><Wipe>
              Minden, amit {s.key === "dress" ? "a szalonban" : "nálunk"} kérhet
            </Wipe></h2>
            <p className="max-w-[34ch] text-muted">{s.subpages.length} téma, az árakkal együtt</p>
          </div>
          <ServiceIndex items={s.subpages.map((p) => ({ href: `${base}/${p.slug}`, label: p.nav, desc: p.description, image: p.image }))} />
        </section>
      )}

      {/* price teaser */}
      {teaser && (
        <section className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:pt-36" aria-labelledby="arak-cim">
          <div className="grid gap-10 rounded-[2.5rem] bg-soft p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-4">
              <h2 id="arak-cim" className="display text-[clamp(2.4rem,4.4vw,3.8rem)]"><Wipe>
                Áraink
              </Wipe></h2>
              <p className="mt-4 max-w-[30ch] text-muted">{teaser.page.description}</p>
              <Link
                href={`${base}/${teaser.page.slug}`}
                className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 ui text-bg transition-opacity hover:opacity-85"
              >
                Teljes árlista
              </Link>
            </div>
            <div className="lg:col-span-8">
              <BlockView b={teaser.block} />
            </div>
          </div>
        </section>
      )}

      <Guarantee service={s} />
      <Cta service={s} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsLd([{ name: "Tisztítófutár", path: "/" }, { name: s.name, path: base }])) }}
      />
    </PageTransition>
  );
}

/* ---------------- brand subpage ---------------- */

export function BrandSub({ service: s, slug }: { service: Service; slug: string }) {
  const idx = s.subpages.findIndex((x) => x.slug === slug);
  const p = s.subpages[idx];
  const next = s.subpages[(idx + 1) % s.subpages.length];
  const base = `/${s.slug}`;

  return (
    <PageTransition>
      <div className="relative isolate">
        <Ribbons className="absolute inset-x-0 top-[38%] -z-10 h-[50%] w-full text-accent opacity-70" />
        <SubHero service={s} page={p} base={base} />
      </div>
      <div className="mx-auto max-w-[88rem] px-5 pt-12 sm:px-8 lg:pt-16">
        <nav aria-label={`${s.brand} oldalai`} className="mt-4 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          {s.subpages.map((o) => (
            <Link
              key={o.slug}
              href={`${base}/${o.slug}`}
              aria-current={o.slug === slug ? "page" : undefined}
              className={`ui shrink-0 rounded-full border px-4 py-2 text-[0.92rem] transition-colors ${
                o.slug === slug ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-muted hover:text-ink"
              }`}
            >
              {o.nav}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto max-w-[88rem] px-5 pt-16 sm:px-8 lg:pt-24">
        <Sections blocks={p.blocks} />
      </div>

      {next && next.slug !== slug && (
        <section className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:pt-36">
          <Link href={`${base}/${next.slug}`} className="group relative block overflow-hidden rounded-[2.5rem] bg-ink text-bg">
            <div className="absolute inset-y-0 right-0 hidden w-1/2 sm:block">
              <Image src={next.image} alt="" fill sizes="50vw" className="object-cover opacity-80 transition-[opacity,scale] duration-700 group-hover:scale-105 group-hover:opacity-100" />
            </div>
            <div className="relative p-8 sm:w-1/2 sm:p-12 lg:p-16">
              <p className="text-[0.95rem] opacity-60">Következő oldal</p>
              <p className="display mt-3 text-[clamp(2.2rem,4.6vw,4rem)]">{next.nav}</p>
              <p className="mt-4 line-clamp-2 max-w-[36ch] opacity-70">{next.description}</p>
              <span className="mt-8 inline-grid h-12 w-12 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </div>
          </Link>
        </section>
      )}

      <Cta service={s} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            crumbsLd([
              { name: "Tisztítófutár", path: "/" },
              { name: s.name, path: base },
              { name: p.nav, path: `${base}/${p.slug}` },
            ]),
          ),
        }}
      />
    </PageTransition>
  );
}

/* ---------------- shared sections ---------------- */

function Guarantee({ service: s }: { service: Service }) {
  if (s.key === "ozone") return null;
  return (
    <section className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:pt-32" aria-labelledby="garancia">
      <div className="grid gap-10 rounded-[2.5rem] bg-soft p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
        <div className="lg:col-span-5">
          <h2 id="garancia" className="display text-[clamp(2.4rem,4.4vw,3.8rem)]"><Wipe>
            Garancia
          </Wipe></h2>
          {s.key !== "dress" && (
            <p className="mt-3 max-w-[28ch] text-muted">15 millió forintos felelősségbiztosítás minden munkánk mögött.</p>
          )}
        </div>
        <div className="flex flex-col gap-5 lg:col-span-6 lg:col-start-7">
          {s.key === "dress" ? (
            <p className="prose-tf">{dressGuarantee}</p>
          ) : (
            guarantee.map((b, i) =>
              b.t === "p" ? (
                <p key={i} className="prose-tf">
                  <Rich text={b.text} />
                </p>
              ) : null,
            )
          )}
        </div>
      </div>
    </section>
  );
}

function Cta({ service: s }: { service: Service }) {
  return (
    <section className="relative mx-auto max-w-[88rem] px-5 py-24 sm:px-8 lg:py-32">
      <Ribbons className="absolute inset-x-0 bottom-4 -z-10 h-56 w-full text-accent" />
      <div className="flex flex-col items-start justify-between gap-8 border-t border-line pt-12 lg:flex-row lg:items-end">
        <p className="display max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)]">Velünk a rendelés is gyerekjáték…</p>
        <div className="flex flex-wrap gap-3">
          <OrderButton href={`/rendeles#${s.key}`}>Rendelés leadása</OrderButton>
          <PhoneLink phone={s.phone} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- hero frame ---------------- */

export function HeroFrame({
  service: s,
  children,
  below,
  className = "",
}: {
  service: Service;
  /** the porthole moment */
  children: React.ReactNode;
  /** small line under the text column */
  below?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative isolate overflow-hidden ${className}`}>
      <Ribbons className="absolute inset-x-0 bottom-[8%] -z-10 h-[40%] w-full text-accent opacity-60" />
      <div className="mx-auto grid max-w-[88rem] lg:min-h-[min(100svh,64rem)] items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-32">
        <div className="rise lg:col-span-6">
          <Image src={logos[s.key].src} alt={s.brand} width={logos[s.key].w} height={logos[s.key].h} priority className="h-16 w-auto sm:h-20" />
          <h1 className="display mt-6 max-w-[14ch] text-[clamp(2.8rem,5.6vw,5.4rem)]">{s.h1}</h1>
          <p className="mt-6 max-w-[38ch] text-[1.15rem] leading-relaxed text-muted">
            <Rich text={s.short} />
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <OrderButton href={`/rendeles#${s.key}`}>Rendelés leadása</OrderButton>
            <PhoneLink phone={s.phone} />
          </div>
          {below && <div className="mt-10">{below}</div>}
        </div>
        <div className="relative mx-auto w-full max-w-[34rem] lg:col-span-6 lg:max-w-none">{children}</div>
      </div>
    </section>
  );
}
