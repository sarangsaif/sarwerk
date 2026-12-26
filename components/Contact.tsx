"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

type T = typeof import("@/messages/en.json")["contact"];
const steps = ["build", "support", "budget", "start", "reach"] as const;
const TOTAL = steps.length;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** The two halves move closer with every answer and lock on the last one. */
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

export function Contact({ t, budgets }: { t: T; budgets: string[] }) {
  const [step, setStep] = useState(0);
  const [a, setA] = useState({ build: "", support: [] as string[], budget: "", start: "", name: "", email: "", company: "" });
  const [error, setError] = useState<{ field: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => { if (moved.current) heading.current?.focus(); }, [step]);

  const go = (n: number) => { moved.current = true; setError(null); setCopied(false); setStep(n); };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const key = steps[step];
    const fail = (field: string, text: string) => { setError({ field, text }); document.getElementById(`c-${field}`)?.focus(); };
    if (key === "build" && !a.build.trim()) return fail("build", t.errBuild);
    if ((key === "support" && !a.support.length) || (key === "budget" && !a.budget) || (key === "start" && !a.start)) return fail(key, t.errChoice);
    if (key === "reach" && !a.name.trim()) return fail("name", t.errName);
    if (key === "reach" && !EMAIL.test(a.email.trim())) return fail("email", t.errEmail);
    go(step + 1);
  };

  const pairs: [string, string][] = [
    [t.q.build, a.build.trim()], [t.q.support, a.support.join(", ")], [t.q.budget, a.budget], [t.q.start, a.start],
    [t.name, a.name.trim()], [t.email, a.email.trim()], ...(a.company.trim() ? [[t.company, a.company.trim()] as [string, string]] : []),
  ];
  const message = pairs.map(([q, v]) => `${q}\n${v}`).join("\n\n");
  const err = (f: string) => (error?.field === f ? <p id={`e-${f}`} role="alert" className="mt-3 bg-paper px-3 py-2 text-ink">{error.text}</p> : null);

  const choices = (key: "support" | "budget" | "start", options: string[]) => {
    const multi = key === "support";
    const on = (o: string) => (multi ? a.support.includes(o) : a[key] === o);
    return (
      <>
        <div id={`c-${key}`} tabIndex={-1} role="group" aria-labelledby="c-q" className="flex max-w-[52rem] flex-wrap gap-3">
          {options.map((o) => (
            <button key={o} type="button" aria-pressed={on(o)} className="choice"
              onClick={() => { setError(null); setA(multi ? { ...a, support: on(o) ? a.support.filter((x) => x !== o) : [...a.support, o] } : { ...a, [key]: o }); }}>
              {o}
            </button>
          ))}
        </div>
        {err(key)}
      </>
    );
  };

  const input = (key: "name" | "email" | "company", props: object) => (
    <div>
      <label htmlFor={`c-${key}`}>{t[key]}</label>
      <input id={`c-${key}`} className="field-input" value={a[key]} aria-invalid={error?.field === key} aria-describedby={error?.field === key ? `e-${key}` : undefined} onChange={(e) => setA({ ...a, [key]: e.target.value })} {...props} />
      {err(key)}
    </div>
  );

  const done = step === TOTAL;
  return (
    <section id="contact" className="on-dark wrap band overflow-clip bg-blue text-paper">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="t-xl lg:col-span-9">{t.title}</h2>
        <p className="t-lead lg:col-span-3 lg:self-end">{t.intro}</p>
      </div>
      <div className="-mx-5 my-12 md:mx-0 lg:my-16 lg:w-2/3"><Progress value={step / TOTAL} /></div>

      {!done ? (
        <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="mb-2 tabular-nums">{t.step.replace("{n}", String(step + 1)).replace("{t}", String(TOTAL))}</p>
            <h3 id="c-q" ref={heading} tabIndex={-1} className="t-lg !outline-none">{t.q[steps[step]]}</h3>
          </div>
          <div className="lg:col-span-8 lg:min-h-64">
            {step === 0 && (
              <>
                <p id="h-build" className="mb-2">{t.hint.build}</p>
                <textarea id="c-build" rows={3} className="field-input resize-none" aria-labelledby="c-q" aria-describedby={error ? "e-build" : "h-build"} aria-invalid={!!error} value={a.build} maxLength={900} onChange={(e) => setA({ ...a, build: e.target.value })} />
                {err("build")}
              </>
            )}
            {step === 1 && (<><p className="mb-4">{t.hint.support}</p>{choices("support", t.support)}</>)}
            {step === 2 && choices("budget", budgets)}
            {step === 3 && choices("start", t.start)}
            {step === 4 && (
              <div className="grid gap-8 md:grid-cols-2">
                {input("name", { autoComplete: "name" })}
                {input("email", { type: "email", autoComplete: "email", inputMode: "email", dir: "ltr" })}
                {input("company", { autoComplete: "organization" })}
              </div>
            )}
            <div className="mt-9 flex gap-3">
              <button type="submit" className="btn btn-paper">{step === TOTAL - 1 ? t.review : t.next}</button>
              {step > 0 && <button type="button" onClick={() => go(step - 1)} className="btn btn-line on-dark">{t.back}</button>}
            </div>
          </div>
        </form>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h3 ref={heading} tabIndex={-1} className="t-lg !outline-none">{t.done}</h3>
            <p className="mt-4">{t.doneText}</p>
          </div>
          <div className="lg:col-span-8">
            <dl>{pairs.map(([q, v]) => (
              <div key={q} className="grid gap-1 border-t border-paper/40 py-3 md:grid-cols-[1fr_1.4fr] md:gap-6"><dt className="text-steel">{q}</dt><dd className="break-words font-medium"><bdi>{v}</bdi></dd></div>
            ))}</dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-paper" href={`mailto:${site.email}?subject=${encodeURIComponent(`${t.subject}: ${a.company.trim() || a.name.trim()}`)}&body=${encodeURIComponent(message.replace(/\n/g, "\r\n"))}`}>{t.sendEmail}</a>
              <a className="btn btn-paper" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">{t.sendWhatsapp}</a>
              <button type="button" className="btn btn-line on-dark" onClick={() => navigator.clipboard?.writeText(message).then(() => setCopied(true), () => setCopied(false))}><span aria-live="polite">{copied ? t.copied : t.copy}</span></button>
              <button type="button" className="btn btn-line on-dark" onClick={() => go(0)}>{t.restart}</button>
            </div>
          </div>
        </div>
      )}
      <p className="mt-16 flex flex-wrap gap-x-6 gap-y-1"><span>{t.direct}:</span>
        <a className="latin underline underline-offset-4" dir="ltr" href={`mailto:${site.email}`}>{site.email}</a>
        <a className="latin underline underline-offset-4" dir="ltr" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
      </p>
    </section>
  );
}
