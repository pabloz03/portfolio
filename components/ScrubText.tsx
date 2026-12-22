"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({ children, i, n, p }: { children: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, Math.min(1, (i + 3) / n)], [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/* Words light up as the reader scrolls */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const p = useTransform(scrollYProgress, (v) => (reduced ? 1 : v));
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} i={i} n={words.length} p={p}>
          {w}
        </Word>
      ))}
    </p>
  );
}
