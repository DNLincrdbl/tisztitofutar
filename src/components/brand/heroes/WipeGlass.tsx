"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** CleanHome: a dusty pane that a squeegee wipes clean, pass by pass. */
export function WipeGlass({ src, alt }: { src: string; alt: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;

    const paint = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(226, 214, 232, 0.93)";
      ctx.fillRect(0, 0, r.width, r.height);
      // dust specks + soft smudges, seeded so it looks the same every time
      let seed = 7;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < 1400; i++) {
        ctx.fillStyle = `rgba(${rnd() > 0.5 ? "120,96,132" : "255,255,255"},${0.05 + rnd() * 0.18})`;
        ctx.beginPath();
        ctx.arc(rnd() * r.width, rnd() * r.height, 0.4 + rnd() * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 9; i++) {
        const x = rnd() * r.width;
        const y = rnd() * r.height;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 40 + rnd() * 90);
        g.addColorStop(0, "rgba(170,150,180,0.18)");
        g.addColorStop(1, "rgba(170,150,180,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, r.width, r.height);
      }
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };

    // automatic squeegee: overlapping horizontal passes, top to bottom
    let raf = 0;
    let start = 0;
    const passes = 5;
    const run = (t: number) => {
      if (!start) start = t;
      const r = c.getBoundingClientRect();
      const k = Math.min(1, (t - start) / 2600);
      const band = r.height / passes;
      ctx.lineWidth = band * 1.35;
      ctx.strokeStyle = "rgba(0,0,0,1)";
      for (let i = 0; i < passes; i++) {
        const local = Math.min(1, Math.max(0, k * passes - i));
        if (local <= 0) break;
        const e = 1 - Math.pow(1 - local, 3);
        const y = band * (i + 0.5);
        const ltr = i % 2 === 0;
        const x0 = ltr ? -20 : r.width + 20;
        const x1 = x0 + (ltr ? 1 : -1) * (r.width + 40) * e;
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(x1, y + Math.sin(e * Math.PI) * 6);
        ctx.stroke();
      }
      if (k < 1) raf = requestAnimationFrame(run);
    };

    paint();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = window.setTimeout(() => {
      if (reduce) {
        ctx.fillRect(0, 0, c.width, c.height);
        return;
      }
      raf = requestAnimationFrame(run);
    }, 700);
    return () => {
      clearTimeout(delay);
      cancelAnimationFrame(raf);
    };
  }, []);


  return (
    <>
      <Image src={src} alt={alt} fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
      <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
    </>
  );
}
