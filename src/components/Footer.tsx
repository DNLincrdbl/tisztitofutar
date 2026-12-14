import Image from "next/image";
import Link from "next/link";
import { company, salons, vasalok } from "@/content/company";
import { familyLinks } from "@/content/family";
import type { ServiceKey } from "@/content/types";
import { telHref } from "./Buttons";
import { PortholeMark } from "./Mark";
import { BrandMark } from "./BrandMark";

/** Shared footer: full-width rounded slab with the brand family, salons, legal and a giant wordmark. */
export function Footer({ brand }: { brand?: string }) {
  const family = familyLinks(brand as ServiceKey | undefined);
  return (
    <footer className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink text-bg sm:rounded-[3rem]">
        {/* faint arcs, like the hero disc */}
        <svg viewBox="0 0 1000 1000" className="pointer-events-none absolute -right-[18rem] -top-[22rem] -z-10 w-[56rem] opacity-[0.08]" fill="none" aria-hidden="true">
          <circle cx="500" cy="500" r="496" stroke="currentColor" strokeWidth="2" strokeDasharray="520 140 60 140" />
          <circle cx="500" cy="500" r="430" stroke="currentColor" strokeWidth="2" strokeDasharray="300 90" />
          <circle cx="500" cy="500" r="360" stroke="currentColor" strokeWidth="2" />
        </svg>

        <div className="px-6 pt-14 sm:px-12 sm:pt-20 lg:px-16">
          {/* call to action row */}
          <div className="flex flex-col gap-8 border-b border-bg/12 pb-12 lg:flex-row lg:items-end lg:justify-between">
            <p className="display max-w-[14ch] text-[clamp(2.6rem,5.6vw,5.2rem)] leading-[0.95]">
              Mert szenvedélyünk a tisztaság
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/rendeles" className="inline-flex items-center gap-3 rounded-full bg-bg py-2 pl-2 pr-6 ui text-ink transition-transform active:scale-[0.98]">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-bg" aria-hidden="true">
                  <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <rect x="3" y="4.5" width="14" height="12.5" rx="2.5" />
                    <path d="M3 8.5h14M7 2.5v4M13 2.5v4" />
                  </svg>
                </span>
                Rendelés leadása
              </Link>
              <a href={telHref(company.phone)} className="rounded-full border border-bg/20 px-6 py-3.5 tabular-nums transition-colors hover:bg-bg/10">
                {company.phone}
              </a>
            </div>
          </div>

          <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="mb-5 text-sm opacity-50">A Tisztítófutár családja</h2>
              <ul className="grid gap-1 sm:grid-cols-2">
                {family.map((f) => (
                  <li key={f.href}>
                    <Link
                      href={f.href}
                      aria-current={f.current ? "page" : undefined}
                      className={`group flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 transition-colors hover:bg-bg/8 ${f.current ? "bg-bg/8" : ""}`}
                    >
                      <BrandMark k={f.key} className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:-rotate-12" />
                      <span className="min-w-0">
                        <span className="display block text-[1.1rem] leading-tight">{f.label}</span>
                        <span className="block truncate text-[0.8rem] opacity-55">{f.note}</span>
                      </span>
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={vasalok.url} className="group flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 transition-colors hover:bg-bg/8">
                    <BrandMark k="vasalok" className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:-rotate-12" />
                    <span className="min-w-0">
                      <span className="display block text-[1.1rem] leading-tight">VasalOK</span>
                      <span className="block truncate text-[0.8rem] opacity-55">vasalok.com ↗</span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h2 className="mb-5 text-sm opacity-50">Szalonjaink</h2>
              <ul className="flex flex-col gap-5">
                {salons.map((s) => (
                  <li key={s.city} className="grid grid-cols-[1fr_auto] gap-x-6 text-[0.95rem]">
                    <span className="display text-[1.15rem]">{s.city}</span>
                    <span className="row-span-2 text-right text-[0.85rem] tabular-nums leading-relaxed opacity-60">
                      {s.hours.map(([d, h]) => (
                        <span key={d} className="block">
                          {d} {h}
                        </span>
                      ))}
                    </span>
                    <span className="opacity-60">{s.address}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h2 className="mb-5 text-sm opacity-50">Információ</h2>
              <ul className="flex flex-col gap-2.5 text-[0.95rem]">
                {[
                  ["/rendeles", "Rendelésfelvétel"],
                  ["/rolunk", "Rólunk"],
                  ["/gyik", "GYIK"],
                  ["/kapcsolat", "Kapcsolat, impresszum"],
                  ["/aszf", "ÁSZF"],
                  ["/palyazat", "Pályázat"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="link-u opacity-75 transition-opacity hover:opacity-100">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <a href={`mailto:${company.email}`} className="mt-6 block text-[0.95rem] opacity-75 transition-opacity hover:opacity-100">
                {company.email}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6 border-t border-bg/12 py-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3 text-sm opacity-55">
              <PortholeMark className="h-6 w-6" />
              <p>
                {company.name}, {company.address}. Adószám: {company.taxId}
                <span className="block sm:inline"> · © 2026 tisztitofutar.hu</span>
              </p>
            </div>
            <Link href="/palyazat" className="block w-[11rem] shrink-0 overflow-hidden rounded-2xl bg-white p-2" aria-label="Széchenyi 2020 pályázati tájékoztató">
              <Image src="/img/palyazat.webp" alt="Széchenyi 2020 – Magyarország Kormánya, Európai Unió, Európai Regionális Fejlesztési Alap" width={389} height={271} className="h-auto w-full" />
            </Link>
          </div>
        </div>

        {/* giant wordmark, cropped by the rounded bottom edge */}
        <p
          className="display pointer-events-none -mb-[0.24em] select-none whitespace-nowrap px-4 text-center text-[17.5vw] leading-[0.8] text-bg/[0.07]"
          aria-hidden="true"
        >
          tisztítófutár
        </p>
      </div>
    </footer>
  );
}
