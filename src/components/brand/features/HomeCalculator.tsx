"use client";

import Link from "next/link";
import { useState } from "react";
import { huf, useTween } from "./useInView";
import { Wipe } from "@/components/Wipe";

type Mode = { key: string; label: string; note: string; prices: number[] };

/** CleanHome: price calculator built from the original "Árkalkulátor" table. */
export function HomeCalculator({ sizes, modes }: { sizes: string[]; modes: Mode[] }) {
  const [size, setSize] = useState(1);
  const [mode, setMode] = useState(0);
  const m = modes[mode];
  const price = useTween(m.prices[size]);

  return (
    <section className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:pt-36" aria-labelledby="kalkulator">
      <div className="grid overflow-hidden rounded-[2.5rem] bg-accent text-on-accent lg:grid-cols-12">
        <div className="p-8 sm:p-12 lg:col-span-7 lg:p-14">
          <h2 id="kalkulator" className="display text-[clamp(2.4rem,4.6vw,4rem)]"><Wipe>
            Árkalkulátor
          </Wipe></h2>
          <p className="mt-3 max-w-[44ch] opacity-75">Mekkora a lakás, és mit kér? Az árak az eredeti árlistánkból számolódnak.</p>

          <fieldset className="mt-10">
            <legend className="text-sm opacity-70">Lakás mérete</legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {sizes.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={size === i}
                  onClick={() => setSize(i)}
                  className={`rounded-2xl border px-4 py-4 text-left transition-[background-color,color,border-color] duration-300 ${
                    size === i ? "border-white bg-white text-accent" : "border-white/25 hover:border-white/60"
                  }`}
                >
                  <span className="display block text-[1.35rem] leading-none">{s}</span>
                  <span className="mt-1 block text-[0.8rem] opacity-70">m²</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-sm opacity-70">Szolgáltatás</legend>
            <div className="mt-3 flex flex-col gap-2">
              {modes.map((x, i) => (
                <button
                  key={x.key}
                  type="button"
                  aria-pressed={mode === i}
                  onClick={() => setMode(i)}
                  className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-[background-color,color,border-color] duration-300 ${
                    mode === i ? "border-white bg-white text-accent" : "border-white/25 hover:border-white/60"
                  }`}
                >
                  <span>
                    <span className="block font-semibold">{x.label}</span>
                    <span className="block text-[0.85rem] opacity-70">{x.note}</span>
                  </span>
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${mode === i ? "border-accent" : "border-white/40"}`} aria-hidden="true">
                    {mode === i && <span className="h-2.5 w-2.5 rounded-full bg-accent" />}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="relative flex flex-col justify-between gap-10 bg-black/15 p-8 sm:p-12 lg:col-span-5 lg:p-14">
          <div>
            <p className="text-sm opacity-70">Várható ár</p>
            <p className="display mt-3 text-[clamp(3.4rem,7vw,6rem)] leading-none tabular-nums" aria-live="polite">
              {huf(price)}
            </p>
            <p className="mt-3 opacity-70">+ áfa, {m.key === "big" ? "alkalmanként" : "hetente"}</p>
          </div>
          <div className="text-[0.92rem] opacity-75">
            Konkrét vállalási árat csak a pontos paraméterek ismeretében tudunk adni.
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/rendeles#home" className="rounded-full bg-white px-6 py-3 ui text-accent transition-opacity hover:opacity-90">
                Ajánlatot kérek
              </Link>
              <Link href="/lakastakaritas/arak" className="rounded-full border border-white/40 px-6 py-3 ui transition-colors hover:border-white">
                Teljes árlista
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
