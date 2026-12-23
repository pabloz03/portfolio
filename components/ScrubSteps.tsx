"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Step({ text, i, n, p }: { text: string; i: number; n: number; p: MotionValue<number> }) {
  const at = n > 1 ? i / (n - 1) : 0;
  const on = useTransform(p, [at - 0.08, at], [0, 1]);
  const opacity = useTransform(on, [0, 1], [0.56, 1]);
  const x = useTransform(on, [0, 1], [16, 0]);
  const scale = useTransform(on, [0, 1], [0.7, 1]);
  return (
    <li className="relative flex gap-8 items-start pb-12 last:pb-0">
      <motion.span
        style={{ scale }}
        className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-black text-white font-sans text-sm font-medium"
      >
        {i + 1}
      </motion.span>
      <motion.p style={{ opacity, x }} className="font-sans text-black text-lg leading-relaxed pt-1.5 max-w-3xl">
        {text}
      </motion.p>
    </li>
  );
}

export function ScrubSteps({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.65"] });
  const p = useTransform(scrollYProgress, (v) => (reduced ? 1 : v));
  return (
    <ol ref={ref} className="relative mt-12">
      <span aria-hidden="true" className="absolute left-[19px] top-5 bottom-8 w-px bg-[#d9d9d9]" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: p }}
        className="absolute left-[19px] top-5 bottom-8 w-px origin-top bg-black"
      />
      {steps.map((s, i) => (
        <Step key={i} text={s} i={i} n={steps.length} p={p} />
      ))}
    </ol>
  );
}
