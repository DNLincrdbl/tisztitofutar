"use client";

import { useMemo, useState } from "react";
import { Wipe } from "@/components/Wipe";

type Group = { title: string; rows: [string, string][] };

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ô/g, "o");

/** CleanDress: search every price on the list; results hang as price tags. */
export function DressFinder({ groups }: { groups: Group[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);

  const all = useMemo(
    () => groups.flatMap((g) => g.rows.map(([name, price]) => ({ name, price, cat: g.title.replace(/\s*\(.*\)$/, ""), unit: g.title.match(/\((.*)\)/)?.[1] ?? "" }))),
    [groups],
  );
  const cats = useMemo(() => Array.from(new Set(all.map((x) => x.cat))), [all]);
  const list = all.filter((x) => (!cat || x.cat === cat) && (!q || norm(x.name).includes(norm(q))));

  return (
    <section className="mx-auto max-w-[88rem] px-5 pt-24 sm:px-8 lg:pt-36" aria-labelledby="arkereso">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 id="arkereso" className="display max-w-[12ch] text-[clamp(2.4rem,5vw,4.4rem)]"><Wipe>
          Mennyibe kerül a tisztítás?
        </Wipe></h2>
        <label className="relative block w-full max-w-md">
          <span className="sr-only">Keresés az árlistában</span>
          <svg viewBox="0 0 20 20" className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <circle cx="9" cy="9" r="6" />
            <path d="m14 14 4 4" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Például kabát, öltöny, függöny"
            className="w-full rounded-full border border-line bg-surface py-4 pl-13 pr-5 text-[1.05rem] text-ink outline-none transition-[border-color,box-shadow] focus:border-accent focus:ring-4 focus:ring-accent/15"
          />
        </label>
      </div>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]" role="group" aria-label="Kategória">
        {[null, ...cats].map((c) => (
          <button
            key={c ?? "all"}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`shrink-0 rounded-full border px-4 py-2 text-[0.92rem] transition-[background-color,color,border-color] duration-300 ${
              cat === c ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-muted hover:text-ink"
            }`}
          >
            {c ?? "Mind"}
          </button>
        ))}
      </div>

      <ul key={`${cat}-${q}`} className="mt-8 grid grid-cols-1 gap-x-4 gap-y-6 pt-4 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
        {list.map((x, i) => (
          <li
            key={x.cat + x.name}
            className="tag-drop relative rounded-[1.25rem] border border-line bg-surface p-5 pl-12 shadow-[0_14px_30px_-20px_rgba(42,18,34,0.5)]"
            style={{ animationDelay: `${Math.min(i, 16) * 30}ms` }}
          >
            <span className="absolute left-4 top-6 h-3 w-3 rounded-full border-2 border-soft bg-bg" aria-hidden="true" />
            <span className="absolute -top-4 left-[1.3rem] h-5 w-px bg-ink/20" aria-hidden="true" />
            <span className="block text-[0.8rem] text-muted">{x.cat}</span>
            <span className="mt-1 block font-medium leading-snug text-ink">{x.name}</span>
            <span className="display mt-2 block text-[1.5rem] leading-none tabular-nums text-accent-text">
              {x.price}
              {x.unit && <span className="ml-1.5 align-middle font-sans text-[0.75rem] font-normal text-muted">{x.unit}</span>}
            </span>
          </li>
        ))}
        {list.length === 0 && (
          <li className="col-span-full rounded-[1.5rem] border border-dashed border-line p-8 text-muted">
            Erre nincs tétel az árlistában. Hívjon minket, és megmondjuk az árat: 06-70-70-83-335
          </li>
        )}
      </ul>
    </section>
  );
}
