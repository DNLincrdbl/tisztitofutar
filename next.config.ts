import type { NextConfig } from "next";

const SITE = "https://www.tisztitofutar.hu";

/**
 * Old subdomain sites -> new paths on the main domain (301).
 * Works once the old subdomains' DNS points at this deployment.
 */
const shared: Record<string, string> = {
  "/oldal/20/kapcsolat": "/kapcsolat",
  "/oldal/35/aszf": "/aszf",
  "/oldal/135/palyazat": "/palyazat",
  "/oldal/72/araink": "/ruhatisztitas/vasalasi-szolgalat-ara",
  "/oldal/103/kollegaink": "/rolunk",
  "/faq": "/gyik",
  "/faq/4/vasalok": "/gyik",
  "/rendelesfelvetel": "/rendeles",
  "/blog": "/ozonos-fertotlenites",
};

const perHost: Record<string, { root: string; pages: Record<string, string> }> = {
  cleanhome: {
    root: "/lakastakaritas",
    pages: {
      "/oldal/95/hogyan-dolgozunk": "/lakastakaritas/hogyan-dolgozunk",
      "/oldal/102/mivel-takaritunk": "/lakastakaritas/mivel-takaritunk",
      "/oldal/104/referenciak": "/rolunk",
      "/oldal/119/bejaronoszolgalat": "/lakastakaritas/bejaronoszolgalat",
      "/oldal/121/nagytakaritas": "/lakastakaritas/nagytakaritas",
      "/oldal/120/piperetakaritas": "/lakastakaritas/piperetakaritas",
      "/oldal/118/takaritas": "/lakastakaritas/takaritas",
      "/oldal/96/araink": "/lakastakaritas/arak",
    },
  },
  cleanoffice: {
    root: "/irodatakaritas",
    pages: {
      "/oldal/100/hogyan-dolgozunk": "/irodatakaritas/hogyan-dolgozunk",
      "/oldal/105/mivel-takaritunk": "/irodatakaritas/mivel-takaritunk",
      "/oldal/106/referenciak": "/rolunk",
      "/oldal/97/araink": "/irodatakaritas/arak",
    },
  },
  cleanyacht: {
    root: "/hajotakaritas",
    pages: {
      "/oldal/101/hogyan-dolgozunk": "/hajotakaritas/hogyan-dolgozunk",
      "/oldal/107/mivel-takaritunk": "/hajotakaritas/mivel-takaritunk",
      "/oldal/108/referenciak": "/rolunk",
      "/oldal/99/araink": "/hajotakaritas/arak",
    },
  },
  cleandress: {
    root: "/ruhatisztitas",
    pages: {
      "/oldal/75/ruhatisztitas": "/ruhatisztitas/mit-tisztitunk",
      "/oldal/113/ruhajavitas": "/ruhatisztitas/ruhajavitas",
      "/oldal/77/vasalas": "/ruhatisztitas/vasalas",
      "/oldal/110/hazhozszallitas": "/ruhatisztitas/hazhozszallitas",
      "/oldal/112/ruhatisztitasi-arak": "/ruhatisztitas/ruhatisztitasi-arak",
      "/oldal/114/vasalasi-szolgalat-ara": "/ruhatisztitas/vasalasi-szolgalat-ara",
      "/oldal/117/akcios-ajanlataink": "/ruhatisztitas/akcios-ajanlataink",
      "/oldal/116/utazasi-orulet": "/ruhatisztitas/utazasi-orulet",
      "/galeria": "/ruhatisztitas",
    },
  },
  cleanozone: {
    root: "/ozonos-fertotlenites",
    pages: { "/oldal/127/araink": "/ozonos-fertotlenites" },
  },
};

function legacyRedirects() {
  const out: { source: string; destination: string; permanent: boolean; has: { type: "host"; value: string }[] }[] = [];
  for (const [sub, cfg] of Object.entries(perHost)) {
    const has = [{ type: "host" as const, value: `(?:www\\.)?${sub}\\.tisztitofutar\\.hu` }];
    const pages = { ...shared, ...cfg.pages };
    for (const [from, to] of Object.entries(pages)) {
      out.push({ source: from, destination: `${SITE}${to}`, permanent: true, has });
    }
    out.push({ source: "/:path*", destination: `${SITE}${cfg.root}`, permanent: true, has });
  }
  // apex -> www
  out.push({
    source: "/:path*",
    destination: `${SITE}/:path*`,
    permanent: true,
    has: [{ type: "host", value: "tisztitofutar.hu" }],
  });
  return out;
}

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    const aliases = [
      ["cleanhome", "lakastakaritas"],
      ["cleanoffice", "irodatakaritas"],
      ["cleanyacht", "hajotakaritas"],
      ["cleandress", "ruhatisztitas"],
      ["cleanozone", "ozonos-fertotlenites"],
    ].map(([from, to]) => ({ source: `/${from}`, destination: `/${to}`, permanent: true }));
    return [...aliases, ...legacyRedirects()];
  },
};

export default nextConfig;
