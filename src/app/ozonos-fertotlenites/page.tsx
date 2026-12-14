import { BrandHome, HeroFrame, brandMetadata, svc } from "@/components/brand/BrandPages";
import { Porthole } from "@/components/Porthole";
import { OzoneScience } from "@/components/brand/features/OzoneScience";
import { OzoneStory } from "@/components/brand/features/OzoneStory";
import { OzoneGlass } from "@/components/brand/heroes/OzoneGlass";

const s = svc("ozone");
export const metadata = brandMetadata(s);

export default function Page() {
  return (
    <BrandHome
      service={s}
      feature={<OzoneScience />}
      story={<OzoneStory service={s} />}
      hero={
        <HeroFrame service={s}>
          <div className="relative">
            <Porthole ring="glass" vt="porthole-ozone">
              <OzoneGlass src="/img/ozon-viz.webp" alt="Buborékok a víz alatt" />
            </Porthole>
            <p className="mt-5 text-center text-[0.92rem] text-muted">O₃, három oxigénatom</p>
          </div>
        </HeroFrame>
      }
    />
  );
}
