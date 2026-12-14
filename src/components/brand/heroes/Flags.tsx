/**
 * CleanYacht: "CLEAN" spelled in International Code of Signals flags,
 * hoisted on a line. Colors per ICS: C, L, E, A, N.
 */
const B = "#1F4E9C";
const R = "#D0312D";
const Y = "#F2C230";
const K = "#111418";
const W = "#FFFFFF";

function Flag({ letter }: { letter: "C" | "L" | "E" | "A" | "N" }) {
  switch (letter) {
    case "C":
      return (
        <>
          {[B, W, R, W, B].map((c, i) => (
            <rect key={i} x="0" y={i * 7.2} width="48" height="7.2" fill={c} />
          ))}
        </>
      );
    case "L":
      return (
        <>
          <rect width="24" height="18" fill={Y} />
          <rect x="24" width="24" height="18" fill={K} />
          <rect y="18" width="24" height="18" fill={K} />
          <rect x="24" y="18" width="24" height="18" fill={Y} />
        </>
      );
    case "E":
      return (
        <>
          <rect width="48" height="18" fill={B} />
          <rect y="18" width="48" height="18" fill={R} />
        </>
      );
    case "A":
      return (
        <>
          <path d="M0 0H24V36H0Z" fill={W} />
          <path d="M24 0H48L36 18L48 36H24Z" fill={B} />
        </>
      );
    case "N":
      return (
        <>
          {Array.from({ length: 16 }, (_, i) => (
            <rect key={i} x={(i % 4) * 12} y={Math.floor(i / 4) * 9} width="12" height="9" fill={(i + Math.floor(i / 4)) % 2 ? W : B} />
          ))}
        </>
      );
  }
}

export function Flags() {
  const letters = ["C", "L", "E", "A", "N"] as const;
  return (
    <figure>
      <div className="relative w-fit">
        <span className="absolute inset-x-[-0.75rem] top-0 h-px bg-ink/40" aria-hidden="true" />
        <ul className="flex gap-2.5" aria-hidden="true">
          {letters.map((l, i) => (
            <li
              key={l}
              className="flag origin-top pt-2.5"
              style={{ animationDelay: `${i * -0.6}s` }}
            >
              <span className="mx-auto block h-2.5 w-px bg-ink/40" style={{ marginTop: "-0.625rem" }} />
              <svg viewBox="0 0 48 36" className="h-9 w-12 rounded-[2px] shadow-[0_2px_6px_-2px_rgba(11,34,54,0.4)]">
                <Flag letter={l} />
                <rect width="48" height="36" fill="none" stroke="rgba(11,34,54,0.12)" />
              </svg>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-[0.92rem] text-muted">CLEAN, a nemzetközi jelzőzászlókkal</figcaption>
    </figure>
  );
}
