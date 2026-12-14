import { BrandHome, HeroFrame, brandMetadata, svc } from "@/components/brand/BrandPages";
import { Porthole } from "@/components/Porthole";
import { DressFinder } from "@/components/brand/features/DressFinder";
import { dressGroups } from "@/content/derived";
import { DressDrum, PriceTags } from "@/components/brand/heroes/DressDrum";

const s = svc("dress");
export const metadata = brandMetadata(s);

export default function Page() {
  return (
    <BrandHome
      service={s}
      feature={<DressFinder groups={dressGroups()} />}
      hero={
        <HeroFrame service={s}>
          <div className="relative">
            <Porthole ring="rose" vt="porthole-dress">
              <DressDrum src="/img/dress-kabatok.webp" alt="Tisztított kabátok vállfán" />
            </Porthole>
            <PriceTags />
          </div>
        </HeroFrame>
      }
    />
  );
}
