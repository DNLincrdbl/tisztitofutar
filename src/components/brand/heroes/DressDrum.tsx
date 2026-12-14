import Image from "next/image";

const tags = [
  ["Ing/Blúz", "1.250 Ft"],
  ["Zakó/Blézer", "3.200 Ft"],
  ["Öltöny", "6.000Ft"],
] as const;

/** CleanDress: the drum turns slowly; price tags hang off the door. */
export function DressDrum({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="absolute inset-[-14%] [animation:spin_40s_linear_infinite] motion-reduce:animate-none">
      <Image src={src} alt={alt} fill priority sizes="(min-width:1024px) 46vw, 100vw" className="object-cover" />
    </div>
  );
}

export function PriceTags() {
  return (
    <ul className="pointer-events-auto absolute right-0 top-[6%] flex flex-col gap-3 lg:right-2" aria-label="Néhány ár a ruhatisztítási árlistából">
      {tags.map(([k, v], i) => (
        <li
          key={k}
          className="tag group relative origin-[1.1rem_50%] rounded-[0.9rem] bg-surface py-3 pl-9 pr-5 shadow-[0_14px_30px_-14px_rgba(42,18,34,0.45)]"
          style={{ rotate: `${[-6, 4, -3][i]}deg`, animationDelay: `${i * -1.3}s` }}
        >
          <span className="absolute left-3.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-[#e7cbd9] bg-bg" aria-hidden="true" />
          <span className="block text-[0.85rem] text-muted">{k}</span>
          <span className="display block text-[1.35rem] leading-tight tabular-nums text-accent-text">{v}</span>
        </li>
      ))}
    </ul>
  );
}
