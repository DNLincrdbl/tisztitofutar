import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[60rem] flex-col items-start px-5 py-32 sm:px-8">
      <p className="text-sm text-muted">404</p>
      <h1 className="display mt-4 text-[clamp(2.8rem,6vw,5rem)]">Ez az oldal nem található.</h1>
      <p className="prose-tf mt-6">Lehet, hogy elköltözött az új weboldalra. Innen biztosan továbbjut:</p>
      <Link href="/" className="mt-8 rounded-full bg-ink px-6 py-3 ui text-bg">
        Vissza a kezdőlapra
      </Link>
    </section>
  );
}
