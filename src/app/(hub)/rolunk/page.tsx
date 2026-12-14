import type { Metadata } from "next";
import Image from "next/image";
import { Blocks } from "@/components/Blocks";
import { PageShell } from "@/components/PageShell";
import { colleagues, references } from "@/content/company";
import { Wipe } from "@/components/Wipe";

export const metadata: Metadata = {
  title: "Rólunk – kollégáink és referenciáink",
  description:
    "Megbízható, gondosan kiválasztott munkatársak. Megbízóink magánszemélyek mellett nemzetközi vállalatok, szállodák, éttermek, gyárak, orvosi rendelők és társasházak.",
  alternates: { canonical: "/rolunk" },
};

export default function AboutPage() {
  return (
    <PageShell
      crumb="Rólunk"
      title="Igazi erősségünk munkatársainkban rejlik"
      intro="Cégünk 2008 óta foglalkozik textiltisztítással, amit - a modern kor igényeinek megfelelően - a kezdetektől fogva rugalmas házhozszállítással egészítettünk ki."
      wide
    >
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="display mb-8 text-[clamp(2.2rem,4vw,3.4rem)]"><Wipe>Kollégáink</Wipe></h2>
          <Blocks blocks={colleagues} />
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] lg:col-span-5">
          <Image src="/img/szalon-bejarat.webp" alt="Munkatársunk a Clean Dress szalon bejáratánál" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
        </div>
      </div>
      <div className="mt-24 max-w-[60rem]">
        <h2 className="display mb-8 text-[clamp(2.2rem,4vw,3.4rem)]"><Wipe>Referenciák</Wipe></h2>
        <Blocks blocks={references} />
      </div>
    </PageShell>
  );
}
