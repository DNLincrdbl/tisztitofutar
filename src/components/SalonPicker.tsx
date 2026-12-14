"use client";

import { useState, useSyncExternalStore } from "react";
import { salons } from "@/content/company";

type Salon = (typeof salons)[number];

/** "08:00 – 17:00" → [480, 1020] minutes */
function range(h: string): [number, number] | null {
  const m = h.match(/(\d{1,2}):(\d{2})\s*–\s*(\d{1,2}):(\d{2})/);
  return m ? [+m[1] * 60 + +m[2], +m[3] * 60 + +m[4]] : null;
}

/** Open right now? Uses Hungarian local time; Sunday is closed. */
function openNow(s: Salon, now: Date) {
  const t = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Budapest", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const day = t.find((p) => p.type === "weekday")?.value ?? "";
  const min = +(t.find((p) => p.type === "hour")?.value ?? 0) * 60 + +(t.find((p) => p.type === "minute")?.value ?? 0);
  const row = s.hours.find(([d]) => (day === "Sat" ? d.startsWith("SZ") : day !== "Sun" && d.startsWith("H")));
  const r = row && range(row[1]);
  return !!r && min >= r[0] && min < r[1];
}

// minute ticker for the live status (null on the server, so nothing is guessed at build time)
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60_000);

const mapSrc = (s: Salon) => `https://www.google.com/maps?q=${encodeURIComponent(s.address)}&hl=hu&z=16&output=embed`;
const routeHref = (s: Salon) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.address)}`;

export function SalonPicker() {
  const [i, setI] = useState(0);
  const [loaded, setLoaded] = useState<Record<number, boolean>>({ 0: true });
  const minute = useSyncExternalStore(subscribe, minuteNow, () => null);
  const now = minute === null ? null : new Date(minute * 60_000);

  const pick = (n: number) => {
    setI(n);
    setLoaded((l) => ({ ...l, [n]: true }));
  };

  return (
    <div className="grid gap-3 rounded-[2.5rem] border border-line bg-surface p-3 shadow-[0_40px_80px_-50px_rgba(14,26,38,0.35)] lg:grid-cols-[minmax(0,26rem)_1fr]">
      <ul className="flex flex-col gap-1.5" role="tablist" aria-label="Szalonok" aria-orientation="vertical">
        {salons.map((s, n) => {
          const on = n === i;
          const open = now && openNow(s, now);
          return (
            <li key={s.city} role="presentation">
              <button
                type="button"
                role="tab"
                id={`szalon-${n}`}
                aria-selected={on}
                aria-controls="szalon-terkep"
                onClick={() => pick(n)}
                className={`group relative w-full rounded-[2rem] p-6 text-left transition-colors duration-300 sm:p-7 ${on ? "bg-ink text-bg" : "hover:bg-soft"}`}
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="display text-[clamp(1.8rem,2.6vw,2.3rem)] leading-none">{s.city}</span>
                  {now && (
                    <span className={`mt-1 flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.78rem] ${on ? "bg-bg/12" : "bg-soft"}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${open ? "bg-[#2FB37A]" : "bg-current opacity-40"}`} aria-hidden="true" />
                      {open ? "Most nyitva" : "Zárva"}
                    </span>
                  )}
                </span>
                <span className={`mt-2 block text-[0.95rem] ${on ? "opacity-70" : "text-muted"}`}>{s.address}</span>
                <span
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <span className="overflow-hidden">
                    <span className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-[0.95rem]">
                      {s.hours.map(([d, h]) => (
                        <span key={d} className="contents">
                          <span className="opacity-60">{d}</span>
                          <span className="tabular-nums">{h}</span>
                        </span>
                      ))}
                      <span className="opacity-60">Tel.</span>
                      <span className="tabular-nums">{s.phone}</span>
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
        <li className="mt-auto px-6 pb-4 pt-4 sm:px-7">
          <a href={routeHref(salons[i])} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[0.95rem] ui text-on-accent transition-opacity hover:opacity-90">
            Útvonaltervezés ide: {salons[i].city}
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 11 11 5M6 5h5v5" />
            </svg>
          </a>
        </li>
      </ul>

      <div
        id="szalon-terkep"
        role="tabpanel"
        aria-labelledby={`szalon-${i}`}
        className="relative min-h-[24rem] overflow-hidden rounded-[2rem] bg-soft lg:min-h-[34rem]"
      >
        {salons.map((s, n) =>
          loaded[n] ? (
            <iframe
              key={s.city}
              title={`Térkép: ${s.city}, ${s.address}`}
              src={mapSrc(s)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={`absolute inset-0 h-full w-full border-0 [filter:saturate(0.75)_contrast(1.02)] transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                n === i ? "scale-100 opacity-100" : "pointer-events-none scale-[1.04] opacity-0"
              }`}
              tabIndex={n === i ? 0 : -1}
            />
          ) : null,
        )}
      </div>
    </div>
  );
}
