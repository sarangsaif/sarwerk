type T = { title: string; paras: string[] };

export function About({ t }: { t: T }) {
  return (
    <section id="about" className="wrap band bg-paper">
      <h2 className="t-xl max-w-[16ch] md:max-w-[19ch]">{t.title}</h2>
      <div className="mt-12 grid gap-8 lg:mt-24 lg:grid-cols-12">
        <p className="t-lead lg:col-span-5 lg:col-start-4">{t.paras[0]}</p>
        <p className="lg:col-span-4 lg:mt-24">{t.paras[1]}</p>
      </div>
    </section>
  );
}
