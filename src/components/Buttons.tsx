import Link from "next/link";

export function telHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.startsWith("06")) return `tel:+36${digits.slice(2)}`;
  return `tel:+36${digits}`;
}

export function PhoneLink({ phone, label }: { phone: string; label?: string }) {
  return (
    <a
      href={telHref(phone)}
      className="inline-flex items-center gap-3 rounded-full border border-line bg-surface px-5 py-3 text-[0.95rem] ui text-ink transition-colors hover:border-ink"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M5 3h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 7.1 7.1l1.4-2.3L21 15.5V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
      </svg>
      {label ?? phone}
    </a>
  );
}

export function OrderButton({
  href = "/rendeles",
  children = "Rendelés leadása",
  tone = "accent",
}: {
  href?: string;
  children?: React.ReactNode;
  tone?: "accent" | "ink" | "light";
}) {
  const styles =
    tone === "light"
      ? "bg-surface text-ink hover:bg-soft"
      : tone === "ink"
        ? "bg-ink text-bg hover:opacity-90"
        : "text-on-accent hover:brightness-110";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[0.95rem] ui transition-[filter,opacity,background-color] ${styles}`}
      style={tone === "accent" ? { background: "var(--accent)" } : undefined}
    >
      {children}
    </Link>
  );
}
