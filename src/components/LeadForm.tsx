"use client";
import { useState, type FormEvent } from "react";
import type { Dict } from "@/i18n/en";
import { countries, countryLocations, roles, type Country, type Role } from "@/lib/site";

type Status = "idle" | "sending" | "ok" | "notConfigured" | "fail";
const phoneRe = /^\+?[\d\s\-()]{7,20}$/, emailRe = /^\S+@\S+\.\S+$/;

export function LeadForm({ mode, t, locale, initialRole = "farmer" }: { mode: "join" | "contact"; t: Dict; locale: string; initialRole?: Role }) {
  const [role, setRole] = useState<Role>(initialRole);
  const [country, setCountry] = useState<Country | "">("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const f = t.form, join = mode === "join";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, v = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const err: Record<string, string> = {};
    const need = join ? ["name", "country", "location", "phone", "details"] : ["name", "email", "details"];
    need.forEach((k) => { if (!v[k]?.trim()) err[k] = f.errors.required; });
    if (join && v.phone && !phoneRe.test(v.phone.trim())) err.phone = f.errors.phone;
    if (v.email && !emailRe.test(v.email.trim())) err.email = f.errors.email;
    if (!v.consent) err.consent = f.errors.consent;
    setErrors(err);
    if (Object.keys(err).length) { (form.querySelector("[aria-invalid=true]") as HTMLElement | null)?.focus(); return; }

    setStatus("sending");
    try {
      const res = await fetch("/api/submit", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: mode, locale, role: join ? role : undefined, name: v.name, country: v.country, location: v.location,
          phone: v.phone, email: v.email, details: v.details, consent: true, website: v.website ?? "" }) });
      if (res.ok) { setStatus("ok"); setCountry(""); form.reset(); }
      else setStatus(res.status === 503 ? "notConfigured" : "fail");
    } catch { setStatus("fail"); }
  }

  const field = (name: string, label: string, el: "input" | "select" | "textarea", opts: { type?: string; autoComplete?: string } = {}) => {
    const id = `${mode}-${name}`, bad = !!errors[name], common = { id, name, className: "field", "aria-invalid": bad, "aria-describedby": bad ? `${id}-e` : undefined };
    return (
      <div>
        <label htmlFor={id} className="mb-1 block font-medium">{label}</label>
        {el === "select" ? <select {...common} defaultValue=""><option value="">{f.pick}</option>{countries.map((c) => <option key={c} value={c}>{t.region.countries[c]}</option>)}</select>
          : el === "textarea" ? <textarea {...common} rows={mode === "contact" ? 5 : 3} />
          : <input {...common} type={opts.type ?? "text"} autoComplete={opts.autoComplete} inputMode={opts.type === "tel" ? "tel" : undefined} />}
        {bad && <p id={`${id}-e`} className="mt-1 text-sm text-red-600 dark:text-red-400">{errors[name]}</p>}
      </div>
    );
  };

  const msg = { ok: f.ok, notConfigured: f.notConfigured, fail: f.fail } as Record<string, string>;
  return (
    <div>
      {join && (
        <div role="tablist" aria-label={t.join.title} className="mb-6 flex flex-wrap gap-2">
          {roles.map((r) => <button key={r} type="button" role="tab" aria-selected={role === r} onClick={() => { setRole(r); setErrors({}); setStatus("idle"); }}
            className={`rounded-full border px-4 py-2 font-medium ${role === r ? "border-brand bg-brand text-onbrand" : "border-line bg-surface"}`}>{t.join.roles[r]}</button>)}
        </div>
      )}
      <form onSubmit={onSubmit} noValidate className="grid max-w-xl gap-4">
        {field("name", f.name, "input", { autoComplete: "name" })}
        {join && (
          <div>
            <label htmlFor={`${mode}-country`} className="mb-1 block font-medium">{f.country}</label>
            <select
              id={`${mode}-country`}
              name="country"
              className="field"
              value={country}
              aria-invalid={!!errors.country}
              aria-describedby={errors.country ? `${mode}-country-e` : undefined}
              onChange={(event) => { setCountry(event.target.value as Country | ""); setErrors((current) => ({ ...current, country: "", location: "" })); }}
            >
              <option value="">{f.pick}</option>
              {countries.map((code) => <option key={code} value={code}>{t.region.countries[code]}</option>)}
            </select>
            {errors.country && <p id={`${mode}-country-e`} className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.country}</p>}
          </div>
        )}
        {join && (
          <div>
            <label htmlFor={`${mode}-location`} className="mb-1 block font-medium">{f.location}</label>
            <select
              id={`${mode}-location`}
              name="location"
              className="field"
              defaultValue=""
              disabled={!country}
              aria-invalid={!!errors.location}
              aria-describedby={errors.location ? `${mode}-location-e` : undefined}
              key={country}
            >
              <option value="">{country ? f.pick : f.pick}</option>
              {country && countryLocations[country].map((location) => <option key={location} value={location}>{location}</option>)}
              {country && <option value="Other">Other / Autre</option>}
            </select>
            {errors.location && <p id={`${mode}-location-e`} className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.location}</p>}
          </div>
        )}
        {join && field("phone", f.phone, "input", { type: "tel", autoComplete: "tel" })}
        {field("email", join ? f.email : f.emailRequired, "input", { type: "email", autoComplete: "email" })}
        {field("details", join ? t.join.extra[role] : f.message, "textarea")}
        <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <div>
          <label className="flex items-start gap-3"><input type="checkbox" name="consent" aria-invalid={!!errors.consent} className="mt-1.5 h-5 w-5 accent-[rgb(var(--c-brand))]" /><span>{f.consent} <span className="text-sm text-muted">{f.privacy}</span></span></label>
          {errors.consent && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.consent}</p>}
        </div>
        <button className="btn btn-primary justify-self-start" disabled={status === "sending"}>{status === "sending" ? f.sending : join ? f.send : f.sendContact}</button>
        <div role="status" aria-live="polite">{msg[status] && <p className={`rounded-xl border p-4 ${status === "ok" ? "border-leaf bg-leaf/10" : "border-gold bg-gold/10"}`}>{msg[status]}</p>}</div>
      </form>
    </div>
  );
}
