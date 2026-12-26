import type { Messages } from "@/lib/i18n";

type T = Messages["pricing"];
type Prices = Record<keyof T["items"], string>;

/** Two packages side by side, with the monthly care locked in underneath. */
export function Pricing({ t, prices }: { t: T; prices: Prices }) {
  const { starter, growth, care } = t.items;
  return (
    <section id="pricing" className="wrap band bg-field">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="t-xl lg:col-span-8">{t.title}</h2>
        <p className="t-lead lg:col-span-4 lg:self-end">{t.intro}</p>
      </div>
      <div className="mt-12 grid border-2 border-ink bg-paper lg:mt-20 lg:grid-cols-2">
        {([["starter", starter], ["growth", growth]] as const).map(([id, p]) => (
          <article key={id} className="flex flex-col border-ink p-5 max-lg:border-b-2 md:p-8 lg:odd:border-e-2">
            <h3 className="t-md latin">{p.name}</h3>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3"><bdi className="t-xl latin tabular-nums">{prices[id]}</bdi><span>{t.once}</span></p>
            <p className="mt-4 max-w-[32rem]">{p.text}</p>
            <ul className="mb-8 mt-6">{p.list.map((x) => <li key={x} className="border-t border-ink/20 py-2.5">{x}</li>)}</ul>
            <a href="#contact" data-topic={id} aria-label={`${t.choose}: ${p.name}`} className="btn mt-auto self-start">{t.choose}</a>
          </article>
        ))}
        <article className="grid gap-x-8 gap-y-4 border-ink bg-steel p-5 md:p-8 lg:col-span-2 lg:grid-cols-2 lg:border-t-2">
          <div>
            <h3 className="t-md latin">{care.name}</h3>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-3"><bdi className="t-lg latin tabular-nums">{prices.care}</bdi><span>{t.month}</span></p>
          </div>
          <div>
            <p>{care.text}</p>
            <ul className="mt-3">{care.list.map((x) => <li key={x} className="border-t border-ink/20 py-2.5">{x}</li>)}</ul>
          </div>
        </article>
      </div>
      <div className="mt-10 grid gap-2 lg:grid-cols-2 lg:gap-8">
        <h3 className="t-md">{t.bigger}</h3>
        <p><a href="#contact" data-topic="other" className="underline underline-offset-4">{t.biggerText}</a></p>
      </div>
    </section>
  );
}
