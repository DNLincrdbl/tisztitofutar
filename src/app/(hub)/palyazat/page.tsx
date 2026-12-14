import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/PageShell";
import { Rich } from "@/components/Rich";
import { grant } from "@/content/company";

export const metadata: Metadata = {
  title: "Pályázat – VEKOP-1.2.6-20-2020-00427",
  description:
    "Gépesítés korszerűsítés és önkiszolgáló mosoda létrehozása az IRON MADE Kft-nél – 33 278 705 Ft támogatás.",
  alternates: { canonical: "/palyazat" },
};

export default function GrantPage() {
  return (
    <PageShell crumb="Pályázat" title="Gépesítés korszerűsítés és önkiszolgáló mosoda">
      <div className="grid gap-12 md:grid-cols-[1fr_16rem]">
        <div className="flex flex-col gap-4">
          <p className="font-semibold">
            {grant.lines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </p>
          {grant.body.map((l) => (
            <p key={l} className="prose-tf">
              <Rich text={l} />
            </p>
          ))}
          <dl className="mt-4 border-t border-line">
            {grant.amounts.map(([k, v]) => (
              <div key={k} className="flex flex-col justify-between gap-1 border-b border-line py-4 sm:flex-row">
                <dt className="text-muted">{k}</dt>
                <dd className="font-medium tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-2xl bg-surface p-3">
          <Image src="/img/palyazat.webp" alt="Széchenyi 2020 – Magyarország Kormánya, Európai Unió, Európai Regionális Fejlesztési Alap – Befektetés a jövőbe" width={389} height={271} className="h-auto w-full" />
        </div>
      </div>
    </PageShell>
  );
}
