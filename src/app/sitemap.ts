import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/company";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/rendeles", "/rolunk", "/gyik", "/kapcsolat", "/aszf", "/palyazat"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, priority: p === "" ? 1 : 0.5 })),
    ...services.flatMap((s) => [
      { url: `${SITE_URL}/${s.slug}`, priority: 0.9 },
      ...s.subpages.map((p) => ({ url: `${SITE_URL}/${s.slug}/${p.slug}`, priority: 0.7 })),
    ]),
  ];
}
