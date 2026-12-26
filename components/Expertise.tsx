"use client";

import { useState } from "react";

type Item = { name: string; text: string; get: string };
type T = { title: string; intro: string; get: string; items: Record<string, Item> };

function Joint({ id, className = "" }: { id: string; className?: string }) {
  return <div key={id} aria-hidden className={`mirror-rtl ${className}`}><div className="strip" style={{ backgroundImage: `url(/render/joint-${id}.webp)` }} /></div>;
}

export function Expertise({ t }: { t: T }) {
  const ids = Object.keys(t.items);
  const [open, setOpen] = useState(ids[0]);
  return (
    <section id="expertise" className="on-dark wrap band bg-deep text-paper">
      <div className="grid gap-6 lg:grid-cols-12">
        <h2 className="t-xl lg:col-span-9">{t.title}</h2>
        <p className="t-lead text-steel lg:col-span-5 lg:col-start-8">{t.intro}</p>
      </div>
      <div className="mt-14 grid gap-x-10 lg:mt-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {ids.map((id) => {
            const item = t.items[id];
            const on = open === id;
            return (
              <div key={id} className="border-t border-paper/25 last:border-b">
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`x-${id}`} onClick={() => setOpen(on && window.innerWidth < 1088 ? "" : id)}
                    className={`t-lg block w-full py-4 text-start transition-colors duration-200 ${on ? "text-paper" : "text-paper/60 hover:text-paper"}`}>
                    {item.name}
                  </button>
                </h3>
                <div id={`x-${id}`} className="fold" data-open={on}>
                  <div>
                    {on && <Joint id={id} className="-mx-5 mb-4 lg:hidden" />}
                    <div className="grid gap-5 pb-9 pt-1 md:grid-cols-[1.35fr_1fr] md:gap-10">
                      <p className="max-w-[34rem] text-steel">{item.text}</p>
                      <p><span className="block text-field">{t.get}</span>{item.get}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-[24vh] -me-[clamp(1.25rem,3.4vw,3.5rem)]">{open && <Joint key={open} id={open} />}</div>
        </div>
      </div>
    </section>
  );
}
