import { services } from "./services";
import { themes } from "./themes";
import type { ServiceKey } from "./types";

/** The brand family as the header popover and the footer show it. */
export function familyLinks(current?: ServiceKey) {
  return services.map((s) => ({
    href: `/${s.slug}`,
    label: s.brand,
    note: s.name,
    short: s.short.replace(/\.\.\.$/, "").replace(/\n/g, " "),
    image: s.key === "office" ? "/img/hero/office-2.webp" : `/img/hero/${s.key}.webp`,
    color: themes[s.key].accent,
    key: s.key,
    current: s.key === current,
  }));
}
