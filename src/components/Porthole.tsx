import { ViewTransition } from "react";
import type { Theme } from "@/content/themes";

/**
 * The signature object: a round door/window with a material ring.
 * Washing-machine door on the hub, ship porthole on CleanYacht, etc.
 * `vt` gives it a shared view-transition name so it morphs between pages.
 */
const rings: Record<Theme["ring"], { ring: string; gasket: string; glint: string }> = {
  enamel: {
    ring: "conic-gradient(from 200deg, #fbfcfd, #c8d0d8, #ffffff 22%, #a9b3bd 38%, #eef2f5 52%, #c3ccd4 70%, #ffffff 84%, #fbfcfd)",
    gasket: "#2a3440",
    glint: "rgba(255,255,255,0.55)",
  },
  bronze: {
    ring: "conic-gradient(from 210deg, #f1d7a6, #8a6633, #f7e3bd 24%, #6b4c22 40%, #e0bd83 56%, #7a5a2a 72%, #f5ddb0 86%, #f1d7a6)",
    gasket: "#0d0b09",
    glint: "rgba(255,236,200,0.35)",
  },
  brass: {
    ring: "conic-gradient(from 190deg, #f6dc8e, #9b7526, #fff0bd 20%, #7b5a18 38%, #e9c66a 55%, #8a661f 72%, #fbe6a6 86%, #f6dc8e)",
    gasket: "#1c2630",
    glint: "rgba(255,248,220,0.45)",
  },
  rose: {
    ring: "conic-gradient(from 200deg, #fde9f2, #c9879f, #fff5f9 22%, #a86a84 40%, #f6d3e2 56%, #b9809a 72%, #fff2f7 86%, #fde9f2)",
    gasket: "#3a2230",
    glint: "rgba(255,255,255,0.5)",
  },
  glass: {
    ring: "conic-gradient(from 200deg, rgba(190,245,242,0.85), rgba(40,120,122,0.7), rgba(230,255,253,0.9) 24%, rgba(30,96,98,0.7) 42%, rgba(170,235,231,0.85) 58%, rgba(35,105,107,0.7) 74%, rgba(225,255,252,0.9) 88%, rgba(190,245,242,0.85))",
    gasket: "#06191a",
    glint: "rgba(220,255,252,0.35)",
  },
  magenta: {
    ring: "conic-gradient(from 200deg, #ffe0ee, #c2477c, #fff1f7 22%, #9e2f61 40%, #f7bcd6 56%, #b33a6e 72%, #ffe6f1 86%, #ffe0ee)",
    gasket: "#2a0f1c",
    glint: "rgba(255,255,255,0.5)",
  },
};

export function Porthole({
  ring = "enamel",
  children,
  vt,
  bolts = false,
  className = "",
  glassClassName = "",
}: {
  ring?: Theme["ring"];
  children: React.ReactNode;
  vt?: string;
  bolts?: boolean;
  className?: string;
  glassClassName?: string;
}) {
  const r = rings[ring];
  const body = (
    <div
      className={`relative aspect-square rounded-full p-[6.5%] shadow-[0_30px_60px_-30px_rgba(10,20,30,0.45),inset_0_1px_0_rgba(255,255,255,0.6)] ${className}`}
      style={{ background: r.ring }}
    >
      {bolts && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => {
            const a = ((i * 45 + 22.5) * Math.PI) / 180;
            return (
            <span
              key={i}
              className="absolute h-[3.2%] w-[3.2%] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: `${50 + 46.7 * Math.cos(a)}%`,
                top: `${50 + 46.7 * Math.sin(a)}%`,
                background: "radial-gradient(circle at 35% 30%, #fff6cf, #9b7526 60%, #5c430f)",
                boxShadow: "0 1px 1px rgba(0,0,0,0.35)",
              }}
            />
            );
          })}
        </div>
      )}
      {/* rubber gasket */}
      <div className="relative h-full w-full rounded-full p-[4%]" style={{ background: r.gasket, boxShadow: "inset 0 6px 14px rgba(0,0,0,0.55)" }}>
        {/* glass */}
        <div className={`relative h-full w-full overflow-hidden rounded-full ${glassClassName}`} style={{ isolation: "isolate" }}>
          {children}
          {/* reflections */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            aria-hidden="true"
            style={{
              background: `radial-gradient(120% 70% at 30% 8%, ${r.glint} 0%, transparent 42%), radial-gradient(60% 40% at 78% 92%, rgba(255,255,255,0.18), transparent 70%)`,
              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.18), inset 0 -18px 40px rgba(0,0,0,0.25)",
            }}
          />
        </div>
      </div>
    </div>
  );

  if (!vt) return body;
  return (
    <ViewTransition name={vt} share="morph" default="none">
      {body}
    </ViewTransition>
  );
}
