"use client";

import Image from "next/image";
import type { LogoKey } from "@/content/logos";
import { BrandMark } from "./BrandMark";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { telHref } from "./Buttons";
import { PortholeMark } from "./Mark";

type NavLink = { href: string; label: string };
export type FamilyLink = { key: LogoKey; href: string; label: string; note: string; short: string; image: string; color: string; current?: boolean };

/**
 * Floating pill header shared by the hub and every brand site.
 * Solid white everywhere; over the home hero it turns into clear glass with a
 * soap-bubble rim, and melts back to white once you scroll past the hero.
 */
export function SiteHeader({
  home,
  logo,
  links,
  phone,
  orderHref = "/rendeles",
  accentButton = false,
  menuTop,
  menuBottom = [],
  family,
  heroGlass = false,
}: {
  home: string;
  logo: React.ReactNode;
  links: NavLink[];
  phone: string;
  orderHref?: string;
  accentButton?: boolean;
  /** Big links at the top of the mobile menu (defaults to `links`) */
  menuTop?: { href: string; label: string; note?: string }[];
  menuBottom?: NavLink[];
  /** The other brands, shown in a "Szolgáltatások" popover */
  family?: FamilyLink[];
  /** Clear glass while over the hero of the home page */
  heroGlass?: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [fam, setFam] = useState(false);
  const [peek, setPeek] = useState(() => Math.max(0, family?.findIndex((f) => f.current) ?? 0));
  const [y, setY] = useState(0);
  const [vh, setVh] = useState(900);
  const pill = useRef<HTMLDivElement>(null);
  const famRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setY(window.scrollY);
      pill.current?.style.setProperty("--ang", `${Math.round(window.scrollY * 0.6)}deg`);
    };
    const onResize = () => setVh(window.innerHeight);
    onScroll();
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pill]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    if (!fam) return;
    const down = (e: PointerEvent) => {
      if (!famRef.current?.contains(e.target as Node)) setFam(false);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setFam(false);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [fam]);

  const close = () => {
    setOpen(false);
    setFam(false);
  };
  const btn = accentButton ? "bg-accent text-on-accent" : "bg-ink text-bg";
  const top: { href: string; label: string; note?: string }[] = menuTop ?? links;
  const glassy = heroGlass && pathname === "/" && y < vh - 120 && !open;
  const isActive = (href: string) => !href.includes("#") && href === pathname;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        ref={pill}
        className={`glass glass-clear glass-live mx-auto flex h-14 max-w-[88rem] items-center justify-between gap-4 rounded-full pl-5 pr-2 transition-shadow duration-500 ${
          glassy ? "shadow-[0_10px_30px_-16px_rgba(14,26,38,0.3)]" : "shadow-[0_12px_36px_-18px_rgba(14,26,38,0.28)] [&::after]:opacity-0"
        }`}
      >
        <span className="nav-solid" style={{ opacity: glassy ? 0 : 1 }} aria-hidden="true" />
        <Link href={home} className="flex shrink-0 items-center gap-2.5" onClick={close}>
          {logo}
        </Link>

        <nav aria-label="Fő navigáció" className="hidden min-w-0 items-center gap-0.5 lg:flex">
          {pathname !== "/" && (
            <Link href="/" className="ui mr-1 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-3.5 py-2 text-[0.95rem] text-muted transition-colors hover:border-ink/30 hover:text-ink">
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 7.2 8 2.8l5.5 4.4M4 6.2v6.8h8V6.2" />
              </svg>
              Főoldal
            </Link>
          )}
          {family && (
            <div ref={famRef} className="relative">
              <button
                type="button"
                aria-expanded={fam}
                aria-controls="family-menu"
                onClick={() => setFam((v) => !v)}
                className="ui flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[0.95rem] text-muted transition-colors hover:text-ink aria-expanded:text-ink"
              >
                <span className="flex -space-x-1.5" aria-hidden="true">
                  {family.slice(0, 5).map((f) => (
                    <BrandMark key={f.href} k={f.key} className="h-5 w-5 rounded-full ring-2 ring-surface" />
                  ))}
                </span>
                Szolgáltatások
                <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-300 ${fam ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 4.5 6 7.5 9 4.5" />
                </svg>
              </button>
              <div
                id="family-menu"
                className={`absolute left-0 top-[calc(100%+0.9rem)] grid w-[44rem] origin-top-left grid-cols-[1fr_17rem] gap-2 rounded-[2rem] border border-line bg-surface p-2 shadow-[0_40px_80px_-30px_rgba(14,26,38,0.45)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
                  fam ? "opacity-100" : "pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0"
                }`}
                inert={!fam}
              >
                <ul className="flex flex-col gap-0.5 py-1">
                  {family.map((f, n) => (
                    <li key={f.href}>
                      <Link
                        href={f.href}
                        onClick={close}
                        onPointerEnter={() => setPeek(n)}
                        onFocus={() => setPeek(n)}
                        aria-current={f.current ? "page" : undefined}
                        className={`group relative flex items-center gap-3.5 rounded-[1.4rem] px-2.5 py-2 transition-colors ${peek === n ? "bg-soft" : ""}`}
                      >
                        <BrandMark k={f.key} className="h-11 w-11 shrink-0 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:rotate-[-8deg] group-hover:scale-105" />
                        <span className="min-w-0 flex-1">
                          <span className="display flex items-center gap-2 text-[1.08rem] leading-tight">
                            {f.label}
                            {f.current && <span className="rounded-full border border-line px-2 py-px font-sans text-[0.72rem] font-normal text-muted">itt vagy</span>}
                          </span>
                          <span className="block truncate text-[0.85rem] text-muted">{f.note}</span>
                        </span>
                        <svg viewBox="0 0 16 16" className={`mr-2 h-4 w-4 text-muted transition-[opacity,transform] duration-300 ${peek === n ? "translate-x-0 opacity-100" : "-translate-x-1.5 opacity-0"}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
                {/* preview of the hovered brand: its colour, its person, its line */}
                <div className="relative isolate overflow-hidden rounded-[1.6rem] transition-colors duration-500" style={{ background: family[peek]?.color }} aria-hidden="true">
                  <svg viewBox="0 0 200 200" className="absolute -bottom-24 left-1/2 -z-10 w-[130%] -translate-x-1/2 opacity-40" fill="none">
                    <circle cx="100" cy="100" r="96" stroke="white" strokeWidth="1" strokeDasharray="40 10" />
                    <circle cx="100" cy="100" r="78" stroke="white" strokeWidth="1" />
                  </svg>
                  <div className="absolute -bottom-16 left-1/2 -z-10 aspect-square w-[85%] -translate-x-1/2 rounded-full bg-white/18" />
                  {family.map((f, n) => (
                    <div
                      key={f.href}
                      className={`absolute inset-0 transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                        peek === n ? "translate-x-0 opacity-100 blur-0" : n < peek ? "-translate-x-8 opacity-0 blur-sm" : "translate-x-8 opacity-0 blur-sm"
                      }`}
                    >
                      <p className="relative z-10 p-5 text-[0.95rem] leading-snug text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.25)]">
                        <span className="display block text-[1.5rem]">{f.label}</span>
                        <span className="mt-1 line-clamp-3 block opacity-90">{f.short}</span>
                      </p>
                      <div className="absolute inset-x-0 bottom-0 h-[62%]">
                        <Image src={f.image} alt="" fill sizes="272px" className="object-contain object-bottom drop-shadow-[0_16px_24px_rgba(0,0,0,0.25)]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className="ui relative whitespace-nowrap rounded-full px-3.5 py-2 text-[0.95rem] text-muted transition-colors hover:text-ink aria-[current=page]:text-ink"
            >
              {l.label}
              {isActive(l.href) && <span className="absolute inset-x-3.5 -bottom-0.5 mx-auto h-[3px] w-5 rounded-full bg-accent" aria-hidden="true" />}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link href="/kapcsolat" className={`hidden rounded-full px-5 py-2.5 text-[0.95rem] ui transition-opacity hover:opacity-85 sm:block ${btn}`}>
            Kapcsolat
          </Link>
          <button
            type="button"
            className={`grid h-10 w-10 place-items-center rounded-full lg:hidden ${btn}`}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Menü bezárása" : "Menü"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 20 12" className="h-3 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" aria-hidden="true">
              {open ? <path d="M4 1l12 10M4 11L16 1" /> : <path d="M1 2h18M1 10h18" />}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="site-menu"
        hidden={!open}
        className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-[88rem] overflow-y-auto rounded-[2rem] border border-line bg-surface p-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] lg:hidden"
      >
        {pathname !== "/" && (
          <Link href="/" onClick={close} className="mb-3 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[0.95rem] text-muted">
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2.5 7.2 8 2.8l5.5 4.4M4 6.2v6.8h8V6.2" />
            </svg>
            Főoldal
          </Link>
        )}
        <ul className="flex flex-col">
          {top.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={close} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <span className="display text-[1.6rem]">{l.label}</span>
                {l.note && <span className="text-sm text-muted">{l.note}</span>}
              </Link>
            </li>
          ))}
        </ul>
        {family && (
          <div className="mt-5 flex flex-wrap gap-2">
            {family
              .filter((f) => !f.current)
              .map((f) => (
                <Link key={f.href} href={f.href} onClick={close} className="flex items-center gap-2 rounded-full border border-line py-2 pl-2 pr-4 text-[0.95rem]">
                  <span className="h-4 w-4 rounded-full" style={{ background: f.color }} aria-hidden="true" />
                  {f.label}
                </Link>
              ))}
          </div>
        )}
        {menuBottom.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-muted">
            {menuBottom.map((l) => (
              <Link key={l.href} href={l.href} onClick={close}>
                {l.label}
              </Link>
            ))}
          </div>
        )}
        <Link href={orderHref} onClick={close} className="mt-6 flex items-center justify-between rounded-[1.4rem] bg-soft px-5 py-4">
          <span className="display text-[1.2rem]">Rendelés leadása</span>
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Link>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <Link href="/kapcsolat" onClick={close} className={`block rounded-full py-3.5 text-center ui ${btn}`}>
            Kapcsolat
          </Link>
          <a href={telHref(phone)} className="block rounded-full border border-line py-3.5 text-center tabular-nums">
            {phone}
          </a>
        </div>
      </div>
    </header>
  );
}

export function SiteLogo({ children, mark }: { children: React.ReactNode; mark?: string }) {
  return (
    <>
      <PortholeMark className="h-6 w-6" fill={mark} />
      <span className="display text-[1.2rem] tracking-[-0.03em]">{children}</span>
    </>
  );
}
