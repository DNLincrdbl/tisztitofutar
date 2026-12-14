import Image from "next/image";
import type { Block } from "@/content/types";
import { Rich } from "./Rich";
import { telHref } from "./Buttons";
import { Wipe } from "@/components/Wipe";
import { Ribbons } from "./BrandMark";

/* ------------------------------------------------------------------ */
/*  Sections: split a block list at every h2 and lay each part out     */
/*  editorially – sticky heading on the left, content on the right.    */
/* ------------------------------------------------------------------ */

type Group = { title?: string; blocks: Block[] };

function group(blocks: Block[]): Group[] {
  const out: Group[] = [];
  for (const b of blocks) {
    if (b.t === "h2") out.push({ title: b.text, blocks: [] });
    else {
      if (!out.length) out.push({ blocks: [] });
      out[out.length - 1].blocks.push(b);
    }
  }
  return out.filter((g) => g.title || g.blocks.length);
}

type Run =
  | { kind: "prose"; blocks: Block[] }
  | { kind: "prices"; blocks: Block[] }
  | { kind: "labeled"; title: string; blocks: Block[] }
  | { kind: "single"; block: Block };

const isProse = (b: Block) => b.t === "p" || b.t === "lead" || b.t === "h3";
const textLen = (bs: Block[]) => bs.reduce((n, b) => n + ("text" in b ? b.text.length : 0), 0);

/** Consecutive prose blocks read as one run; consecutive price tables sit side by side. */
function runs(blocks: Block[]): Run[] {
  const out: Run[] = [];
  blocks.forEach((b, i) => {
    const last = out[out.length - 1];
    const next = blocks[i + 1];
    // an h3 that introduces a list / table belongs to that block, not to the text before it
    if (b.t === "h3" && next && !isProse(next)) {
      out.push({ kind: "labeled", title: b.text, blocks: [] });
      return;
    }
    if (last?.kind === "labeled" && last.blocks.length === 0) {
      last.blocks.push(b);
      return;
    }
    if (isProse(b)) {
      if (last?.kind === "prose") last.blocks.push(b);
      else out.push({ kind: "prose", blocks: [b] });
    } else if (b.t === "prices") {
      if (last?.kind === "prices") last.blocks.push(b);
      else out.push({ kind: "prices", blocks: [b] });
    } else out.push({ kind: "single", block: b });
  });
  return out;
}

/** A run of paragraphs: a short one stays a readable column, a long one flows into two columns. */
function Prose({ blocks, side = false }: { blocks: Block[]; side?: boolean }) {
  const leads = blocks.filter((b) => b.t === "lead");
  const rest = blocks.filter((b) => b.t !== "lead");
  const long = textLen(rest) > 900 && rest.length > 1;
  // a lead next to its paragraphs: the big sentence on the left, the detail on the right
  if (leads.length && rest.length && !side)
    return (
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          {leads.map((b, i) => (
            <BlockView key={i} b={b} />
          ))}
        </div>
        <div className="flex flex-col gap-5 lg:col-span-7">
          {rest.map((b, i) => (
            <BlockView key={i} b={b} />
          ))}
        </div>
      </div>
    );
  return (
    <div className="flex flex-col gap-8">
      {leads.map((b, i) => (
        <BlockView key={`l${i}`} b={b} />
      ))}
      {rest.length > 0 && (
        <div className={long ? "gap-12 lg:columns-2 [&>*]:mb-5 [&>*]:break-inside-avoid-column" : "flex max-w-[68ch] flex-col gap-5"}>
          {rest.map((b, i) => (
            <BlockView key={i} b={b} />
          ))}
        </div>
      )}
    </div>
  );
}

function RunView({ r }: { r: Run }) {
  if (r.kind === "prose") return <Prose blocks={r.blocks} />;
  if (r.kind === "labeled")
    return (
      <div className="flex flex-col gap-5">
        <h3 className="display text-[clamp(1.5rem,2.2vw,1.9rem)] leading-tight">{r.title}</h3>
        {r.blocks.map((b, i) => (
          <BlockView key={i} b={b} />
        ))}
      </div>
    );
  if (r.kind === "prices")
    return (
      <div className={`grid gap-4 ${r.blocks.length > 1 ? "lg:grid-cols-2" : ""}`}>
        {r.blocks.map((b, i) => (
          <BlockView key={i} b={b} />
        ))}
      </div>
    );
  return <BlockView b={r.block} />;
}

/**
 * Sections: the page split at every h2. Each section opens with its title,
 * and a short first paragraph sits next to it (so the title row is never
 * half empty); everything after uses the full width, laid out by kind.
 */
export function Sections({ blocks, first }: { blocks: Block[]; first?: string }) {
  const groups = group(blocks);
  return (
    <div className="flex flex-col gap-24 lg:gap-32">
      {groups.map((g, i) => {
        const title = g.title ?? (i === 0 ? first : undefined);
        const rs = runs(g.blocks);
        // a short opening paragraph pairs with the title
        const pair = title && rs[0]?.kind === "prose" && textLen(rs[0].blocks) < 520 ? rs[0] : null;
        const body = pair ? rs.slice(1) : rs;
        return (
          <section key={i} className="flex flex-col gap-10 lg:gap-14">
            {title && (
              <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
                <h2
                  className={`display leading-[1.02] lg:col-span-6 ${
                    title.length > 40 ? "text-[clamp(1.9rem,3vw,2.8rem)]" : "text-[clamp(2.2rem,4.2vw,3.8rem)]"
                  }`}
                >
                  <Wipe>{title}</Wipe>
                </h2>
                {pair && (
                  <div className="lg:col-span-5 lg:col-start-8">
                    <Prose blocks={pair.blocks} side />
                  </div>
                )}
              </div>
            )}
            {body.map((r, j) => (
              <RunView key={j} r={r} />
            ))}
          </section>
        );
      })}
    </div>
  );
}

/** Plain vertical stack (used where the page already provides the layout). */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}
    </div>
  );
}

const Check = () => (
  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-on-accent" aria-hidden="true">
    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 6.2 5 8.5l4.5-5" />
    </svg>
  </span>
);

export function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "h2":
      return <h2 className="display mt-8 text-[clamp(2rem,3.4vw,3.1rem)] first:mt-0"><Wipe>{b.text}</Wipe></h2>;
    case "h3":
      return <h3 className="display mt-6 text-[1.6rem] leading-tight first:mt-0">{b.text}</h3>;
    case "lead":
      return (
        <p className="max-w-[46ch] text-[clamp(1.35rem,2.2vw,1.9rem)] font-medium leading-[1.4] tracking-[-0.01em] text-ink [&_strong]:text-accent-text">
          <Rich text={b.text} />
        </p>
      );
    case "p":
      return (
        <p className="prose-tf">
          <Rich text={b.text} />
        </p>
      );
    case "list": {
      const long = b.items.some((it) => it.length > 150);
      if (long)
        return (
          <ul className="grid gap-3 md:grid-cols-2">
            {b.items.map((it, i) => (
              <li key={i} className="flex gap-4 rounded-[1.5rem] border border-line bg-surface p-6 text-[1rem] leading-relaxed text-muted [&_strong]:font-semibold [&_strong]:text-ink">
                <Check />
                <span>
                  <Rich text={it} />
                </span>
              </li>
            ))}
          </ul>
        );
      const cols = b.items.length >= 6 ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-2";
      return (
        <ul className={`grid overflow-hidden rounded-[2rem] border border-line bg-surface ${cols}`}>
          {b.items.map((it, i) => (
            <li
              key={i}
              className="-mb-px -mr-px flex items-start gap-4 border-b border-r border-line px-6 py-5 text-[1rem] leading-relaxed text-ink [&_strong]:font-semibold"
            >
              <Check />
              <span>
                <Rich text={it} />
              </span>
            </li>
          ))}
        </ul>
      );
    }
    case "steps":
      return (
        <ol className={`grid gap-4 sm:grid-cols-2 ${b.items.length % 3 === 0 || b.items.length > 4 ? "lg:grid-cols-3" : ""}`}>
          {b.items.map((it, i) => (
            <li key={i} className="relative flex flex-col overflow-hidden rounded-[2rem] border border-line bg-surface p-7 sm:p-8">
              <span className="display pointer-events-none absolute -right-3 -top-8 select-none text-[9rem] leading-none text-accent-text/10" aria-hidden="true">
                {i + 1}
              </span>
              <span className="display grid h-12 w-12 place-items-center rounded-full bg-accent text-[1.3rem] text-on-accent tabular-nums" aria-hidden="true">
                {i + 1}
              </span>
              <p className="relative mt-6 text-[1.02rem] leading-relaxed text-muted [&_strong]:font-semibold [&_strong]:text-ink">
                <span className="sr-only">{i + 1}. </span>
                <Rich text={it} />
              </p>
            </li>
          ))}
        </ol>
      );
    case "prices":
      return <PriceTable title={b.title} head={b.head} rows={b.rows} note={b.note} />;
    case "priceGroups":
      return (
        <div className={`grid items-start gap-4 md:grid-cols-2 ${b.groups.length > 2 ? "xl:grid-cols-3" : ""}`}>
          {b.groups.map((g) => (
            <PriceCard key={g.title} title={g.title} rows={g.rows} />
          ))}
        </div>
      );
    case "callout":
      return (
        <div className="relative isolate my-2 overflow-hidden rounded-[2.5rem] bg-accent px-7 py-10 text-on-accent sm:px-12 sm:py-14 lg:px-16">
          <Ribbons className="absolute inset-x-0 bottom-0 -z-10 h-full w-full text-on-accent opacity-40" />
          <p
            className={`display ${
              b.text.length > 140
                ? "max-w-[34ch] text-[clamp(1.4rem,2.3vw,1.85rem)] leading-[1.2]"
                : "max-w-[24ch] text-[clamp(1.8rem,3.4vw,2.7rem)] leading-[1.05]"
            } [&_strong]:underline [&_strong]:decoration-2 [&_strong]:underline-offset-4`}
          >
            <Rich text={b.text} />
          </p>
          {b.phone && (
            <a href={telHref(b.phone)} className="mt-7 inline-flex rounded-full bg-bg px-6 py-3 ui tabular-nums text-ink transition-opacity hover:opacity-90">
              {b.phone}
            </a>
          )}
        </div>
      );
    case "offer":
      return (
        <article className="rounded-[2rem] border border-line bg-surface p-7 sm:p-9">
          <h3 className="display text-[1.7rem] leading-tight [&_strong]:text-accent-text">
            <Rich text={b.title} />
          </h3>
          <p className="prose-tf mt-3">
            <Rich text={b.text} />
          </p>
          {b.until && <p className="mt-5 text-sm text-muted">Érvényes: {b.until}</p>}
        </article>
      );
    case "image":
      return (
        <figure className="relative my-2 aspect-[21/9] overflow-hidden rounded-[2.5rem]">
          <Image src={b.src} alt={b.alt} fill sizes="(min-width: 1408px) 1344px, 100vw" className="object-cover" />
        </figure>
      );
    case "faq":
      return <Faq items={b.items} />;
  }
}

function PriceCard({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="rounded-[1.75rem] border border-line bg-surface p-6 sm:p-7">
      <h3 className="display text-[1.3rem] leading-tight">{title}</h3>
      <dl className="mt-4">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline gap-3 py-2 text-[0.975rem]">
            <dt className="text-muted">{k}</dt>
            <span className="min-w-4 flex-1 translate-y-[-4px] border-b border-dotted border-ink/20" aria-hidden="true" />
            <dd className="whitespace-nowrap font-semibold tabular-nums text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function PriceTable({
  title,
  head,
  rows,
  note,
}: {
  title?: string;
  head?: string[];
  rows: string[][];
  note?: string;
}) {
  const multi = (rows[0]?.length ?? 0) > 2;
  return (
    <div className="rounded-[2rem] border border-line bg-surface p-6 sm:p-8">
      {title && <p className="display mb-4 text-[1.3rem] text-accent-text">{title}</p>}
      <div className="overflow-x-auto">
        <table className={`w-full border-collapse text-left text-[0.975rem] ${multi ? "min-w-[30rem]" : ""}`}>
          {head && (
            <thead>
              <tr className="border-b border-line">
                {head.map((h, i) => (
                  <th key={i} scope="col" className={`pb-3 align-bottom text-sm font-medium text-muted ${i > 0 ? "text-right" : ""}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri} className="border-b border-line last:border-0">
                {r.map((c, ci) =>
                  ci === 0 ? (
                    <th key={ci} scope="row" className="py-4 pr-6 font-normal text-muted [&_strong]:font-semibold [&_strong]:text-ink">
                      <Rich text={c} />
                    </th>
                  ) : (
                    <td key={ci} className={`display whitespace-nowrap py-4 text-right text-[1.2rem] tabular-nums text-ink ${multi ? "pl-6" : ""}`}>
                      <Rich text={c} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && (
        <p className="mt-4 text-sm text-muted">
          <Rich text={note} />
        </p>
      )}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((it) => (
        <details key={it.q} className="group rounded-[1.5rem] border border-line bg-surface px-6 open:pb-2">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[1.1rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
            <span className="max-w-[60ch]">{it.q}</span>
            <span aria-hidden="true" className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-soft transition-transform duration-300 group-open:rotate-45">
              <svg viewBox="0 0 12 12" className="h-3 w-3" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 1v10M1 6h10" />
              </svg>
            </span>
          </summary>
          <p className="prose-tf pb-5">
            <Rich text={it.a} />
          </p>
        </details>
      ))}
    </div>
  );
}
