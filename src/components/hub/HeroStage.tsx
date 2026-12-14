"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  useVelocity,
} from "motion/react";

/**
 * Hub hero. A cut-out person stands on a big coloured half-disc; every few
 * seconds the scene switches to the next brand: the person whips out with a
 * real (velocity-driven, horizontal) motion blur, the next one springs in,
 * the disc and the page tint blend to the new colour, chips and the fact card
 * pop in with a stagger, the arcs turn and the hand-drawn arrow redraws.
 */

export type Slide = {
  key: string;
  brand: string;
  href: string;
  short: string;
  image: string;
  alt: string;
  disc: string;
  bg: string;
  ink: string;
  chips: string[];
  fact: [string, string];
};

const DURATION = 5600;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** A person with a horizontal motion blur driven by its own velocity. */
function Person({ s, priority }: { s: Slide; priority: boolean }) {
  const x = useMotionValue(0);
  const v = useVelocity(x);
  const blur = useTransform(v, (val) => Math.min(Math.abs(val) / 55, 26));
  const f = useRef<SVGFEGaussianBlurElement>(null);
  const id = `mb${useId().replace(/[^a-z0-9]/gi, "")}`;
  useMotionValueEvent(blur, "change", (b) => f.current?.setAttribute("stdDeviation", `${b.toFixed(2)} 0`));

  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 mx-auto h-full w-full"
      style={{ x, filter: `url(#${id})` }}
      initial={{ x: 520, opacity: 0, scale: 0.94, rotate: 4 }}
      animate={{ x: 0, opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 95, damping: 17, mass: 1.1, delay: 0.12 } }}
      exit={{ x: -620, opacity: 0, scale: 0.96, rotate: -5, transition: { duration: 0.55, ease: [0.7, 0, 0.84, 0] } }}
    >
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <filter id={id} x="-30%" y="0" width="160%" height="100%" colorInterpolationFilters="sRGB">
          <feGaussianBlur ref={f} stdDeviation="0 0" />
        </filter>
      </svg>
      <Image
        src={s.image}
        alt={s.alt}
        fill
        priority={priority}
        sizes="(min-width:1024px) 40vw, 80vw"
        className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.18)]"
      />
    </motion.div>
  );
}

const pop = {
  hidden: { opacity: 0, y: 14, scale: 0.85, filter: "blur(8px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 260, damping: 20, delay: 0.35 + i * 0.09 },
  }),
  out: (i: number) => ({ opacity: 0, x: 30, filter: "blur(10px)", transition: { duration: 0.25, delay: i * 0.03 } }),
};

export function HeroStage({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const s = slides[i];
  const stage = useRef<HTMLDivElement>(null);

  // the disc is sized from the stage height, so it never climbs into the headline
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => el.style.setProperty("--h", `${Math.round(e.contentRect.height)}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, slides.length]);

  return (
    <motion.section
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 sm:pt-32"
      animate={{ backgroundColor: s.bg }}
      transition={{ duration: 0.9, ease: EASE_OUT }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-labelledby="hub-cim"
    >
      {/* soft light from the top corners */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(60% 50% at 0% 0%, rgba(255,255,255,0.9), transparent 70%), radial-gradient(50% 45% at 100% 10%, rgba(255,255,255,0.6), transparent 70%)",
        }}
      />

      {/* headline */}
      <div className="relative z-10 mx-auto w-full max-w-[88rem] px-5 text-center sm:px-8">
        <h1 id="hub-cim" className="display text-[clamp(2.7rem,6.6vw,6rem)] leading-[0.98] text-[#0E1A26]">
          Szenvedélyünk
          <br />a{" "}
          <span className="relative inline-block">
            <motion.em
              className="italic"
              style={{ fontWeight: 900 }}
              animate={{ color: s.ink }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
            >
              tisztaság
            </motion.em>
            {/* squeegee-like underline that re-wipes on every change */}
            <svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 h-[0.22em] w-full overflow-visible" aria-hidden="true">
              <motion.path
                key={`u-${i}`}
                d="M4 14 C 80 4, 200 4, 296 10"
                fill="none"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0, stroke: s.disc }}
                animate={{ pathLength: 1, stroke: s.disc }}
                transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.25 }}
              />
            </svg>
          </span>
        </h1>

        <div className="relative mx-auto mt-5 h-[3.4em] max-w-[48ch] text-[1.1rem] leading-relaxed text-[#3D4B59] sm:h-[3.2em] sm:text-[1.2rem]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={s.key}
              className="absolute inset-x-0"
              initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE_OUT, delay: 0.2 } }}
              exit={{ opacity: 0, y: -14, filter: "blur(10px)", transition: { duration: 0.3 } }}
            >
              {s.short.replace(/\.\.\.$/, "").replace(/\n/g, " ")}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* CTAs */}
        <div className="mt-4 flex justify-center gap-2 sm:gap-3">
            <Link
              href={`/rendeles#${s.key}`}
              className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-[#0E1A26] py-1.5 pl-1.5 pr-4 text-[0.95rem] ui sm:py-2 sm:pl-2 sm:pr-6 sm:text-base text-white shadow-[0_18px_40px_-16px_rgba(14,26,38,0.6)] transition-transform active:scale-[0.98]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white sm:h-10 sm:w-10 text-[#0E1A26]" aria-hidden="true">
                <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <rect x="3" y="4.5" width="14" height="12.5" rx="2.5" />
                  <path d="M3 8.5h14M7 2.5v4M13 2.5v4" />
                </svg>
              </span>
              Rendelés leadása
            </Link>
            <Link
              href={s.href}
              className="glass inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-3 text-[0.95rem] ui text-[#0E1A26] sm:px-6 sm:py-3.5 sm:text-base shadow-[0_18px_40px_-20px_rgba(14,26,38,0.4)]"
            >
              <span className="relative inline-grid overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={s.key}
                    className="col-start-1 row-start-1"
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1, transition: { duration: 0.55, ease: EASE_OUT, delay: 0.3 } }}
                    exit={{ y: "-110%", opacity: 0, transition: { duration: 0.3 } }}
                  >
                    {s.brand}<span className="hidden sm:inline"> oldala</span>
                  </motion.span>
                </AnimatePresence>
              </span>
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
        </div>

      </div>

      {/* stage */}
      <div ref={stage} className="relative mt-4 min-h-[26rem] flex-1">
        <div
          className="absolute inset-0 mx-auto w-full max-w-[88rem]"
          style={{ ["--d" as string]: "min(118vw, 58rem, calc(var(--h, 520px) * 1.5))" }}
        >
          {/* concentric arcs */}
          <motion.svg
            viewBox="0 0 1000 1000"
            className="absolute left-1/2 aspect-square -translate-x-1/2"
            style={{ width: "calc(var(--d) * 1.28)", bottom: "calc(var(--d) * -0.59)" }}
            fill="none"
            aria-hidden="true"
            animate={{ rotate: reduce ? 0 : i * 38 }}
            transition={{ type: "spring", stiffness: 40, damping: 14 }}
          >
            <circle cx="500" cy="500" r="496" stroke="rgba(14,26,38,0.12)" strokeWidth="2" strokeDasharray="520 140 60 140" />
            <circle cx="500" cy="500" r="440" stroke="rgba(14,26,38,0.10)" strokeWidth="2" strokeDasharray="300 90" />
          </motion.svg>

          {/* the disc */}
          <motion.div
            className="absolute left-1/2 aspect-square -translate-x-1/2 rounded-full"
            style={{ width: "var(--d)", bottom: "calc(var(--d) * -0.45)" }}
            animate={{ backgroundColor: s.disc }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
            aria-hidden="true"
          >
            <div className="absolute inset-[7%] rounded-full border-2 border-white/25" />
          </motion.div>

          {/* person */}
          <div className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-[min(78vw,30rem)]">
            <AnimatePresence initial={false}>
              <Person key={s.key} s={s} priority={i === 0} />
            </AnimatePresence>
            {/* little "shine" strokes by the head */}
            <svg viewBox="0 0 60 50" className="absolute right-[6%] top-[2%] h-12 w-14" aria-hidden="true">
              {["M8 30 6 6", "M22 32 30 10", "M30 40 54 26"].map((d, n) => (
                <motion.path
                  key={`${i}-${n}`}
                  d={d}
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0, stroke: s.ink }}
                  animate={{ pathLength: 1, opacity: 1, stroke: s.ink }}
                  transition={{ duration: 0.35, delay: 0.75 + n * 0.08, ease: EASE_OUT }}
                />
              ))}
            </svg>
          </div>

          {/* fact card + hand-drawn arrow (left) */}
          <div className="absolute left-5 top-[8%] hidden sm:left-8 md:block lg:left-[6%]">
            <svg viewBox="0 0 220 120" className="ml-20 h-24 w-44" fill="none" aria-hidden="true">
              <motion.path
                key={`a-${i}`}
                d="M10 110 C 20 40, 110 -10, 190 60 M190 60 l-6 -26 M190 60 l-26 2"
                stroke={s.disc}
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: EASE_OUT, delay: 0.3 }}
              />
            </svg>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={s.key}
                custom={0}
                variants={pop}
                initial="hidden"
                animate="show"
                exit="out"
                className="glass flex items-center gap-4 rounded-[1.6rem] py-3 pl-3 pr-6 shadow-[0_18px_40px_-20px_rgba(14,26,38,0.35)]"
              >
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full" style={{ background: s.disc }}>
                  <Image src={s.image} alt="" fill sizes="48px" className="object-cover object-top" />
                </span>
                <span>
                  <span className="display block text-[1.6rem] leading-none text-[#0E1A26]">{s.fact[0]}</span>
                  <span className="mt-1 block max-w-[17ch] text-[0.85rem] leading-snug text-[#3D4B59]">{s.fact[1]}</span>
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* chips (right) */}
          <div className="absolute right-5 top-[4%] hidden sm:right-8 md:block lg:right-[6%]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.ul key={s.key} className="flex flex-col items-end gap-3">
                {s.chips.map((c, n) => (
                  <motion.li
                    key={c}
                    custom={n}
                    variants={pop}
                    initial="hidden"
                    animate="show"
                    exit="out"
                    className={`glass flex items-center gap-2.5 rounded-full px-5 py-3 text-[0.98rem] italic text-[#0E1A26] shadow-[0_14px_30px_-18px_rgba(14,26,38,0.35)] ${
                      n === 1 ? "mr-10" : ""
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: n === 2 ? "#0E1A26" : s.disc }} aria-hidden="true" />
                    {c}
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          {/* brand dock: clear lens glass, the active pill fills up like a timer */}
          <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center px-3 sm:bottom-7">
            <LayoutGroup>
              <div
                role="group"
                aria-label="Szolgáltatások"
                className="glass glass-clear glass-live flex max-w-full gap-1 overflow-x-auto rounded-full p-1.5 shadow-[0_24px_50px_-24px_rgba(14,26,38,0.45)] [scrollbar-width:none]"
                style={{ ["--ang" as string]: `${i * 72}deg` }}
              >
                {slides.map((sl, n) => {
                  const on = n === i;
                  return (
                    <button
                      key={sl.key}
                      type="button"
                      onClick={() => setI(n)}
                      aria-pressed={on}
                      className={`relative flex shrink-0 items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-[0.9rem] ui transition-colors sm:text-[0.98rem] ${
                        on ? "text-white" : "text-[#0E1A26]/75 hover:text-[#0E1A26]"
                      }`}
                    >
                      {on && (
                        <motion.span
                          layoutId="brand-pill"
                          className="absolute inset-0 -z-10 overflow-hidden rounded-full"
                          style={{ background: sl.ink }}
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        >
                          <motion.span
                            key={`p-${i}-${paused}`}
                            className="absolute inset-0 origin-left bg-white/20"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: paused || reduce ? 0 : 1 }}
                            transition={{ duration: paused ? 0.2 : DURATION / 1000, ease: "linear" }}
                          />
                        </motion.span>
                      )}
                      <span
                        className={`relative hidden h-8 w-8 shrink-0 overflow-hidden rounded-full transition-[box-shadow] sm:block ${on ? "ring-2 ring-white/70" : ""}`}
                        style={{ background: sl.disc }}
                        aria-hidden="true"
                      >
                        <Image src={sl.image} alt="" fill sizes="32px" className="object-cover object-top" />
                      </span>
                      <span className="pl-2 sm:pl-0">{sl.brand}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
