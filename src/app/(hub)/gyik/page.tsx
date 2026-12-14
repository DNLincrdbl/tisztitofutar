import type { Metadata } from "next";
import { Faq } from "@/components/Blocks";
import { PageShell } from "@/components/PageShell";
import { ironingFaq } from "@/content/company";

export const metadata: Metadata = {
  title: "Gyakran ismételt kérdések",
  description:
    "Kérdések és válaszok a vasalásról, ruhafelvételről, garanciáról, mosásról, szőnyeg- és paplantisztításról.",
  alternates: { canonical: "/gyik" },
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ironingFaq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <PageShell
      crumb="GYIK"
      title="Gyakran ismételt kérdések"
      intro="Itt mindent információt megtalálsz csoportosítva, ami a munkák megértéséhez szükséges..."
    >
      <Faq items={ironingFaq} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </PageShell>
  );
}
