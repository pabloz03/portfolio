"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({ children, i, n, p, dim }: { dim: number; children: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, Math.min(1, (i + 3) / n)], [dim, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/* Words light up as the reader scrolls */
/* Unread words keep AA contrast: 0.46 for large text, 0.56 for body text */
export function ScrubText({ text, className, dim = 0.46 }: { text: string; className?: string; dim?: number }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const p = useTransform(scrollYProgress, (v) => (reduced ? 1 : v));
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} dim={dim} i={i} n={words.length} p={p}>
          {w}
        </Word>
      ))}
    </p>
  );
}
