import type { Metadata } from "next";
import { telHref } from "@/components/Buttons";
import { PageShell } from "@/components/PageShell";
import { company } from "@/content/company";
import { Wipe } from "@/components/Wipe";
import { SalonPicker } from "@/components/SalonPicker";

export const metadata: Metadata = {
  title: "Kapcsolat és szalonjaink",
  description:
    "Tisztítószalonjaink Gödöllőn, Veresegyházon és Budapesten. Telefon: 06 (20) 4040-004. IRON MADE Kft., 2161 Csomád, Kossuth u. 125.",
  alternates: { canonical: "/kapcsolat" },
};

export default function ContactPage() {
  return (
    <PageShell crumb="Kapcsolat" title="Kapcsolat" wide>
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <dl className="flex flex-col gap-6 text-[1.05rem]">
            <div>
              <dt className="text-sm text-muted">Telefon</dt>
              <dd className="mt-1">
                <a href={telHref(company.phone)} className="display text-[2.4rem] leading-none tabular-nums">
                  {company.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${company.email}`} className="link-u">{company.email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Honlap</dt>
              <dd className="mt-1">www.vasalok.hu</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Facebook</dt>
              <dd className="mt-1">
                {company.facebook.map((f) => (
                  <span key={f} className="block">{f}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Cím</dt>
              <dd className="mt-1">
                2100-Gödöllő, Bajcsy-Zsilinszky utca 5.
                <br />
                2161-Csomád, Kossuth u 125.
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)]"><Wipe>Szalonjaink</Wipe></h2>
          <div className="mt-8">
            <SalonPicker />
          </div>
        </div>
      </div>

      <section className="mt-24 grid gap-10 border-t border-line pt-12 lg:grid-cols-12" aria-labelledby="impresszum">
        <h2 id="impresszum" className="display text-[clamp(2rem,3.5vw,3rem)] lg:col-span-5"><Wipe>
          Impresszum
        </Wipe></h2>
        <div className="prose-tf lg:col-span-7">
          <p>
            <strong>IRON MADE Kft.</strong>
            <br />
            2161-Csomád, Kossuth u 125.
            <br />
            Telefon: 06 (20) 4040-004
            <br />
            E-mail: a.kiss@vasalok.com | Internet: www.vasalok.hu
            <br />
            Adószám: 14474046-2-13 | Cégjegyzékszám: 13 09 123189
          </p>
          <p className="mt-4">
            Tartalomkezelő: IRON MADE Kft.
            <br />
            Tárhely szolgáltató és elérési adatai: ICON MÉDIA Kft. | H-6000 Kecskemét, Csóka u. 26.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
