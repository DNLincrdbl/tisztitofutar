import Image from "next/image";
import type { Block, Service, SubPage } from "@/content/types";
import { themes } from "@/content/themes";
import { Crumbs } from "../PageShell";
import { Porthole } from "../Porthole";

/**
 * Subpage heroes. Every subpage picks a hero that fits what the page is about,
 * so a price list, a how-we-work page and an offer don't share one template.
 * Everything shown is pulled from the page's own (verbatim) content.
 */

export type SubKind = "process" | "price" | "catalog" | "offer" | "service";

export function subKind(slug: string): SubKind {
  if (/hogyan-dolgozunk|^vasalas$/.test(slug)) return "process";
  if (/mivel-|mit-/.test(slug)) return "catalog";
  if (/akcio|utazas/.test(slug)) return "offer";
  if (/(^|-)ar(ak|a)?$|arak/.test(slug)) return "price";
  return "service";
}

const plain = (t: string) => t.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();

/** First sentence, cut to a readable length. */
function gist(t: string, max = 64) {
  const first = plain(t).split(/(?<=[.!?])\s/)[0];
  return first.length > max ? `${first.slice(0, max).replace(/\s+\S*$/, "")}…` : first;
}

function points(blocks: Block[]) {
  for (const b of blocks) if (b.t === "steps") return b.items;
  for (const b of blocks) if (b.t === "list") return b.items;
  return blocks.filter((b): b is Extract<Block, { t: "h2" }> => b.t === "h2").map((b) => b.text);
}

function priceTitles(blocks: Block[]) {
  const out: string[] = [];
  for (const b of blocks) {
    if (b.t === "h2" || b.t === "h3") out.push(b.text);
    if (b.t === "prices" && b.title) out.push(b.title);
    if (b.t === "priceGroups") out.push(...b.groups.map((g) => g.title));
  }
  return [...new Set(out.map(plain))];
}

function bolds(blocks: Block[]) {
  const out: string[] = [];
  for (const b of blocks) {
    if (b.t === "list") out.push(...b.items.map((i) => gist(i, 34)));
    if (b.t === "p" || b.t === "lead") for (const m of b.text.matchAll(/\*\*(.+?)\*\*/g)) out.push(plain(m[1]));
  }
  return [...new Set(out)].filter((x) => x.length > 2 && x.length < 40);
}

function lead(blocks: Block[]) {
  const b = blocks.find((x) => x.t === "lead" || x.t === "p");
  return b && (b.t === "lead" || b.t === "p") ? plain(b.text) : "";
}

function Head({ s, p, base, className = "" }: { s: Service; p: SubPage; base: string; className?: string }) {
  return (
    <div className={`rise ${className}`}>
      <Crumbs items={[{ href: "/", label: "Tisztítófutár" }, { href: base, label: s.brand }, { label: p.nav }]} />
      <h1 className="display mt-5 text-[clamp(2.8rem,6.4vw,6rem)] leading-[0.95]">{p.title}</h1>
      <p className="mt-6 max-w-[46ch] text-[1.1rem] leading-relaxed text-muted">{p.description}</p>
    </div>
  );
}

export function SubHero({ service: s, page: p, base }: { service: Service; page: SubPage; base: string }) {
  const kind = subKind(p.slug);
  const t = themes[s.key];

  /* ── How we work: a route of numbered stops ─────────────────────────── */
  if (kind === "process") {
    const steps = points(p.blocks);
    return (
      <header className="mx-auto grid max-w-[88rem] items-center gap-12 px-5 pt-32 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:pt-40">
        <Head s={s} p={p} base={base} className="lg:col-span-6" />
        <div className="relative pb-8 lg:col-span-6">
          <div className="clip-in relative aspect-[5/4] overflow-hidden rounded-[2.5rem] bg-soft">
            <Image src={p.image} alt="" fill priority sizes="(min-width:1024px) 640px, 100vw" className="object-cover" />
          </div>
          {steps.length > 1 && (
            <div className="pop-in absolute bottom-0 left-5 flex items-center gap-4 rounded-[1.75rem] bg-surface py-3.5 pl-3.5 pr-6 shadow-[0_24px_50px_-24px_rgba(14,26,38,0.45)] sm:left-8" style={{ "--d": ".6s" } as React.CSSProperties}>
              <span className="flex -space-x-2" aria-hidden="true">
                {steps.slice(0, 6).map((_, n) => (
                  <span key={n} className="display grid h-9 w-9 place-items-center rounded-full bg-accent text-[0.95rem] text-on-accent ring-[3px] ring-surface">
                    {n + 1}
                  </span>
                ))}
              </span>
              <span className="display text-[1.25rem] leading-none">{steps.length} lépés</span>
            </div>
          )}
        </div>
      </header>
    );
  }

  /* ── Prices: a big swinging price tag listing what's inside ─────────── */
  if (kind === "price") {
    const titles = priceTitles(p.blocks).slice(0, 6);
    return (
      <header className="mx-auto grid max-w-[88rem] items-center gap-14 px-5 pt-32 sm:px-8 lg:grid-cols-12 lg:pt-40">
        <Head s={s} p={p} base={base} className="lg:col-span-7" />
        <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5">
          <svg viewBox="0 0 100 80" className="absolute -top-16 left-1/2 h-20 w-24 -translate-x-1/2 text-muted" fill="none" aria-hidden="true">
            <path d="M50 78 C 40 40, 70 30, 60 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <div className="tag-swing relative rounded-[2.2rem] bg-accent p-8 pt-16 text-on-accent shadow-[0_40px_70px_-35px_rgba(14,26,38,0.55)] [clip-path:polygon(0_14%,50%_0,100%_14%,100%_100%,0_100%)] sm:p-10 sm:pt-20">
            <span className="absolute left-1/2 top-9 h-5 w-5 -translate-x-1/2 rounded-full bg-bg shadow-[inset_0_2px_4px_rgba(0,0,0,0.25)]" aria-hidden="true" />
            <p className="display text-[2rem] leading-none">{s.brand}</p>
            <p className="mt-1 opacity-75">{p.nav}</p>
            {titles.length > 0 ? (
              <ul className="mt-7 border-t border-current/25">
                {titles.map((x) => (
                  <li key={x} className="flex items-baseline gap-3 border-b border-current/25 py-2.5 text-[0.98rem]">
                    <span>{x}</span>
                    <span className="flex-1 border-b border-dotted border-current/40" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-7 border-t border-current/25 pt-5 text-[1.05rem] leading-relaxed">{p.description}</p>
            )}
          </div>
        </div>
      </header>
    );
  }

  /* ── What we use / what we clean: centred title over a porthole ─────── */
  if (kind === "catalog") {
    const chips = bolds(p.blocks).slice(0, 8);
    return (
      <header className="mx-auto max-w-[88rem] px-5 pt-32 text-center sm:px-8 lg:pt-40">
        <div className="rise flex flex-col items-center [&_nav]:justify-center">
          <Crumbs items={[{ href: "/", label: "Tisztítófutár" }, { href: base, label: s.brand }, { label: p.nav }]} />
          <h1 className="display mt-5 text-[clamp(3rem,8vw,7.5rem)] leading-[0.92]">{p.title}</h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-[1.1rem] leading-relaxed text-muted">{p.description}</p>
        </div>
        <div className="relative mx-auto mt-14 max-w-[64rem]">
          <Porthole ring={t.ring} bolts={s.key === "yacht"} className="rise mx-auto w-[min(78vw,26rem)]">
            <Image src={p.image} alt="" fill priority sizes="420px" className="object-cover" />
          </Porthole>
          {chips.length > 0 && (
            <ul className="mt-10 flex flex-wrap justify-center gap-2 lg:absolute lg:inset-0 lg:mt-0 lg:block">
              {chips.map((c, n) => {
                // around the porthole on large screens: alternate left / right, spread top to bottom
                const left = n % 2 === 0;
                const row = Math.floor(n / 2);
                const rows = Math.ceil(chips.length / 2);
                return (
                  <li
                    key={c}
                    className="pop-in rounded-full border border-line bg-surface px-4 py-2 text-[0.95rem] shadow-[0_14px_30px_-20px_rgba(14,26,38,0.35)] lg:absolute"
                    style={
                      {
                        "--d": `${0.25 + n * 0.07}s`,
                        top: `${8 + (row * 80) / Math.max(1, rows - 1 || 1)}%`,
                        [left ? "right" : "left"]: `calc(50% + min(39vw, 13rem) + ${row % 2 ? 1.5 : 3.5}rem)`,
                      } as React.CSSProperties
                    }
                  >
                    {c}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </header>
    );
  }

  /* ── Offers: a ticket ───────────────────────────────────────────────── */
  if (kind === "offer") {
    const offer = p.blocks.find((b): b is Extract<Block, { t: "offer" }> => b.t === "offer");
    return (
      <header className="mx-auto max-w-[88rem] px-5 pt-28 sm:px-8 lg:pt-32">
        <div className="rise relative grid overflow-hidden rounded-[3rem] bg-accent text-on-accent lg:grid-cols-[1fr_22rem]">
          <div className="relative p-8 sm:p-12 lg:p-16 [&_*]:!text-current [&_nav]:opacity-80">
            <Crumbs items={[{ href: "/", label: "Tisztítófutár" }, { href: base, label: s.brand }, { label: p.nav }]} />
            <h1 className="display mt-6 max-w-[14ch] text-[clamp(3rem,7.5vw,7rem)] leading-[0.9]">{p.title}</h1>
            <p className="mt-6 max-w-[44ch] text-[1.1rem] leading-relaxed opacity-85">{p.description}</p>
          </div>
          <div className="relative border-t-2 border-dashed border-current/30 p-8 sm:p-12 lg:border-l-2 lg:border-t-0">
            {/* ticket notches */}
            <span className="absolute -left-5 -top-5 h-10 w-10 rounded-full bg-bg lg:-top-5" aria-hidden="true" />
            <span className="absolute -bottom-5 -left-5 hidden h-10 w-10 rounded-full bg-bg lg:block" aria-hidden="true" />
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[16rem] overflow-hidden rounded-[1.75rem]">
              <Image src={p.image} alt="" fill priority sizes="256px" className="object-cover" />
            </div>
            {offer && <p className="display mt-6 text-center text-[1.35rem] leading-tight">{plain(offer.title)}</p>}
            {offer?.until && <p className="mt-1 text-center text-[0.9rem] opacity-75">{offer.until}</p>}
          </div>
        </div>
      </header>
    );
  }

  /* ── A service: arch-framed photo beside the title ──────────────────── */
  const intro = lead(p.blocks);
  return (
    <header className="mx-auto grid max-w-[88rem] items-end gap-12 px-5 pt-32 sm:px-8 lg:grid-cols-12 lg:pt-36">
      <div className="lg:col-span-7 lg:pb-10">
        <Head s={s} p={p} base={base} />
        {intro && intro !== p.description && (
          <p className="rise mt-8 max-w-[52ch] border-l-2 border-accent pl-5 text-[1rem] leading-relaxed">{gist(intro, 220)}</p>
        )}
      </div>
      <div className="relative lg:col-span-5">
        <div className="arch-in relative mx-auto aspect-[4/5] w-full max-w-[30rem] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] bg-soft">
          <Image src={p.image} alt="" fill priority sizes="(min-width:1024px) 480px, 90vw" className="object-cover" />
        </div>
        <span className="display absolute -left-2 bottom-10 rounded-full bg-surface px-5 py-3 text-[1.1rem] shadow-[0_20px_40px_-20px_rgba(14,26,38,0.45)] sm:-left-6">
          {s.brand}
        </span>
      </div>
    </header>
  );
}
