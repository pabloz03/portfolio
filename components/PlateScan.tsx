"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { EASE_IN_OUT, EASE_OUT, SPRING } from "@/lib/animations";

/* Values for the portion in the photo. x and y place the dot on the picture */
const FOODS = [
  { name: "Grilled chicken", g: 120, k: 198, p: 37.2, c: 0, f: 4.3, x: 41, y: 55 },
  { name: "White rice", g: 160, k: 208, p: 4.3, c: 45, f: 0.5, x: 60, y: 35 },
  { name: "Black beans", g: 80, k: 106, p: 7.1, c: 19, f: 0.4, x: 69, y: 50 },
  { name: "Carrot", g: 50, k: 18, p: 0.4, c: 4.1, f: 0.1, x: 65, y: 64 },
];
const MACROS = [
  { key: "p", label: "Protein", bg: "#fbe3dc", ink: "#9c3a22" },
  { key: "c", label: "Carbs", bg: "#f9edcd", ink: "#76540b" },
  { key: "f", label: "Fat", bg: "#dcefe2", ink: "#1a6641" },
] as const;

function Num({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    const run = animate(shown.current, value, {
      duration: reduced ? 0 : 0.35,
      ease: EASE_OUT,
      onUpdate: (v) => {
        shown.current = v;
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => run.stop();
  }, [value, reduced]);
  return <span ref={ref} className="tabular-nums">0</span>;
}

/* The camera flow of the app: a scan pass, one dot per food, and portions the visitor can change */
export function PlateScan() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduced = useReducedMotion();
  const [found, setFound] = useState(0);
  const [portions, setPortions] = useState(FOODS.map(() => 1));

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      const id = setTimeout(() => setFound(FOODS.length), 0);
      return () => clearTimeout(id);
    }
    const ids = FOODS.map((_, i) => setTimeout(() => setFound(i + 1), 850 + i * 240));
    return () => ids.forEach(clearTimeout);
  }, [inView, reduced]);

  const total = (key: "k" | "p" | "c" | "f") => FOODS.reduce((a, food, i) => a + (i < found ? food[key] * portions[i] : 0), 0);
  const change = (i: number, d: number) => setPortions((v) => v.map((x, j) => (j === i ? Math.min(3, Math.max(0, x + d)) : x)));

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#efe9df]">
      <div ref={ref} className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <motion.div
          initial={{ scale: 1 }}
          animate={inView && !reduced ? { scale: [1, 0.97, 1] } : undefined}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="relative aspect-square overflow-hidden rounded-3xl"
        >
          <Image src="/images/screens/contour-dish.webp" alt="A plate with chicken, rice, black beans and carrot" fill sizes="(min-width: 1024px) 42vw, 90vw" className="object-cover" />
          {inView && !reduced && (
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-0 h-1/3 border-b-2 border-white bg-gradient-to-b from-transparent to-white/45"
              initial={{ top: "-34%" }}
              animate={{ top: "100%" }}
              transition={{ duration: 1.1, ease: EASE_IN_OUT, delay: 0.2 }}
            />
          )}
          {FOODS.map((food, i) => (
            <motion.span
              key={food.name}
              aria-hidden="true"
              initial={false}
              animate={i < found ? { scale: 1, opacity: portions[i] ? 1 : 0.4 } : { scale: 0, opacity: 0 }}
              transition={SPRING}
              style={{ left: `${food.x}%`, top: `${food.y}%` }}
              className="absolute -ml-4 -mt-4 grid size-8 place-items-center rounded-full bg-white font-sans text-sm font-bold text-black shadow-lg"
            >
              {i + 1}
            </motion.span>
          ))}
        </motion.div>

        <div>
          <h2 className="font-display text-5xl md:text-6xl text-black leading-none mb-4">
            One photo.
            <br />
            Four foods. A total.
          </h2>
          <p className="font-sans text-[#57503f] leading-relaxed max-w-md mb-8">
            Claude makes the first draft. You correct the portions. Try it with the buttons.
          </p>

          <div className="flex items-end gap-6 mb-6">
            <p className="font-display text-7xl md:text-8xl leading-[0.85] text-black min-w-[2.1ch]">
              <Num value={total("k")} />
            </p>
            <p className="font-sans text-[#57503f]">calories</p>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-6">
            {MACROS.map((m) => (
              <div key={m.key} className="rounded-2xl px-4 py-3" style={{ background: m.bg, color: m.ink }}>
                <p className="font-sans text-sm">{m.label}</p>
                <p className="font-display text-3xl text-black"><Num value={total(m.key)} /> g</p>
              </div>
            ))}
          </div>

          <ul>
            {FOODS.map((food, i) => (
              <motion.li
                key={food.name}
                initial={false}
                animate={i < found ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
                transition={{ x: SPRING, opacity: { duration: 0.25, ease: EASE_OUT } }}
                className="flex items-center gap-4 border-t border-black/10 py-2"
              >
                <span className="w-4 font-sans text-sm text-[#57503f]">{i + 1}</span>
                <span className="flex-1 font-sans text-black leading-tight">
                  {food.name}
                  <span className="block text-sm text-[#57503f] tabular-nums">{Math.round(food.g * portions[i])} g</span>
                </span>
                {([[-0.5, Minus, "Less"], [0.5, Plus, "More"]] as const).map(([d, Icon, word]) => (
                  <motion.button
                    key={word}
                    type="button"
                    disabled={i >= found || (d < 0 ? portions[i] <= 0 : portions[i] >= 3)}
                    onClick={() => change(i, d)}
                    whileTap={{ scale: 0.88, transition: { duration: 0.08 } }}
                    transition={SPRING}
                    aria-label={`${word} ${food.name.toLowerCase()}`}
                    className="grid size-11 place-items-center rounded-full bg-white text-black disabled:opacity-40"
                  >
                    <Icon className="size-4" />
                  </motion.button>
                ))}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
