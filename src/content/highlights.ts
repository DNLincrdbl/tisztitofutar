import type { ServiceKey } from "./types";

/** Key facts per brand, each taken from the brand's own copy. */
export const highlights: Record<ServiceKey, [value: string, label: string][]> = {
  home: [
    ["22", "pontos ellenőrzőlista alapján takarítunk"],
    ["12 óra", "Ha ennyi időn belül jelzi az eltérést, díjmentesen javítjuk"],
    ["3.300 Ft", "óradíjtól, bejárónőszolgálat + áfa"],
    ["15 millió", "forintos felelősségbiztosítás"],
  ],
  office: [
    ["2 nap", "Ennyi időn belül átadjuk az árajánlatot"],
    ["Havonta", "kikérjük a megbízó véleményét"],
    ["100%", "Garantáljuk a takarítás minőségét"],
    ["15 millió", "forintos felelősségbiztosítás"],
  ],
  yacht: [
    ["48 óra", "Elég ennyivel az érkezés előtt szólni"],
    ["100%", "biológiailag lebomló takarítószerek"],
    ["1.900 Ft", "külső mosás 30 lábas méretig"],
    ["10%", "kedvezmény havi, szezonális csomagra"],
  ],
  dress: [
    ["2008", "óta foglalkozunk textiltisztítással"],
    ["3 munkanap", "vállalási idő ruhatisztításra"],
    ["24 óra", "akár ennyi a vasalás átfutási ideje"],
    ["10.000 Ft", "felett ingyenes a házhozszállítás"],
  ],
  ozone: [
    ["600–3000×", "hatékonyabb fertőtlenítő, mint a klór"],
    ["1–3 óra", "a kezelés időtartama"],
    ["0", "utólagos takarítás szükséges"],
    ["1840", "Schönbein ekkor fedezte fel az ózont"],
  ],
};
