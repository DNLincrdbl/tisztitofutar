"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { orderForms, type Field } from "@/content/forms";
import type { ServiceKey } from "@/content/types";

type Tab = { key: ServiceKey; color: string; soft: string; on: string };
type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

export function OrderForm({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState<ServiceKey>("home");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    const pick = () => {
      const h = window.location.hash.replace("#", "") as ServiceKey;
      if (h && h in orderForms) setActive(h);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const tab = tabs.find((t) => t.key === active)!;
  const form = orderForms[active];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setStatus({ kind: "sending" });
    const data = Object.fromEntries(new FormData(formEl).entries());
    try {
      const res = await fetch("/api/rendeles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: active, ...data }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "A rendelés nem ment el.");
      formEl.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({
        kind: "error",
        message: `${(err as Error).message} Próbálja újra, vagy hívjon minket: 06 (20) 4040-004.`,
      });
    }
  }

  return (
    <div style={{ ["--accent" as string]: tab.color, ["--soft" as string]: tab.soft, ["--on-accent" as string]: tab.on }}>
      <div role="tablist" aria-label="Szolgáltatás kiválasztása" className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const on = t.key === active;
          return (
            <button
              key={t.key}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="order-panel"
              onClick={() => {
                setActive(t.key);
                setStatus({ kind: "idle" });
                history.replaceState(null, "", `#${t.key}`);
              }}
              className="rounded-full border px-5 py-2.5 text-[0.95rem] transition-colors"
              style={
                on
                  ? { background: t.color, borderColor: t.color, color: t.on }
                  : { borderColor: "var(--line)", color: "var(--muted)" }
              }
            >
              {orderForms[t.key].label}
            </button>
          );
        })}
      </div>

      <div id="order-panel" role="tabpanel" className="mt-8 rounded-[2rem] p-6 sm:p-10" style={{ background: "var(--soft)" }}>
        {status.kind === "sent" ? (
          <div className="py-10" role="status">
            <p className="display text-[clamp(2.2rem,4vw,3.2rem)] leading-tight">Köszönjük, megkaptuk a rendelését.</p>
            <p className="prose-tf mt-4">
              Ügyfélszolgálati időben legkésőbb 2 órán belül, azon kívül a következő munkanap 9.30-ig
              visszaigazoljuk.
            </p>
            <button type="button" onClick={() => setStatus({ kind: "idle" })} className="link-u mt-8 text-[0.95rem]">
              Új rendelés
            </button>
          </div>
        ) : (
          <form key={active} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
            {form.fields.map((f) => (
              <FieldView key={f.name} f={f} />
            ))}
            {/* honeypot: replaces the old "type the code" check */}
            <div className="hidden" aria-hidden="true">
              <label>
                Weboldal
                <input name="weboldal" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <p className="text-sm text-muted sm:col-span-2">
              A *-gal jelölt mezők kitöltése kötelező. Az elküldéssel elfogadja az{" "}
              <Link href="/aszf" className="link-u">ÁSZF</Link>-et.
            </p>
            {status.kind === "error" && (
              <p role="alert" className="text-[0.95rem] text-[#a11d3a] sm:col-span-2">
                {status.message}
              </p>
            )}
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status.kind === "sending"}
                className="rounded-full px-8 py-3.5 ui text-on-accent transition-[filter,opacity] hover:brightness-110 disabled:opacity-60"
                style={{ background: "var(--accent)" }}
              >
                {status.kind === "sending" ? "Küldés…" : form.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const inputCls =
  "mt-2 w-full rounded-2xl border border-line bg-surface px-4 py-3.5 text-[1rem] text-ink outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20";

function FieldView({ f }: { f: Field }) {
  const id = `f-${f.name}`;
  const req = "required" in f && f.required;
  const label = (
    <span className="text-[0.92rem] ui text-ink">
      {f.label}
      {req && <span aria-hidden="true"> *</span>}
    </span>
  );
  if (f.type === "textarea") {
    return (
      <label htmlFor={id} className="block sm:col-span-2">
        {label}
        <textarea id={id} name={f.name} rows={4} placeholder={f.placeholder} className={inputCls} />
      </label>
    );
  }
  if (f.type === "select") {
    return (
      <label htmlFor={id} className="block">
        {label}
        <select id={id} name={f.name} required={req} defaultValue="" className={inputCls}>
          <option value="" disabled>
            Válasszon…
          </option>
          {f.options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <label htmlFor={id} className="block">
      {label}
      <input
        id={id}
        name={f.name}
        type={f.type}
        required={req}
        inputMode={f.type === "number" ? "numeric" : undefined}
        min={f.type === "number" ? 0 : undefined}
        autoComplete={f.name === "nev" ? "name" : f.type === "email" ? "email" : f.type === "tel" ? "tel" : undefined}
        aria-describedby={"hint" in f && f.hint ? `${id}-hint` : undefined}
        className={inputCls}
      />
      {"hint" in f && f.hint && (
        <span id={`${id}-hint`} className="mt-1.5 block text-sm text-muted">
          {f.hint}
        </span>
      )}
    </label>
  );
}
