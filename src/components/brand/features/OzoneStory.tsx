import type { Block, Service } from "@/content/types";
import { Rich } from "../../Rich";
import { Wipe } from "../../Wipe";

/**
 * CleanOzone has no subpages, so its whole story lives on one page. Instead of
 * the generic section flow, each part gets its own composition. All copy is
 * the client's own, pulled from the content blocks in order.
 *
 * (The treatment time and the safety rules are shown by <OzoneScience/>.)
 */

const text = (b: Block | undefined) => (b && "text" in b ? b.text : "");

/** Three spheres: O₃. */
function Molecule({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="oz-a" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="var(--accent)" />
          <stop offset="1" stopColor="color-mix(in srgb, var(--accent) 45%, #000)" />
        </radialGradient>
      </defs>
      <g stroke="var(--accent)" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round">
        <path d="M72 132 L120 76 L170 132" fill="none" />
      </g>
      <circle className="oz-float" cx="120" cy="72" r="44" fill="url(#oz-a)" />
      <circle className="oz-float [animation-delay:-1.2s]" cx="64" cy="138" r="38" fill="url(#oz-a)" />
      <circle className="oz-float [animation-delay:-2.4s]" cx="178" cy="138" r="38" fill="url(#oz-a)" />
    </svg>
  );
}

const icons = [
  // smell: wavy lines
  "M7 20c-2-3 2-5 0-8s2-5 0-8M12 20c-2-3 2-5 0-8s2-5 0-8M17 20c-2-3 2-5 0-8s2-5 0-8",
  // mould: spores
  "M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M5 6m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M19 7m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M6 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M18 18m-1.5 0a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0",
  // virus
  "M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8",
];

export function OzoneStory({ service: s }: { service: Service }) {
  const b = s.blocks;
  const lead = text(b.find((x) => x.t === "lead"));
  const i1 = b.findIndex((x) => x.t === "h2" && x.text === "Mi is az ózon?");
  const i2 = b.findIndex((x) => x.t === "h2" && x.text === "Ózon kezelés");
  const i3 = b.findIndex((x) => x.t === "h2" && x.text === "Az ózonról");
  const what = b.slice(i1 + 1, i2).filter((x) => x.t === "p");
  const treatIntro = text(b[i2 + 1]);
  const treat = b.slice(i2 + 1, i3).find((x): x is Extract<Block, { t: "list" }> => x.t === "list")?.items ?? [];
  const about = b
    .slice(i3 + 1)
    .filter((x) => x.t === "p")
    .slice(0, 2)
    .flatMap((x) => text(x).split("\n"))
    .filter(Boolean);

  return (
    <div className="mx-auto flex max-w-[88rem] flex-col gap-28 px-5 pt-24 sm:px-8 lg:gap-40 lg:pt-36">
      {/* intro: the why, big */}
      <section className="grid items-center gap-10 lg:grid-cols-12" aria-label={s.name}>
        <p className="text-[clamp(1.5rem,2.5vw,2.2rem)] font-medium leading-[1.3] tracking-[-0.01em] lg:col-span-8" style={{ fontFamily: "var(--font-display)", fontWeight: 650 }}>{lead}</p>
        <Molecule className="mx-auto w-full max-w-[18rem] lg:col-span-4" />
      </section>

      {/* what is ozone */}
      <section className="grid gap-10 lg:grid-cols-12 lg:gap-16" aria-labelledby="mi-az-ozon">
        <div className="relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] bg-accent p-8 text-on-accent sm:p-10 lg:col-span-5">
          <p className="display text-[clamp(6rem,12vw,10rem)] leading-[0.8]">
            O<sub className="text-[0.45em]">3</sub>
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-current/25 pt-6">
            <div>
              <dt className="text-[0.9rem] opacity-75">Felfedezte</dt>
              <dd className="display mt-1 text-[1.3rem] leading-tight">Christian Friedrich Schönbein</dd>
            </div>
            <div>
              <dt className="text-[0.9rem] opacity-75">Év</dt>
              <dd className="display mt-1 text-[1.3rem] tabular-nums">1840</dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-col justify-center gap-6 lg:col-span-7">
          <h2 id="mi-az-ozon" className="display text-[clamp(2.4rem,4.6vw,4rem)] leading-none">
            <Wipe>Mi is az ózon?</Wipe>
          </h2>
          {what.map((p, i) => (
            <p key={i} className={i === 0 ? "text-[1.2rem] leading-relaxed text-ink" : "prose-tf"}>
              <Rich text={text(p)} />
            </p>
          ))}
        </div>
      </section>

      {/* what it removes */}
      <section aria-labelledby="ozon-kezeles">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="ozon-kezeles" className="display text-[clamp(2.4rem,4.6vw,4rem)] leading-none">
            <Wipe>Ózon kezelés</Wipe>
          </h2>
          <p className="text-[1.1rem] text-muted">{treatIntro}</p>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {treat.map((it, n) => {
            const [head, ...rest] = it.split(" - ");
            return (
              <li key={it} className="flex flex-col rounded-[2.25rem] border border-line bg-surface p-8">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-soft text-accent-text" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icons[n % icons.length]} />
                  </svg>
                </span>
                <h3 className="display mt-8 text-[1.7rem] leading-tight">{head.trim()}</h3>
                {rest.length > 0 && <p className="mt-2 text-muted">{rest.join(" - ").trim()}</p>}
              </li>
            );
          })}
        </ul>
      </section>

      {/* about the treatment: four statements in a grid */}
      <section className="grid gap-10 lg:grid-cols-12" aria-labelledby="az-ozonrol">
        <h2 id="az-ozonrol" className="display text-[clamp(2.4rem,4.6vw,4rem)] leading-none lg:col-span-4">
          <Wipe>Az ózonról</Wipe>
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-[2.25rem] border border-line bg-line sm:grid-cols-2 lg:col-span-8">
          {about.map((t, n) => (
            <li key={n} className="flex flex-col gap-4 bg-surface p-7 sm:p-8">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <p className="text-[1.02rem] leading-relaxed text-ink/85">{t.trim()}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
