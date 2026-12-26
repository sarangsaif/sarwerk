"use client";

import { type MotionValue, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

type T = { title: string; text: string; alt: string; points: { name: string; text: string }[] };

/** Slope of the beam axis in the rendered picture. */
const SLOPE = 0.086;

function Part({ i, open }: { i: number; open: MotionValue<number> }) {
  const offset = (i - 1.5) * 9;
  const x = useTransform(open, (v) => `${offset * v}%`);
  const y = useTransform(open, (v) => `${offset * v * SLOPE * 5}%`);
  return <motion.img src={`/render/span-${i}.webp`} alt="" loading="lazy" width={2800} height={560} className="absolute inset-0 h-full w-full max-w-none" style={{ x, y }} />;
}

export function Span({ t }: { t: T }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center 45%"] });
  const open = useTransform(scrollYProgress, [0, 1], [still ? 0 : 1, 0]);
  return (
    <section className="band overflow-clip bg-field">
      <div className="wrap grid gap-6 lg:grid-cols-12">
        <h2 className="t-xl lg:col-span-10 lg:col-start-3">{t.title}</h2>
      </div>
      <div ref={ref} role="img" aria-label={t.alt} className="my-10 flex justify-center lg:my-14">
        <div className="mirror-rtl relative aspect-[5/1] w-[max(108vw,58rem)] shrink-0">{[0, 1, 2, 3].map((i) => <Part key={i} i={i} open={open} />)}</div>
      </div>
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <p className="t-lead lg:col-span-5">{t.text}</p>
        <dl className="lg:col-span-6 lg:col-start-7">
          {t.points.map((p) => (
            <div key={p.name} className="grid gap-1 border-t-2 border-ink py-4 md:grid-cols-[1fr_1.5fr] md:gap-8">
              <dt className="t-md">{p.name}</dt><dd>{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
