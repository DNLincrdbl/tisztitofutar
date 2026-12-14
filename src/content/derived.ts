import type { Block } from "./types";
import { getServiceByKey } from "./services";

/** Structured data pulled from the verbatim page content for the interactive parts. */

function blocksOf(key: string, slug: string): Block[] {
  return getServiceByKey(key)!.subpages.find((p) => p.slug === slug)!.blocks;
}

const n = (s: string) => Number(s.replace(/[^\d]/g, ""));

export function homeCalculator() {
  const prices = blocksOf("home", "arak").filter((b): b is Extract<Block, { t: "prices" }> => b.t === "prices");
  const big = prices[0].rows.slice(1); // 4 sizes
  const weekly = prices[1].rows.slice(1);
  return {
    sizes: ["60 alatt", "61–100", "101–140", "140–200"],
    modes: [
      { key: "maid", label: "Heti takarítás, bejárónő", note: "Az Ön eszközeivel", prices: weekly.map((r) => n(r[1])) },
      { key: "pro", label: "Heti takarítás", note: "Cégünk eszközeivel, szereivel", prices: weekly.map((r) => n(r[2])) },
      { key: "big", label: "Nagytakarítás", note: "Cégünk eszközeivel, professzionális termékekkel", prices: big.map((r) => n(r[1])) },
    ],
  };
}

export function officeSteps() {
  const b = blocksOf("office", "hogyan-dolgozunk").find((x) => x.t === "steps");
  return b && b.t === "steps" ? b.items : [];
}

export function yachtPrices() {
  const b = blocksOf("yacht", "arak").find((x) => x.t === "prices");
  if (!b || b.t !== "prices") return { sizes: [], rows: [] };
  return { sizes: b.head!.slice(1), rows: b.rows };
}

export function dressGroups() {
  const out: { title: string; rows: [string, string][] }[] = [];
  for (const slug of ["ruhatisztitasi-arak", "ruhajavitas"]) {
    for (const b of blocksOf("dress", slug)) if (b.t === "priceGroups") out.push(...b.groups);
  }
  return out;
}
