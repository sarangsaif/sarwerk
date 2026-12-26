import Image from "next/image";

type Item = { name: string; sector: string; text: string; plan: string[]; ui: string; alt: string };
type T = { title: string; intro: string; label: string; plan: string; items: { hut: Item; parts: Item & { rows: string[] }; bakery: Item & { rows: string[] } } };

const beds = [21, 17, 14, 9, 3, 0, 12];
const partNos = [["7204.12", 38], ["7204.08", 6], ["7204.31", 14]] as const;
const batches = [["02:10", 120, 100], ["03:25", 340, 62], ["04:40", 80, 18]] as const;

function Hut({ days, title }: { days: string[]; title: string }) {
  return (
    <figure className="border-2 border-ink bg-paper p-5">
      <figcaption className="font-medium">{title}</figcaption>
      <ol className="mt-4 grid grid-cols-7 gap-1.5">
        {days.map((d, i) => (
          <li key={d} className="text-center">
            <span className="t-sm block text-soft">{d}</span>
            <span aria-hidden className="mt-1 flex h-24 items-end bg-blue"><span className="w-full bg-steel" style={{ height: `${(beds[i] / 24) * 100}%` }} /></span>
            <span className="latin mt-1 block font-semibold tabular-nums">{beds[i]}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Rows({ title, rows, kind }: { title: string; rows: string[]; kind: "parts" | "batches" }) {
  return (
    <figure className="border-2 border-ink bg-paper p-5">
      <figcaption className="font-medium">{title}</figcaption>
      <ul className="mt-3">
        {rows.map((r, i) => (
          <li key={r} className="border-t border-ink/20 py-2.5">
            <div className="flex items-baseline justify-between gap-4">
              <span className={i === 0 ? "font-semibold text-blue" : ""}>{r}</span>
              <span className="latin tabular-nums text-soft" dir="ltr">{kind === "parts" ? partNos[i][0] : batches[i][0]}</span>
              <span className="latin w-10 text-end font-semibold tabular-nums">{kind === "parts" ? partNos[i][1] : batches[i][1]}</span>
            </div>
            {kind === "batches" && <div aria-hidden className="mt-2 h-1.5 bg-steel"><div className="h-full bg-blue" style={{ width: `${batches[i][2]}%` }} /></div>}
          </li>
        ))}
      </ul>
    </figure>
  );
}

function Copy({ t, item }: { t: T; item: Item }) {
  return (
    <div>
      <p className="t-sm mb-4 flex flex-wrap items-center gap-3"><span className="bg-ink px-2.5 py-1 text-paper">{t.label}</span>{item.sector}</p>
      <h3 className="t-lg">{item.name}</h3>
      <p className="mt-4 max-w-[36rem]">{item.text}</p>
      <h4 className="mt-7 font-semibold">{t.plan}</h4>
      <ul className="mt-2 max-w-[36rem]">{item.plan.map((p) => <li key={p} className="border-t border-ink/20 py-2.5">{p}</li>)}</ul>
    </div>
  );
}

export function Work({ t, days }: { t: T; days: string[] }) {
  const { hut, parts, bakery } = t.items;
  return (
    <section id="work" className="band overflow-clip bg-paper">
      <div className="wrap grid gap-6 lg:grid-cols-12">
        <h2 className="t-xl lg:col-span-8">{t.title}</h2>
        <p className="t-lead text-soft lg:col-span-4 lg:self-end">{t.intro}</p>
      </div>

      {/* Bleeds off the leading edge */}
      <article className="mt-16 grid gap-8 lg:mt-28 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-8">
          <Image src="/render/work-hut.jpg" alt={hut.alt} width={1600} height={1200} sizes="(min-width: 68rem) 66vw, 100vw" className="drift w-full" />
          <div className="relative z-10 -mt-14 ms-5 w-[min(24rem,85%)] lg:absolute lg:-bottom-12 lg:end-10 lg:m-0"><Hut days={days} title={hut.ui} /></div>
        </div>
        <div className="wrap lg:col-span-4 lg:self-start lg:ps-0"><Copy t={t} item={hut} /></div>
      </article>

      {/* Full width, cinema proportion */}
      <article className="mt-24 lg:mt-52">
        <Image src="/render/work-parts.jpg" alt={parts.alt} width={1600} height={800} sizes="100vw" className="w-full max-md:aspect-[4/3] object-cover" />
        <div className="wrap mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:col-start-2"><Copy t={t} item={parts} /></div>
          <div className="lg:col-span-4 lg:col-start-9 lg:-mt-32"><Rows title={parts.ui} rows={parts.rows} kind="parts" /></div>
        </div>
      </article>

      {/* Tall, trailing edge */}
      <article className="wrap mt-24 grid gap-8 lg:mt-52 lg:grid-cols-12 lg:gap-10">
        <div className="max-lg:order-2 lg:col-span-5 lg:self-end"><Copy t={t} item={bakery} /></div>
        <div className="relative max-lg:order-1 max-lg:-mx-5 lg:col-span-6 lg:col-start-7">
          <Image src="/render/work-bakery.jpg" alt={bakery.alt} width={1200} height={1500} sizes="(min-width: 68rem) 50vw, 100vw" className="w-full" />
          <div className="relative z-10 -mt-14 ms-5 w-[min(22rem,85%)] lg:absolute lg:-start-24 lg:top-16 lg:m-0"><Rows title={bakery.ui} rows={bakery.rows} kind="batches" /></div>
        </div>
      </article>
    </section>
  );
}
