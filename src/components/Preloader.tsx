"use client";

import { useEffect, useRef, useState } from "react";
import { Porthole } from "./Porthole";

/**
 * First-visit loader: the washing machine fills with water while the page
 * loads, then the door swings open into the site. Shown once per session.
 */
export function Preloader() {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<"fill" | "open" | "done">("fill");
  const ready = useRef(false);

  useEffect(() => {
    // Already shown this session: the inline head script hid it via CSS.
    if (document.documentElement.classList.contains("seen")) return;
    const markReady = () => {
      document.fonts?.ready.then(() => (ready.current = true));
    };
    if (document.readyState === "complete") markReady();
    else window.addEventListener("load", markReady, { once: true });

    const start = performance.now();
    let raf = 0;
    let value = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1700, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const cap = ready.current ? 100 : 92;
      value = Math.max(value, Math.min(cap, Math.round(eased * 100)));
      setPct(value);
      if (value >= 100) {
        setPhase("open");
        try {
          sessionStorage.setItem("tf-seen", "1");
        } catch {}
        window.setTimeout(() => {
          setPhase("done");
          document.documentElement.classList.add("seen");
        }, 1100);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (phase === "done") return null;
  const open = phase === "open";

  return (
    <div
      className="preloader fixed inset-0 z-[200] grid place-items-center bg-[#F2F5F8] text-[#0E1A26] transition-[background-color] duration-700"
      style={{ backgroundColor: open ? "rgba(242,245,248,0)" : undefined, pointerEvents: open ? "none" : undefined }}
      role="status"
      aria-live="polite"
      aria-label={`Betöltés: ${pct}%`}
    >
      <div className="flex flex-col items-center">
        <div
          className="w-[min(62vw,340px)] transition-[transform,opacity] duration-[1000ms] ease-[cubic-bezier(0.7,0,0.2,1)]"
          style={{ transform: open ? "scale(9)" : "scale(1)", opacity: open ? 0 : 1 }}
        >
          <Porthole ring="enamel">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#2b3a4b,#0b131c_75%)]" />
            {/* perforated drum */}
            <div
              className="absolute inset-[-10%] opacity-50"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.35) 1.2px, transparent 1.6px)",
                backgroundSize: "14px 14px",
                animation: "spin 2.4s linear infinite",
              }}
            />
            {/* water */}
            <div
              className="absolute inset-x-[-30%] bottom-0 transition-[height] duration-300 ease-out"
              style={{ height: `${12 + pct * 0.62}%` }}
            >
              <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute -top-[18px] left-0 h-5 w-[200%]" style={{ animation: "slosh 1.8s ease-in-out infinite" }} aria-hidden="true">
                <path d="M0 20 Q 50 0 100 20 T 200 20 T 300 20 T 400 20 V40 H0Z" fill="#7cc6ee" fillOpacity="0.85" />
              </svg>
              <div className="h-full w-full bg-gradient-to-b from-[#7cc6ee]/85 to-[#3e8fc4]/90" />
            </div>
            {/* bubbles */}
            {[18, 34, 52, 66, 80].map((l, i) => (
              <span
                key={l}
                className="absolute bottom-[8%] h-2 w-2 rounded-full border border-white/70"
                style={{ left: `${l}%`, animation: `bubble ${1.6 + i * 0.35}s ease-in ${i * 0.3}s infinite` }}
              />
            ))}
          </Porthole>
        </div>
        <div className="mt-10 flex flex-col items-center transition-opacity duration-300" style={{ opacity: open ? 0 : 1 }}>
          <p className="font-[family-name:var(--font-display)] text-[3.25rem] font-semibold leading-none tabular-nums tracking-[-0.03em]">
            {pct}
            <span className="text-[#5A6776]">%</span>
          </p>
          <p className="mt-3 text-sm text-[#5A6776]">Indul a mosás…</p>
        </div>
      </div>
      <style>{`@keyframes bubble { 0% { transform: translateY(0) scale(.6); opacity: 0 } 20% { opacity: 1 } 100% { transform: translateY(-160px) scale(1.2); opacity: 0 } }`}</style>
    </div>
  );
}
