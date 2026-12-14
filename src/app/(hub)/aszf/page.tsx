import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Rich } from "@/components/Rich";
import { company, terms } from "@/content/company";

export const metadata: Metadata = {
  title: "Általános szerződési feltételek",
  description: "Az IRON MADE Kft. általános szerződési feltételei.",
  alternates: { canonical: "/aszf" },
};

export default function TermsPage() {
  return (
    <PageShell
      crumb="ÁSZF"
      title="Általános szerződési feltételek"
      intro={
        <>
          Szolgáltató: Iron Made Kft.
          <br />
          Telefonos ügyfélszolgálat: {company.phone}
          <br />
          Honlap: www.vasalok.com
          <br />
          Nyitvatartási idő: H- P 07.00 – 21.00
        </>
      }
    >
      <div className="flex flex-col gap-10">
        {terms.map((t) => (
          <section key={t.title}>
            <h2 className="mb-3 text-xl font-semibold">{t.title}</h2>
            {t.text.split("\n\n").map((para, i) => (
              <p key={i} className="prose-tf mb-4">
                <Rich text={para} />
              </p>
            ))}
          </section>
        ))}
      </div>
    </PageShell>
  );
}
