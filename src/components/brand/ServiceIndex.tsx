import Image from "next/image";
import Link from "next/link";

type Item = { href: string; label: string; desc: string; image: string };

/** Big typographic list of a brand's services, each with its own photo. */
export function ServiceIndex({ items }: { items: Item[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((it) => (
        <li key={it.href} className="border-b border-line">
          <Link
            href={it.href}
            className="group grid items-center gap-4 py-5 sm:grid-cols-[auto_1fr_minmax(0,22rem)_auto] sm:gap-8 sm:py-6"
          >
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl sm:h-20 sm:w-28 sm:rounded-[1.25rem]">
              <Image src={it.image} alt="" fill sizes="112px" className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" />
            </span>
            <span className="display text-[clamp(1.8rem,3.8vw,3.2rem)] leading-none transition-colors duration-300 group-hover:text-accent-text">
              {it.label}
            </span>
            <span className="line-clamp-2 text-[0.975rem] text-muted">{it.desc}</span>
            <span
              className="hidden h-12 w-12 place-items-center rounded-full border border-line transition-[background-color,color,border-color] duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent sm:grid"
              aria-hidden="true"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
