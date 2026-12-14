import { orderForms } from "@/content/forms";
import type { ServiceKey } from "@/content/types";

/**
 * Receives order requests from /rendeles.
 *
 * TODO (élesítés előtt): kösd be az email-küldést (pl. Resend, Postmark vagy SMTP),
 * hogy a rendelés a cég postafiókjába érkezzen. Most csak validál és naplóz.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Hibás kérés." }, { status: 400 });
  }

  // honeypot
  if (typeof body.weboldal === "string" && body.weboldal.length > 0) {
    return Response.json({ ok: true });
  }

  const service = body.service as ServiceKey;
  const form = orderForms[service];
  if (!form) return Response.json({ ok: false, error: "Ismeretlen szolgáltatás." }, { status: 400 });

  const missing = form.fields
    .filter((f) => "required" in f && f.required)
    .filter((f) => typeof body[f.name] !== "string" || !(body[f.name] as string).trim())
    .map((f) => f.label);
  if (missing.length) {
    return Response.json({ ok: false, error: `Hiányzó mező: ${missing.join(", ")}.` }, { status: 422 });
  }

  const order = Object.fromEntries(
    form.fields.map((f) => [f.label, String(body[f.name] ?? "").slice(0, 2000)]),
  );
  console.info("[rendeles]", form.label, order);

  return Response.json({ ok: true });
}
