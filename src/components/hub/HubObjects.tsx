import Image from "next/image";
import { logos } from "@/content/logos";
import Link from "next/link";
import { Porthole } from "../Porthole";
import { themes, themeVars, type Theme } from "@/content/themes";
import type { ServiceKey } from "@/content/types";

/**
 * The hub picker: every brand is drawn as the object that belongs to it
 * (a house, a desk lamp, a boat, a washing machine, a bubble, an iron).
 * Each object carries one round window with a photo; on click that window
 * morphs into the brand page's hero porthole.
 */

type Kind = ServiceKey | "vasalok";

const vasalokTheme: Theme = {
  ...themes.dress,
  bg: "#FCEEF4",
  ink: "#2B0F1C",
  muted: "#7D5566",
  accent: "#D6266E",
  accentText: "#B81E5C",
  soft: "#F7DCE8",
  ring: "magenta",
};

/** Window position inside the 200×200 stage: centre x/y and radius. */
const windows: Record<Kind, [cx: number, cy: number, r: number]> = {
  home: [84, 132, 32],
  office: [104, 130, 40],
  yacht: [100, 144, 28],
  dress: [100, 118, 46],
  ozone: [100, 96, 56],
  vasalok: [128, 126, 28],
};

function Drawing({ kind }: { kind: Kind }) {
  switch (kind) {
    case "home":
      return (
        <>
          <ellipse cx="100" cy="188" rx="80" ry="5" fill="var(--ink)" opacity="0.07" />
          {/* smoke */}
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={144 + i * 3}
              cy="34"
              r={5 + i * 2}
              fill="var(--muted)"
              opacity="0"
              className="puff"
              style={{ animationDelay: `${i * 0.45}s` }}
            />
          ))}
          <rect x="136" y="40" width="16" height="36" rx="3" fill="var(--accent)" />
          <rect x="30" y="84" width="140" height="102" rx="10" fill="var(--surface)" stroke="var(--line)" />
          <path d="M20 92 100 28l80 64" fill="var(--accent)" stroke="var(--accent)" strokeWidth="10" strokeLinejoin="round" />
          <path d="M124 186v-40a14 14 0 0 1 28 0v40Z" fill="var(--accent)" />
          <circle cx="146" cy="166" r="2" fill="var(--surface)" />
        </>
      );
    case "office":
      return (
        <>
          <path d="M72 62h64l34 120H38Z" fill="url(#cone)" className="cone" />
          <rect x="10" y="182" width="180" height="7" rx="3.5" fill="var(--soft)" />
          <rect x="22" y="175" width="44" height="8" rx="4" fill="var(--accent)" />
          <path d="M44 175 36 98l64-62" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="36" cy="98" r="5" fill="var(--accent)" />
          <path d="M86 28h40l14 34H72Z" fill="var(--accent)" stroke="var(--accent)" strokeWidth="4" strokeLinejoin="round" />
          <defs>
            <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFE9C2" stopOpacity="0.55" />
              <stop offset="1" stopColor="#FFE9C2" stopOpacity="0.04" />
            </linearGradient>
          </defs>
        </>
      );
    case "yacht":
      return (
        <>
          <g className="bob">
            <line x1="100" y1="16" x2="100" y2="82" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M100 18 186 108" stroke="var(--ink)" strokeWidth="1" opacity="0.5" />
            {[
              ["#1F4E9C", "#D0312D"],
              ["#F2C230", "#111418"],
              ["#1F4E9C", "#D0312D"],
              ["#FFFFFF", "#1F4E9C"],
              ["#1F4E9C", "#FFFFFF"],
            ].map(([a, b], i) => {
              const x = 112 + i * 14;
              const y = 30 + i * 14.6;
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(46)`}>
                  <rect x="-5" y="0" width="10" height="5" fill={a} />
                  <rect x="-5" y="5" width="10" height="5" fill={b} />
                </g>
              );
            })}
            <path d="M44 112 58 82h78l18 30Z" fill="var(--surface)" stroke="var(--line)" />
            <rect x="66" y="90" width="62" height="8" rx="4" fill="var(--ink)" opacity="0.85" />
            <path d="M8 112h184l-18 66q-74 14-148 0Z" fill="var(--ink)" />
            <path d="M14 120h172" stroke="var(--surface)" strokeWidth="2" opacity="0.5" />
          </g>
          <path d="M0 176q12-7 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0V200H0Z" fill="var(--accent)" opacity="0.9" />
          <path d="M0 186q12-6 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0V200H0Z" fill="var(--accent)" />
        </>
      );
    case "dress":
      return (
        <>
          <ellipse cx="100" cy="190" rx="70" ry="4" fill="var(--ink)" opacity="0.08" />
          <rect x="36" y="14" width="128" height="174" rx="18" fill="var(--surface)" stroke="var(--line)" />
          <path d="M36 50h128" stroke="var(--line)" strokeWidth="1.5" />
          <rect x="50" y="25" width="44" height="14" rx="4" fill="#0d1620" />
          <text x="56" y="35" fontSize="8" fontFamily="ui-monospace, monospace" fill="#8ff0c2">
            30°C
          </text>
          <circle cx="142" cy="32" r="9" fill="var(--soft)" stroke="var(--line)" />
          <path d="M142 25v6" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" className="knob" />
          <rect x="56" y="176" width="88" height="4" rx="2" fill="var(--soft)" />
        </>
      );
    case "ozone":
      return (
        <>
          {[
            [36, 168, 9],
            [160, 150, 6],
            [58, 40, 5],
            [168, 60, 11],
            [24, 96, 4],
            [140, 182, 4],
            [118, 186, 7],
          ].map(([x, y, r], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill="var(--accent)"
              fillOpacity="0.12"
              stroke="var(--accent)"
              strokeOpacity="0.6"
              className="bubble"
              style={{ animationDelay: `${i * -0.7}s` }}
            />
          ))}
        </>
      );
    case "vasalok":
      return (
        <>
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={26 + i * 8}
              cy="146"
              r={5 + i * 2}
              fill="var(--muted)"
              opacity="0"
              className="puff"
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ))}
          <ellipse cx="100" cy="182" rx="84" ry="5" fill="var(--ink)" opacity="0.08" />
          <path d="M96 92q-4-46 32-46h34q14 2 10 20l-4 26" fill="none" stroke="var(--accent)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 162q26-64 76-70h86l2 70Z" fill="var(--surface)" stroke="var(--line)" />
          <path d="M14 162q26-64 76-70h12q-46 10-60 70Z" fill="var(--accent)" opacity="0.15" />
          <rect x="12" y="160" width="168" height="12" rx="6" fill="url(#sole)" />
          <defs>
            <linearGradient id="sole" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#d9dee3" />
              <stop offset="0.5" stopColor="#ffffff" />
              <stop offset="1" stopColor="#b9c1c9" />
            </linearGradient>
          </defs>
        </>
      );
  }
}

export function HubObject({
  kind,
  href,
  external,
  brand,
  name,
  image,
  vt,
  priority,
}: {
  kind: Kind;
  href: string;
  external?: boolean;
  brand: string;
  name: string;
  image: string;
  vt?: string;
  priority?: boolean;
}) {
  const t = kind === "vasalok" ? vasalokTheme : themes[kind];
  const [cx, cy, r] = windows[kind];
  const inner = (
    <>
      <div
        style={themeVars(t)}
        className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[1.75rem] border border-line bg-bg shadow-[0_24px_50px_-30px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3 group-focus-visible:-translate-y-3"
      >
        <div className="absolute inset-x-0 bottom-0 aspect-square">
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <Drawing kind={kind} />
          </svg>
          <div
            className={`absolute ${kind === "yacht" ? "bob" : ""}`}
            style={{ left: `${(cx - r) / 2}%`, top: `${(cy - r) / 2}%`, width: `${r}%` }}
          >
            <Porthole ring={t.ring} vt={vt} bolts={kind === "yacht"}>
              <div className="absolute inset-[-12%] [animation:spin_6s_linear_infinite] [animation-play-state:paused] group-hover:[animation-play-state:running] group-focus-visible:[animation-play-state:running]">
                <Image src={image} alt="" fill sizes="(min-width:1024px) 16vw, 50vw" className="object-cover" priority={priority} />
              </div>
            </Porthole>
          </div>
        </div>
      </div>
      <div className="mt-4 text-center">
        <p className="flex items-center justify-center gap-1">
          <Image src={logos[kind].src} alt={brand} width={logos[kind].w} height={logos[kind].h} className="h-14 w-auto lg:h-16" />
          {external && <span className="text-muted">↗</span>}
        </p>
        <p className="mt-0.5 text-[0.9rem] text-muted">{name}</p>
      </div>
    </>
  );

  const cls = "group block rounded-t-[999px] rounded-b-[1.75rem] outline-offset-8 transition-opacity duration-300";
  return external ? (
    <a href={href} className={cls} data-k={kind}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} data-k={kind}>
      {inner}
    </Link>
  );
}
