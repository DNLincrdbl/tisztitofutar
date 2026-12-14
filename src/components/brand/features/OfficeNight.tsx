"use client";

import { useEffect, useRef, useState } from "react";
import { Rich } from "../../Rich";

const FLOORS = 9;
const COLS = 7;

/**
 * CleanOffice: the night shift. While you scroll, the steps advance and the
 * building's floors light up one after the other, bottom to top.
 */
export function OfficeNight({ steps }: { steps: string[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = box.current!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / Math.max(1, total))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const active = Math.min(steps.length - 1, Math.floor(p * steps.length));
  const lit = p * FLOORS * 1.1;

  return (
    <section ref={box} className="relative mt-24 lg:mt-36" style={{ height: `${steps.length * 70 + 40}vh` }} aria-labelledby="ejszaka">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[88rem] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-accent-text">Hogyan dolgozunk</p>
            <h2 id="ejszaka" className="display mt-3 text-[clamp(2.4rem,4.6vw,4rem)]">
              Munkaidő után jövünk
            </h2>
            <ol className="relative mt-10 min-h-[15rem]">
              {steps.map((st, i) => (
                <li
                  key={i}
                  className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    i === active ? "translate-y-0 opacity-100" : i < active ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0"
                  }`}
                  aria-hidden={i !== active}
                >
                  <span className="display text-[4.5rem] leading-none text-accent-text tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-4 max-w-[52ch] text-[1.1rem] leading-relaxed text-muted [&_strong]:text-ink">
                    <Rich text={st} />
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex gap-2" aria-hidden="true">
              {steps.map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-[width,background-color] duration-500 ${i === active ? "w-10 bg-accent" : "w-4 bg-line"}`} />
              ))}
            </div>
          </div>

          {/* the building */}
          <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:col-start-8" aria-hidden="true">
            <div className="mx-auto h-6 w-1/3 rounded-t-xl bg-surface" />
            <div className="rounded-t-[1.75rem] border border-line bg-surface p-4 sm:p-5">
              <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
                {Array.from({ length: FLOORS * COLS }, (_, k) => {
                  const floor = FLOORS - 1 - Math.floor(k / COLS);
                  const col = k % COLS;
                  const on = lit > floor + (col % 3) * 0.12;
                  return (
                    <span
                      key={k}
                      className="aspect-[3/4] rounded-[4px] transition-[background-color,box-shadow] duration-500"
                      style={{
                        background: on ? "#F3D59B" : "rgba(243,237,227,0.06)",
                        boxShadow: on ? "0 0 18px -4px rgba(243,213,155,0.55)" : "none",
                        transitionDelay: `${col * 40}ms`,
                      }}
                    />
                  );
                })}
              </div>
              <div className="mx-auto mt-4 h-12 w-16 rounded-t-xl bg-bg" />
            </div>
            <div className="h-2 rounded-b-xl bg-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
