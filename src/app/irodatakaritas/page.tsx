import { BrandHome, HeroFrame, brandMetadata, svc } from "@/components/brand/BrandPages";
import { Porthole } from "@/components/Porthole";
import { OfficeNight } from "@/components/brand/features/OfficeNight";
import { officeSteps } from "@/content/derived";
import { Spotlight } from "@/components/brand/heroes/Spotlight";

const s = svc("office");
export const metadata = brandMetadata(s);

export default function Page() {
  return (
    <BrandHome
      service={s}
      feature={<OfficeNight steps={officeSteps()} />}
      hero={
        <HeroFrame service={s}>
          <div className="relative">
            <Porthole ring="bronze" vt="porthole-office">
              <Spotlight src="/img/office-lobby.webp" alt="Irodai előtér felmosása" />
            </Porthole>
            <p className="mt-5 text-center text-[0.92rem] text-muted">Munkaidő után jövünk, reggelre ragyog</p>
          </div>
        </HeroFrame>
      }
    />
  );
}
