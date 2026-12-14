"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** CleanOffice: the office after hours; a cleaner's lamp sweeps the dark. */
export function Spotlight({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    // the cleaner's lamp drifts slowly over the office, on a lazy figure-eight
    const tick = (t: number) => {
      const s = t / 1000;
      el.style.setProperty("--x", `${(50 + Math.sin(s * 0.35) * 26).toFixed(2)}%`);
      el.style.setProperty("--y", `${(44 + Math.sin(s * 0.7) * 14).toFixed(2)}%`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);


  return (
    <div ref={box} className="absolute inset-0 [--x:50%] [--y:42%]">
      <Image src={src} alt={alt} fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at var(--x) var(--y), rgba(19,17,14,0) 0%, rgba(19,17,14,0.05) 16%, rgba(19,17,14,0.86) 40%, rgba(19,17,14,0.94) 100%)",
        }}
      />
    </div>
  );
}
