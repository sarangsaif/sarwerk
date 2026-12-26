type T = { title: string; intro: string; result: string; steps: { name: string; text: string; result: string }[] };

/** Each step starts where the one above it is still standing. */
const place = ["lg:col-start-1", "lg:col-start-3", "lg:col-start-5", "lg:col-start-7", "lg:col-start-9"];

export function Approach({ t }: { t: T }) {
  return (
    <section id="approach" className="wrap band bg-steel">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="t-xl lg:col-span-9">{t.title}</h2>
      </div>
      <ol className="mt-14 grid gap-y-0 lg:mt-10 lg:grid-cols-12">
        {t.steps.map((s, i) => (
          <li key={s.name} className={`border-t-4 border-ink pb-10 pt-4 lg:col-span-4 lg:border-s-4 lg:pb-12 lg:ps-5 ${place[i]}`} style={{ gridRow: i + 1 }}>
            <h3 className="t-lg flex items-baseline gap-4"><span className="latin tabular-nums text-soft">{i + 1}</span>{s.name}</h3>
            <p className="mt-3">{s.text}</p>
            <p className="mt-4"><span className="text-soft">{t.result}: </span><strong className="font-semibold">{s.result}</strong></p>
          </li>
        ))}
        <li aria-hidden className="hidden" />
      </ol>
      <p className="t-lead max-w-[34rem] lg:-mt-40">{t.intro}</p>
    </section>
  );
}
