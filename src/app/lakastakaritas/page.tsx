import { BrandHome, HeroFrame, brandMetadata, svc } from "@/components/brand/BrandPages";
import { Porthole } from "@/components/Porthole";
import { HomeCalculator } from "@/components/brand/features/HomeCalculator";
import { homeCalculator } from "@/content/derived";
import { WipeGlass } from "@/components/brand/heroes/WipeGlass";

const s = svc("home");
export const metadata = brandMetadata(s);

export default function Page() {
  return (
    <BrandHome
      service={s}
      feature={<HomeCalculator {...homeCalculator()} />}
      hero={
        <HeroFrame service={s}>
          <div className="relative">
            <Porthole ring="enamel" vt="porthole-home">
              <WipeGlass src="/img/home-felmosas.webp" alt="Felmosás egy nappaliban, előtérben tisztítószeres vödör" />
            </Porthole>
          </div>
        </HeroFrame>
      }
    />
  );
}
