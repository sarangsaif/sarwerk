"use client";

import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

type T = { line1: string; line2: string; lead: string; primary: string; secondary: string; alt: string; drag: string };

/** Direction of the beam's own axis in the rendered picture (y per x). */
const SLOPE = 0.266;

/**
 * One number drives everything: how far the joint is open, in vw.
 * It closes on arrival, opens as the page scrolls away and can be pulled by hand.
 */
export function Hero({ t, rtl }: { t: T; rtl: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const arrival = useMotionValue(16);
  const pull = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const gap = useTransform(() => arrival.get() + pull.get() + scrollYProgress.get() * (still ? 0 : 26));
  const ax = useTransform(() => `${-gap.get()}vw`);
  const ay = useTransform(() => `${-gap.get() * SLOPE}vw`);
  const bx = useTransform(() => `${gap.get()}vw`);
  const by = useTransform(() => `${gap.get() * SLOPE}vw`);
  const side = rtl ? 1 : -1;
  const line1 = useTransform(() => `${side * -0.22 * gap.get()}vw`);
  const line2 = useTransform(() => `${side * 0.22 * gap.get()}vw`);

  useEffect(() => {
    if (still) { arrival.set(0); return; }
    const a = animate(arrival, 0, { duration: 1.25, delay: 0.15, ease: [0.7, 0, 0.12, 1] });
    return () => a.stop();
  }, [arrival, still]);

  const release = () => animate(pull, 0, { type: "spring", stiffness: 420, damping: 34 });

  return (
    <section ref={ref} className="relative overflow-clip bg-field">
      <div className="wrap relative flex min-h-[calc(100svh-4rem)] flex-col justify-between pb-8 pt-4 md:pb-10">
        <h1 className="t-hero contents">
          <motion.span className="relative block" style={{ x: line1 }}>{t.line1} </motion.span>
          <motion.span className="relative order-2 block self-end text-end whitespace-nowrap max-md:mt-[76vw] md:mt-auto md:pt-[20vw]" style={{ x: line2 }}>{t.line2}</motion.span>
        </h1>

        <motion.div
          role="img" aria-label={t.alt} title={t.drag}
          className="absolute left-1/2 top-[31%] z-10 w-[max(102vw,56rem)] cursor-grab touch-pan-y select-none active:cursor-grabbing md:top-[41%]"
          style={{ x: "-50%", y: "-50%" }}
          onPan={(_, i) => pull.set(Math.min(14, Math.abs(i.offset.x) / 26))}
          onPanEnd={release}
        >
          <div className="mirror relative aspect-[2600/1120]">
            {(["a", "b"] as const).map((p) => (
              <motion.img key={p} src={`/render/hero-${p}.webp`} srcSet={`/render/hero-${p}-s.webp 1300w, /render/hero-${p}.webp 2600w`} sizes="(min-width: 52rem) 102vw, 56rem"
                alt="" draggable={false} width={2600} height={1120} fetchPriority="high"
                className="pointer-events-none absolute inset-0 h-full w-full max-w-none" style={p === "a" ? { x: ax, y: ay } : { x: bx, y: by }} />
            ))}
          </div>
        </motion.div>

        <div className="relative z-20 order-3 mt-8 grid gap-6 max-md:mt-auto max-md:pt-10 md:mt-8 md:grid-cols-12 md:items-end">
          <p className="t-lead md:col-span-6">{t.lead}</p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <a href="#contact" className="btn">{t.primary}</a>
            <a href="#expertise" className="btn btn-line">{t.secondary}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
