"use client";

import { useInView } from "./useInView";
import { Wipe } from "@/components/Wipe";

const safety = [
  { text: "A kezelés előtt a kisállatokat, növényeket el kell távolítani", icon: "M7 14c-2 0-3-2-3-3.5S5 8 6 8s2 1 2 2.5S8 14 7 14Zm10 0c-1 0-1-2-1-3.5S17 8 18 8s2 1 2 2.5-1 3.5-3 3.5ZM10 9C9 9 8.5 7 8.5 5.5S9.2 3 10 3s1.5 1 1.5 2.5S11 9 10 9Zm4 0c-1 0-1.5-2-1.5-3.5S13.2 3 14 3s1.5 1 1.5 2.5S15 9 14 9Zm-2 3c3 0 5 4 5 6s-2 3-5 3-5-1-5-3 2-6 5-6Z" },
  { text: "A lakást el kell hagyni, a fertőtlenítés alatt senki ne jusson be", icon: "M5 21V4a1 1 0 0 1 1-1h9l4 2v16M5 21h14M12 12h.01" },
  { text: "A helyiség berendezésében semmilyen kárt nem tesz", icon: "M4 12V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M3 12h18v5H3zM5 17v2M19 17v2" },
];

/** CleanOzone: ozone vs chlorine, the treatment timeline and the safety rules. */
export function OzoneScience() {
  const [ref, seen] = useInView<HTMLDivElement>(0.35);

  return (
    <section className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:pt-36" aria-labelledby="ozon-vs">
      <div ref={ref} className="grid gap-4 lg:grid-cols-12">
        {/* ozone vs chlorine */}
        <div className="rounded-[2.5rem] border border-line bg-surface p-8 sm:p-12 lg:col-span-7">
          <h2 id="ozon-vs" className="display text-[clamp(2.2rem,4vw,3.6rem)]"><Wipe>
            Ózon kontra klór
          </Wipe></h2>
          <p className="mt-3 max-w-[46ch] text-muted">
            A mikroorganizmusoktól függően 600–3000-szer hatékonyabb fertőtlenítő hatású, mint a klór.
          </p>
          <div className="mt-10 flex flex-col gap-6">
            {[
              ["Klór", "1×", 0.012, "var(--muted)"],
              ["Ózon, legalább", "600×", 0.2, "var(--accent)"],
              ["Ózon, akár", "3000×", 1, "var(--accent)"],
            ].map(([label, val, w, c], i) => (
              <div key={label as string}>
                <div className="mb-2 flex items-baseline justify-between">
                  <span className="text-muted">{label}</span>
                  <span className="display text-[1.6rem] tabular-nums">{val}</span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-soft">
                  <div
                    className="h-full origin-left rounded-full transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ background: c as string, transform: `scaleX(${seen ? Math.max(w as number, 0.012) : 0})`, transitionDelay: `${i * 220}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* timeline */}
        <div className="flex flex-col rounded-[2.5rem] bg-accent p-8 text-on-accent sm:p-12 lg:col-span-5">
          <h3 className="display text-[clamp(1.8rem,3vw,2.6rem)]">1–3 óra az egész</h3>
          <p className="mt-2 opacity-75">A kezelés 1-3 órát vesz igénybe, óránként fél órás pihentetéssel. Utána nincs szükség takarításra.</p>
          <ol className="mt-auto flex flex-col gap-3 pt-10">
            {[1, 2, 3].map((h, i) => (
              <li key={h} className="grid grid-cols-[3.5rem_1fr] items-center gap-3">
                <span className="display text-[1.2rem]">{h}. óra</span>
                <span className="flex h-9 gap-1 overflow-hidden rounded-full">
                  <span
                    className="grid flex-[2] place-items-center rounded-l-full bg-on-accent/90 text-[0.8rem] font-medium text-accent transition-[opacity,transform] duration-700"
                    style={{ opacity: seen ? 1 : 0, transform: seen ? "none" : "translateX(-12px)", transitionDelay: `${400 + i * 250}ms` }}
                  >
                    ózon
                  </span>
                  <span
                    className="grid flex-1 place-items-center rounded-r-full border border-on-accent/40 text-[0.8rem] transition-opacity duration-700"
                    style={{ opacity: seen ? 1 : 0, transitionDelay: `${550 + i * 250}ms` }}
                  >
                    pihen
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* safety */}
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-12">
          {safety.map((s) => (
            <div key={s.text} className="flex items-start gap-4 rounded-[1.75rem] border border-line bg-surface p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-soft text-accent-text" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={s.icon} />
                </svg>
              </span>
              <p className="pt-1 leading-snug">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
