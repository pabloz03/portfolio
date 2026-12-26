"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";

const COUNT = 72;
const W = 575;
const H = 1100;
const src = (i: number) => `/images/body/${String(i).padStart(2, "0")}.webp`;

/* Where the tape sits on the body in the first frames, as a fraction of the picture */
const TAPES = [
  { name: "Chest", value: "97.8 cm", side: 1, x: [0.7206, 0.7072, 0.6892, 0.6654, 0.6385, 0.6111], y: 0.307 },
  { name: "Waist", value: "82.4 cm", side: 1, x: [0.6886, 0.6771, 0.6614, 0.6425, 0.6208, 0.5978], y: 0.407 },
  { name: "Hips", value: "95.9 cm", side: -1, x: [0.4059, 0.3795, 0.3546, 0.3323, 0.3129, 0.2955], y: 0.4923 },
];

const CHAPTERS = [
  {
    from: 0,
    to: 0.3,
    still: 14,
    title: "Measure it.",
    color: "#ffffff",
    body: "Five tapes sit on the body itself. Tap one and slide to the number.",
    data: [],
  },
  {
    from: 0.44,
    to: 0.7,
    still: 44,
    title: "See the fat.",
    color: "#ff8a5f",
    body: "The scan report, painted by zone. A stronger color means more fat.",
    data: [
      ["Trunk", "6.1 kg"],
      ["Legs", "3.9 kg"],
      ["Arms", "1.3 kg"],
    ],
  },
  {
    from: 0.79,
    to: 1,
    still: 66,
    title: "See the muscle.",
    color: "#4fd093",
    body: "Same body, other layer. One view answers if the weight you lost was the right one.",
    data: [
      ["Trunk", "26.2 kg"],
      ["Legs", "17.3 kg"],
      ["Arms", "6.6 kg"],
    ],
  },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const FADE = 0.05;
const presence = (v: number, c: { from: number; to: number }) =>
  Math.min(c.from === 0 ? 1 : clamp((v - c.from) / FADE), c.to === 1 ? 1 : clamp((c.to - v) / FADE));

function Data({ rows }: { rows: string[][] }) {
  if (!rows.length) return null;
  return (
    <dl className="mt-5 short:mt-3 lg:mt-8 flex gap-6 lg:gap-8 text-white">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="font-sans text-sm text-[#a3a3a3]">{k}</dt>
          <dd className="font-display text-2xl lg:text-4xl whitespace-nowrap">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Chapter({ c, p }: { c: (typeof CHAPTERS)[number]; p: MotionValue<number> }) {
  const opacity = useTransform(p, (v) => presence(v, c));
  const y = useTransform(p, (v) => (v < c.from + FADE && c.from > 0 ? 1 - presence(v, c) : presence(v, c) - 1) * 40);
  const visibility = useTransform(opacity, (v) => (v < 0.02 ? "hidden" : "visible"));
  return (
    <motion.div style={{ opacity, y, visibility }} className="absolute inset-x-0 top-0 lg:top-1/2">
      <div className="lg:-translate-y-1/2">
        <h2 className="font-display text-5xl short:text-4xl lg:text-6xl xl:text-7xl leading-none mb-3 lg:mb-5" style={{ color: c.color }}>
          {c.title}
        </h2>
        <p className="font-sans text-[#c4c4c4] text-base lg:text-xl leading-relaxed max-w-md">{c.body}</p>
        <Data rows={c.data} />
      </div>
    </motion.div>
  );
}

function Tape({ t, i, p }: { t: (typeof TAPES)[number]; i: number; p: MotionValue<number> }) {
  const left = useTransform(p, (v) => {
    const f = clamp((v * (COUNT - 1)) / 20) * (t.x.length - 1);
    const a = Math.floor(f);
    const b = Math.min(a + 1, t.x.length - 1);
    return `${(t.x[a] + (t.x[b] - t.x[a]) * (f - a)) * 100}%`;
  });
  const grow = useTransform(p, (v) => clamp((v - 0.015 - i * 0.035) / 0.05) * clamp((0.26 - v) / 0.03));
  const right = t.side > 0;
  return (
    <motion.div className="absolute h-0 w-0" style={{ left, top: `${t.y * 100}%` }}>
      <motion.span
        className={`absolute top-0 h-px w-14 short:!w-10 land:!w-12 sm:w-24 bg-white/70 ${right ? "left-0 origin-left" : "right-0 origin-right"}`}
        style={{ scaleX: grow }}
      />
      <motion.span
        className={`absolute -translate-y-1/2 ${i === 0 ? "short:-translate-y-[78%] land:-translate-y-[78%]" : ""} whitespace-nowrap text-white ${right ? "left-16 short:!left-[46px] land:!left-[54px] sm:left-28" : "right-16 short:!right-[46px] land:!right-[54px] sm:right-28 text-right"}`}
        style={{ opacity: grow }}
      >
        <span className="block short:text-[11px] short:leading-3 land:!text-[11px] land:leading-3 font-sans text-xs sm:text-sm text-[#a3a3a3]">{t.name}</span>
        <span className="block font-display text-xl sm:text-3xl short:!text-base short:!leading-4 land:!text-base land:!leading-4 leading-tight">
          {t.value}
        </span>
      </motion.span>
    </motion.div>
  );
}

function Stills() {
  return (
    <section data-dark className="hidden motion-reduce:block bg-black px-6 md:px-12 lg:px-24 py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {CHAPTERS.map((c) => (
          <div key={c.title}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(c.still)} alt="" width={W} height={H} loading="lazy" className="h-[60vh] w-auto mx-auto mb-8" />
            <h2 className="font-display text-5xl leading-none mb-3" style={{ color: c.color }}>
              {c.title}
            </h2>
            <p className="font-sans text-[#c4c4c4] leading-relaxed">{c.body}</p>
            <Data rows={c.data} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* The 3D body from the app, played as an image sequence by the scroll */
export function BodyTurn() {
  const ref = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frames = useRef<(HTMLImageElement | undefined)[]>([]);
  const last = useRef(-1);
  const [near, setNear] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 180, damping: 36, mass: 0.4, skipInitialAnimation: true });

  const draw = (v: number) => {
    const want = Math.round(clamp(v) * (COUNT - 1));
    let best = -1;
    for (let d = 0; d < COUNT && best < 0; d++) {
      if (frames.current[want - d]) best = want - d;
      else if (frames.current[want + d]) best = want + d;
    }
    const ctx = canvas.current?.getContext("2d");
    if (best < 0 || best === last.current || !ctx) return;
    last.current = best;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(frames.current[best]!, 0, 0, W, H);
    setDrawn(true);
  };
  useMotionValueEvent(p, "change", draw);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "120% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (!near || reduced) return;
    let live = true;
    /* Every 8th frame first, so a fast scroll already has a turn to show */
    const order = [...Array(COUNT).keys()].sort((a, b) => Number(a % 8 > 0) - Number(b % 8 > 0) || a - b);
    const next = async (): Promise<void> => {
      const i = order.shift();
      if (i === undefined || !live) return;
      const img = new Image();
      img.src = src(i);
      try {
        await img.decode();
        if (!live) return;
        frames.current[i] = img;
        last.current = -1;
        draw(p.get());
      } catch {}
      return next();
    };
    for (let k = 0; k < 6; k++) next();
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [near, reduced]);

  return (
    <>
      <Stills />
      <section ref={ref} data-dark aria-label="The 3D body" className="relative h-[460svh] bg-black motion-reduce:hidden">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="relative max-w-7xl mx-auto h-full px-6 md:px-12 lg:px-24">
            <div
              role="img"
              aria-label="A 3D body that turns: first with tape measures, then colored by fat, then by muscle"
              className="absolute aspect-[575/1100] left-1/2 -translate-x-1/2 top-[72px] h-[56svh] short:h-[48svh] lg:left-[68%] lg:top-[8svh] lg:h-[86svh] land:!left-[72%] land:!top-[52px] land:!h-[calc(100svh-56px)]"
            >
              {!drawn && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src(0)} alt="" loading="lazy" width={W} height={H} className="absolute inset-0 size-full" />
              )}
              <canvas ref={canvas} width={W} height={H} className="absolute inset-0 size-full" />
              {TAPES.map((t, i) => (
                <Tape key={t.name} t={t} i={i} p={p} />
              ))}
            </div>
            <div className="absolute inset-x-6 md:inset-x-12 top-[calc(56svh+88px)] short:top-[calc(48svh+80px)] bottom-0 lg:inset-x-auto lg:left-24 lg:w-[30%] xl:w-[40%] lg:top-0 land:!top-0 land:!w-[46%] land:!left-12 land:[&>div]:!top-1/2">
              {CHAPTERS.map((c) => (
                <Chapter key={c.title} c={c} p={p} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
