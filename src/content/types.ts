/**
 * Content blocks. Inline text supports **bold** and line breaks (\n).
 * All body copy is taken verbatim from the original sites.
 */
export type Block =
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "lead"; text: string }
  | { t: "list"; items: string[]; cols?: boolean }
  | { t: "steps"; items: string[] }
  | {
      t: "prices";
      title?: string;
      head?: string[];
      rows: string[][];
      note?: string;
    }
  | { t: "priceGroups"; groups: { title: string; rows: [string, string][] }[] }
  | { t: "callout"; text: string; phone?: string }
  | { t: "offer"; title: string; text: string; until?: string }
  | { t: "image"; src: string; alt: string }
  | { t: "faq"; items: { q: string; a: string }[] };

export type SubPage = {
  slug: string;
  /** Short label used in sub-navigation */
  nav: string;
  /** Visible page title (H1) */
  title: string;
  /** SEO meta description */
  description: string;
  image: string;
  blocks: Block[];
};

export type ServiceKey = "home" | "office" | "yacht" | "dress" | "ozone";

export type Service = {
  key: ServiceKey;
  slug: string;
  brand: string;
  /** Second line of the brand wordmark (CLEAN / HOME) */
  brandWord: string;
  /** Plain-language name, used as the primary label and in SEO titles */
  name: string;
  h1: string;
  description: string;
  /** Short line from the original "Egyszerűen nagyszerűen" section */
  short: string;
  color: string;
  colorSoft: string;
  heroImages: { src: string; alt: string }[];
  phone: string;
  blocks: Block[];
  subpages: SubPage[];
};
