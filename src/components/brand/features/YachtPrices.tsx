"use client";

import Link from "next/link";
import { useState } from "react";
import { Rich } from "../../Rich";
import { huf, useTween } from "./useInView";
import { Wipe } from "@/components/Wipe";

const num = (s: string) => Number(s.replace(/[^\d]/g, ""));

function Price({ value }: { value: number }) {
  const v = useTween(value, 600);
  return <>{huf(v)}</>;
}

/** CleanYacht: pick the boat size, the boat grows and the prices follow. */
export function YachtPrices({ sizes, rows }: { sizes: string[]; rows: string[][] }) {
  const [big, setBig] = useState(0);

  return (
    <section className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:pt-36" aria-labelledby="hajo-arak">
      <div className="overflow-hidden rounded-[2.5rem] bg-ink text-bg">
        <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-5">
            <h2 id="hajo-arak" className="display text-[clamp(2.4rem,4.6vw,4rem)]"><Wipe>
              Mekkora a hajója?
            </Wipe></h2>
            <div className="mt-8 inline-grid grid-cols-2 rounded-full bg-white/10 p-1" role="group" aria-label="Hajó mérete">
              {sizes.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={big === i}
                  onClick={() => setBig(i)}
                  className={`rounded-full px-5 py-2.5 text-[0.95rem] ui transition-[background-color,color] duration-300 ${
                    big === i ? "bg-bg text-ink" : "text-bg/70 hover:text-bg"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* the boat grows with the choice */}
            <div className="relative mt-10 h-48" aria-hidden="true">
              <svg viewBox="0 0 400 180" className="absolute inset-0 h-full w-full overflow-visible">
                <g
                  className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `scale(${big ? 1 : 0.68})`, transformOrigin: "50% 100%" }}
                >
                  <g className="bob-always">
                    <path d="M40 112h320l-30 50q-130 14-260 0Z" fill="var(--bg)" />
                    <path d="M110 112l22-36h126l28 36" fill="none" stroke="var(--bg)" strokeWidth="5" strokeLinejoin="round" />
                    <path d="M200 76V14" stroke="var(--bg)" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="150" cy="136" r="8" fill="none" stroke="var(--accent)" strokeWidth="3" />
                    <circle cx="200" cy="136" r="8" fill="none" stroke="var(--accent)" strokeWidth="3" />
                    <circle cx="250" cy="136" r="8" fill="none" stroke="var(--accent)" strokeWidth="3" />
                  </g>
                </g>
                <path d="M0 170q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-6 lg:col-start-7">
            {rows.map((r) => (
              <div key={r[0]} className="flex items-baseline justify-between gap-6 rounded-[1.5rem] bg-white/[0.06] px-6 py-5">
                <span className="text-bg/75 [&_strong]:font-semibold [&_strong]:text-bg">
                  <Rich text={r[0]} />
                </span>
                <span className="display whitespace-nowrap text-[clamp(1.6rem,2.6vw,2.2rem)] tabular-nums">
                  <Price value={num(r[1 + big])} />
                </span>
              </div>
            ))}
            <p className="mt-2 text-[0.92rem] text-bg/60">
              Speciális műveletekre (kárpit, fém, fender, dinghy, polírozás) egyedi ajánlatot adunk.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/rendeles#yacht" className="rounded-full bg-accent px-6 py-3 ui text-on-accent transition-[filter] hover:brightness-110">
                Rendelés leadása
              </Link>
              <Link href="/hajotakaritas/arak" className="rounded-full border border-white/30 px-6 py-3 ui transition-colors hover:border-white">
                Teljes árlista
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
