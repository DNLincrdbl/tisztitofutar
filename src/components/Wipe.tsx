"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Section-title reveal: the words sit behind a pane of whitish frosted glass,
 * and when the title scrolls into view a squeegee is pulled across it,
 * leaving the text crisp behind the blade (with a short wet sheen).
 */
export function Wipe({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("sq-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className="sq">
      {children}
      <span className="sq-glass" aria-hidden="true">
        <span className="sq-frost" />
        <span className="sq-sheen" />
        <span className="sq-blade" />
      </span>
    </span>
  );
}
