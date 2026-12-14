import { notFound } from "next/navigation";
import { BrandSub, subMetadata, svc } from "@/components/brand/BrandPages";

const s = svc("dress");

export function generateStaticParams() {
  return s.subpages.map((p) => ({ sub: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ruhatisztitas/[sub]">) {
  const { sub } = await params;
  return subMetadata(s, sub);
}

export default async function Page({ params }: PageProps<"/ruhatisztitas/[sub]">) {
  const { sub } = await params;
  if (!s.subpages.some((p) => p.slug === sub)) notFound();
  return <BrandSub service={s} slug={sub} />;
}
