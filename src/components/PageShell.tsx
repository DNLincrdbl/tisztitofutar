import Link from "next/link";
import { PageTransition } from "./PageTransition";

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Morzsamenü" className="text-[0.92rem] text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="opacity-50">/</span>}
            {it.href ? (
              <Link href={it.href} className="transition-colors hover:text-ink">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Plain content page: breadcrumbs, a big rounded headline, content column. */
export function PageShell({
  title,
  intro,
  crumb,
  children,
  wide = false,
  crumbs,
}: {
  title: string;
  intro?: React.ReactNode;
  crumb: string;
  children: React.ReactNode;
  wide?: boolean;
  crumbs?: { href?: string; label: string }[];
}) {
  return (
    <PageTransition>
      <header className="rise mx-auto max-w-[88rem] px-5 pb-12 pt-32 sm:px-8 lg:pb-16 lg:pt-40">
        <Crumbs items={crumbs ?? [{ href: "/", label: "Kezdőlap" }, { label: crumb }]} />
        <h1 className="display mt-6 max-w-[18ch] text-[clamp(2.8rem,6.4vw,5.8rem)]">{title}</h1>
        {intro && <div className="mt-6 max-w-[56ch] text-[1.15rem] leading-relaxed text-muted">{intro}</div>}
      </header>
      <div className={`mx-auto px-5 pb-24 sm:px-8 lg:pb-32 ${wide ? "max-w-[88rem]" : "max-w-[60rem]"}`}>{children}</div>
    </PageTransition>
  );
}
