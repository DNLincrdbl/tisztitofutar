import type { ServiceKey } from "./types";

export type Field =
  | { name: string; label: string; type: "text" | "email" | "tel" | "date" | "number"; required?: boolean; hint?: string }
  | { name: string; label: string; type: "select"; options: string[]; required?: boolean }
  | { name: string; label: string; type: "textarea"; placeholder?: string };

const base: Field[] = [
  { name: "nev", label: "Név", type: "text", required: true },
  { name: "telefonszam", label: "Telefonszám", type: "tel", required: true },
  { name: "email", label: "Email cím", type: "email", required: true },
];

/** Fields taken from the original order forms of each site. */
export const orderForms: Record<ServiceKey, { label: string; submit: string; fields: Field[] }> = {
  home: {
    label: "Lakástakarítás",
    submit: "Elküldöm",
    fields: [
      ...base,
      { name: "lakasnagysaga", label: "Lakás nagysága (m2)", type: "number" },
      { name: "szobakszama", label: "Szobák száma", type: "number" },
      { name: "furdoszobakszama", label: "Fürdőszobák száma", type: "number" },
      { name: "emelet", label: "Emelet", type: "select", options: ["Van", "Nincs"] },
      {
        name: "butorozottsag",
        label: "Bútorozottság",
        type: "number",
        hint: "5-10-ig terjedő skálán, ahol 10 a zsúfolt bútorozottságot jelenti",
      },
      { name: "megjegyzes", label: "Speciális igények", type: "textarea", placeholder: "pl.: Sütő belső tisztítása" },
    ],
  },
  office: {
    label: "Irodatakarítás",
    submit: "Elküldöm",
    fields: [
      ...base,
      { name: "teruletnagysaga", label: "Terület nagysága (m2)", type: "number" },
      { name: "dolgozokszama", label: "Dolgozók száma", type: "number" },
      { name: "vizeshelyisegszama", label: "Vizes helyiségek száma", type: "number" },
      { name: "munkajellege", label: "Munka jellege", type: "select", options: ["Napi rendszeres", "Heti rendszeres", "Nagytakarítás"] },
      { name: "megjegyzes", label: "Speciális igények", type: "textarea" },
    ],
  },
  yacht: {
    label: "Hajótakarítás",
    submit: "Elküldöm",
    fields: [
      ...base,
      { name: "kikotoneve", label: "Kikötő neve", type: "text", required: true },
      { name: "hajotipusa", label: "Hajó típusa", type: "text", required: true },
      { name: "hajonagysaga", label: "Hajó nagysága", type: "text", required: true },
      { name: "takaritasiido", label: "Takarítási idő", type: "date", required: true },
      { name: "megjegyzes", label: "Feladatok leírása", type: "textarea" },
    ],
  },
  dress: {
    label: "Ruhatisztítás, vasalás",
    submit: "Jelentkezek",
    fields: [
      ...base,
      { name: "felvetelnapja", label: "Felvétel időpontja", type: "date" },
      {
        name: "felvetelideje",
        label: "Felvétel ideje",
        type: "select",
        options: ["8.00-10.00 óra között", "10.00-12.00 óra között", "12.00-14.00 óra között", "14.00-16.00 óra között", "Egész nap"],
      },
      { name: "felvetelhelye", label: "Felvétel helye (település, utca, házszám)", type: "text" },
      { name: "elkeszules", label: "Elkészülési határidő", type: "select", options: ["1 napos átfutással (EXPRESSZ)", "2 napos átfutással"] },
      { name: "megjegyzes", label: "Mit szeretne (vasalás, tisztítás stb.)", type: "textarea" },
    ],
  },
  ozone: {
    label: "Ózonos fertőtlenítés",
    submit: "Elküldöm",
    fields: [
      ...base,
      { name: "helyszin", label: "Helyszín", type: "text", required: true },
      { name: "takaritasiido", label: "Időpont", type: "date", required: true },
      { name: "megjegyzes", label: "Feladatok leírása", type: "textarea" },
    ],
  },
};
