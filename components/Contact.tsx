"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import type { Messages } from "@/lib/i18n";
import { EMAIL, type Field, LIMITS } from "@/lib/inquiry";
import { site } from "@/lib/site";

type T = Messages["contact"];
type Topic = { id: string; label: string };
const empty = { topic: "", name: "", email: "", company: "", website: "", message: "", fax: "" };

/** The two halves move closer with every required answer and lock when all are there. */
function Progress({ value }: { value: number }) {
  const gap = (1 - value) * 150;
  const move = { transition: "transform 700ms cubic-bezier(.7,0,.12,1)" };
  return (
    <svg aria-hidden viewBox="0 0 600 90" className="mirror-rtl w-full">
      <path d="M-200 5H262L250 38l100 14-12 33H-200z" fill="var(--color-field)" style={{ ...move, transform: `translateX(${-gap}px)` }} />
      <path d="M800 5H262L250 38l100 14-12 33H800z" fill="var(--color-paper)" style={{ ...move, transform: `translateX(${gap}px)` }} />
    </svg>
  );
}

/**
 * One short form. With a mailbox set up on the server (`direct`) it sends by
 * itself. Without one it opens the visitor's own email app or WhatsApp and
 * says so before anything is typed.
 */
export function Contact({ t, topics, direct }: { t: T; topics: Topic[]; direct: boolean }) {
  const [a, setA] = useState(empty);
  const [error, setError] = useState<{ field: string; text: string } | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed" | "opened">("idle");
  const [copied, setCopied] = useState(false);
  const status = useRef<HTMLDivElement>(null);

  // The package buttons further up choose the topic here.
  useEffect(() => {
    const pick = (e: MouseEvent) => {
      const id = (e.target as Element).closest?.("[data-topic]")?.getAttribute("data-topic");
      const topic = topics.find((x) => x.id === id);
      if (topic) setA((v) => ({ ...v, topic: topic.label }));
    };
    document.addEventListener("click", pick);
    return () => document.removeEventListener("click", pick);
  }, [topics]);

  useEffect(() => { if (state === "sent" || state === "failed" || state === "opened") status.current?.focus(); }, [state]);

  const set = (k: keyof typeof empty, v: string) => { setA((x) => ({ ...x, [k]: v })); if (error?.field === k) setError(null); setCopied(false); };
  const good = [a.name.trim(), EMAIL.test(a.email.trim()), a.message.trim()].filter(Boolean).length;

  const pairs: [string, string][] = ([[t.topic, a.topic], [t.name, a.name], [t.email, a.email], [t.company, a.company], [t.website, a.website], [t.message, a.message]] as [string, string][])
    .map(([q, v]) => [q.replace(/\s*\(.*\)$/, ""), v.trim()] as [string, string]).filter(([, v]) => v);
  const text = pairs.map(([q, v]) => `${q}\n${v}`).join("\n\n");

  const valid = (needsEmail: boolean) => {
    const fail = (field: string, msg: string) => { setError({ field, text: msg }); document.getElementById(`c-${field}`)?.focus(); return false; };
    if (!a.message.trim()) return fail("message", t.errMessage);
    if (!a.name.trim()) return fail("name", t.errName);
    if ((needsEmail || a.email.trim()) && !EMAIL.test(a.email.trim())) return fail("email", t.errEmail);
    setError(null);
    return true;
  };

  const byEmail = () => {
    if (!valid(true)) return;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${t.subject}: ${a.company.trim() || a.name.trim()}`)}&body=${encodeURIComponent(text.replace(/\n/g, "\r\n"))}`;
    setState("opened");
  };
  const byWhatsapp = () => {
    if (!valid(false)) return;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setState("opened");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    if (!direct) return byEmail();
    if (!valid(true)) return;
    setState("sending");
    try {
      const r = await fetch("/api/inquiry/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a), signal: AbortSignal.timeout(25_000) });
      setState(r.ok ? "sent" : "failed");
    } catch { setState("failed"); }
  };

  const err = (f: string) => (error?.field === f ? <p id={`e-${f}`} role="alert" className="mt-3 bg-paper px-3 py-2 text-ink">{error.text}</p> : null);
  const input = (key: Exclude<Field, "topic" | "message">, props: object) => (
    <div>
      <label htmlFor={`c-${key}`}>{t[key]}</label>
      <input id={`c-${key}`} name={key} className="field-input" value={a[key]} maxLength={LIMITS[key]} aria-invalid={error?.field === key} aria-describedby={error?.field === key ? `e-${key}` : undefined} onChange={(e) => set(key, e.target.value)} {...props} />
      {err(key)}
    </div>
  );

  const apps = !direct || state === "failed";
  return (
    <section id="contact" className="on-dark wrap band overflow-clip bg-blue text-paper">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="t-xl lg:col-span-8">{t.title}</h2>
        <p className="t-lead lg:col-span-4 lg:self-end">{t.intro}</p>
      </div>
      <div className="-mx-5 my-10 md:mx-0 lg:my-14 lg:w-2/3"><Progress value={state === "sent" ? 1 : good / 3} /></div>

      {state === "sent" ? (
        <div ref={status} tabIndex={-1} role="status" className="!outline-none">
          <h3 className="t-lg">{t.sent}</h3>
          <p className="t-lead mt-4 break-words">{t.sentText.split("{email}")[0]}<bdi className="font-semibold">{a.email.trim()}</bdi>{t.sentText.split("{email}")[1]}</p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-10 lg:max-w-[72rem]">
          <fieldset>
            <legend className="mb-3">{t.topic}</legend>
            <div className="flex flex-wrap gap-3">
              {topics.map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={a.topic === label} className={id === "other" ? "choice" : "choice latin"} onClick={() => set("topic", a.topic === label ? "" : label)}>{label}</button>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="c-message">{t.message}</label>
            <p id="h-message" className="t-sm text-steel">{t.example}</p>
            <textarea id="c-message" name="message" rows={3} className="field-input resize-y" value={a.message} maxLength={LIMITS.message} aria-describedby={error?.field === "message" ? "e-message" : "h-message"} aria-invalid={error?.field === "message"} onChange={(e) => set("message", e.target.value)} />
            {err("message")}
          </div>
          <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            {input("name", { autoComplete: "name" })}
            {input("email", { type: "email", autoComplete: "email", inputMode: "email", dir: "ltr" })}
            {input("company", { autoComplete: "organization" })}
            {input("website", { autoComplete: "url", inputMode: "url", dir: "ltr", autoCapitalize: "none" })}
          </div>
          <div aria-hidden className="sr-only"><input name="fax" tabIndex={-1} autoComplete="off" value={a.fax} onChange={(e) => set("fax", e.target.value)} /></div>

          <div>
            {state === "failed" && <div ref={status} tabIndex={-1} role="alert" className="mb-6 max-w-[44rem] bg-paper p-4 text-ink !outline-none">{t.failed}</div>}
            {!direct && state !== "opened" && <p className="mb-5 max-w-[44rem]">{t.how}</p>}
            {state === "opened" && <div ref={status} tabIndex={-1} role="status" className="mb-6 max-w-[44rem] bg-paper p-4 text-ink !outline-none">{t.opened}</div>}
            <div className="flex flex-wrap gap-3">
              {direct && <button type="submit" disabled={state === "sending"} className="btn btn-paper disabled:opacity-70"><span aria-live="polite">{state === "sending" ? t.sending : t.send}</span></button>}
              {apps && <button type={direct ? "button" : "submit"} onClick={direct ? byEmail : undefined} className={direct ? "btn btn-line on-dark" : "btn btn-paper"}>{t.sendEmail}</button>}
              <button type="button" onClick={byWhatsapp} className="btn btn-line on-dark">{t.sendWhatsapp}</button>
              {(state === "opened" || state === "failed") && <button type="button" className="btn btn-line on-dark" onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true), () => setCopied(false))}><span aria-live="polite">{copied ? t.copied : t.copy}</span></button>}
            </div>
          </div>
        </form>
      )}
      <p className="mt-16 flex flex-wrap gap-x-6 gap-y-1"><span>{t.direct}:</span>
        <a className="latin underline underline-offset-4" dir="ltr" href={`mailto:${site.email}`}>{site.email}</a>
        <a className="latin underline underline-offset-4" dir="ltr" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
      </p>
    </section>
  );
}
