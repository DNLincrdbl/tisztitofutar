import Image from "next/image";

/** CleanYacht: the harbour seen through a brass porthole, gently rippling. */
export function SeaGlass({ src, alt }: { src: string; alt: string }) {
  return (
    <>
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <filter id="ripple" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.012" numOctaves="2" seed="4">
            <animate attributeName="baseFrequency" dur="14s" values="0.004 0.012;0.005 0.016;0.004 0.012" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="4" />
        </filter>
      </svg>
      <div className="absolute inset-[-3%] [filter:url(#ripple)] motion-reduce:[filter:none]">
        <Image src={src} alt={alt} fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
      </div>
    </>
  );
}
