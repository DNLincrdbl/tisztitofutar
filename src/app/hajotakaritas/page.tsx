import { BrandHome, HeroFrame, brandMetadata, svc } from "@/components/brand/BrandPages";
import { Porthole } from "@/components/Porthole";
import { YachtPrices } from "@/components/brand/features/YachtPrices";
import { yachtPrices } from "@/content/derived";
import { SeaGlass } from "@/components/brand/heroes/SeaGlass";
import { Flags } from "@/components/brand/heroes/Flags";

const s = svc("yacht");
export const metadata = brandMetadata(s);

export default function Page() {
  return (
    <BrandHome
      service={s}
      feature={<YachtPrices {...yachtPrices()} />}
      hero={
        <HeroFrame service={s} below={<Flags />}>
          <div className="relative">
            <Porthole ring="brass" vt="porthole-yacht" bolts>
              <SeaGlass src="/img/yacht-kikoto.webp" alt="Fehér yacht a kikötőben" />
            </Porthole>
            
          </div>
        </HeroFrame>
      }
    />
  );
}
