import type { Metadata } from "next";
import { OrderForm } from "@/components/OrderForm";
import { PageShell } from "@/components/PageShell";
import { PhoneLink } from "@/components/Buttons";
import { company } from "@/content/company";
import { services } from "@/content/services";
import { themes } from "@/content/themes";

export const metadata: Metadata = {
  title: "Rendelésfelvétel",
  description:
    "Rendeljen online takarítást, irodatakarítást, hajótakarítást, ruhatisztítást, vasalást vagy ózonos fertőtlenítést. Visszaigazolás 2 órán belül.",
  alternates: { canonical: "/rendeles" },
};

export default function OrderPage() {
  return (
    <PageShell
      crumb="Rendelés"
      title="Rendelésfelvétel"
      intro={
        <>
          <p>Velünk a rendelés is gyerekjáték… Válassza ki a szolgáltatást, és töltse ki az adatokat – vagy hívjon minket.</p>
          <div className="mt-6">
            <PhoneLink phone={company.phone} />
          </div>
        </>
      }
      wide
    >
      <div className="max-w-[64rem]">
        <OrderForm tabs={services.map((s) => ({ key: s.key, color: themes[s.key].accent, soft: themes[s.key].soft, on: themes[s.key].onAccent }))} />
      </div>
    </PageShell>
  );
}
