import { logos, type LogoKey } from "@/content/logos";

/**
 * Round brand mark, redrawn from the client's logos: the brand colour, the
 * flowing ribbon lines from the wordmarks, and the brand's initial in a
 * flared serif like the original lettering.
 */
const glyph: Record<LogoKey, string> = { home: "H", office: "O", yacht: "Y", dress: "D", ozone: "O", vasalok: "OK" };

export function BrandMark({ k, className = "h-10 w-10" }: { k: LogoKey; className?: string }) {
  const l = logos[k];
  const g = glyph[k];
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill={l.color} />
      <g fill="none" strokeLinecap="round">
        <path d="M-2 40 C 14 30, 26 48, 40 38 S 60 30, 68 36" stroke={l.wave} strokeOpacity=".75" strokeWidth="1.6" />
        <path d="M-2 45 C 16 38, 28 54, 44 44 S 62 38, 68 42" stroke="#fff" strokeOpacity=".35" strokeWidth="1.1" />
        <path d="M-2 22 C 12 28, 30 14, 44 22 S 60 26, 68 20" stroke="#fff" strokeOpacity=".22" strokeWidth="1" />
      </g>
      {k === "vasalok" ? (
        <>
          <text x="32" y="43" textAnchor="middle" fill="#fff" style={{ font: "900 24px var(--font-display)" }}>
            OK
          </text>
          <text x="32" y="17" textAnchor="middle" fill="#fff" fillOpacity=".85" letterSpacing="1.6" style={{ font: "700 6.5px var(--font-display)" }}>
            VASAL
          </text>
        </>
      ) : (
        <>
          <text x="32" y="16.5" textAnchor="middle" fill="#fff" fillOpacity=".85" letterSpacing="2.2" style={{ font: "6.2px var(--font-mark), serif" }}>
            CLEAN
          </text>
          <text x={k === "ozone" ? 29.5 : 32} y="45" textAnchor="middle" fill="#fff" style={{ font: "31px var(--font-mark), serif" }}>
            {g}
          </text>
          {k === "ozone" && (
            <text x="42.5" y="48" fill="#fff" style={{ font: "12px var(--font-mark), serif" }}>
              3
            </text>
          )}
        </>
      )}
    </svg>
  );
}

/** The flowing ribbon lines from the logos, as a quiet background pattern. */
export function Ribbons({ color = "currentColor", className = "" }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 1200 300" preserveAspectRatio="none" className={`pointer-events-none ${className}`} fill="none" aria-hidden="true">
      <g stroke={color} strokeLinecap="round" className="ribbons">
        <path pathLength={1} d="M-20 170 C 180 90, 360 250, 600 160 S 980 80, 1220 150" strokeWidth="2" strokeOpacity=".5" />
        <path pathLength={1} d="M-20 200 C 220 130, 380 280, 640 190 S 1000 120, 1220 185" strokeWidth="1.4" strokeOpacity=".35" />
        <path pathLength={1} d="M-20 120 C 160 170, 420 60, 660 130 S 1020 190, 1220 110" strokeWidth="1.2" strokeOpacity=".28" />
        <path pathLength={1} d="M-20 235 C 260 190, 420 300, 700 230 S 1040 170, 1220 220" strokeWidth="1" strokeOpacity=".22" />
      </g>
    </svg>
  );
}
