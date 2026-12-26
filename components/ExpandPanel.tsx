"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/* A dark card that opens to full width as it reaches the reader */
export function ExpandPanel({ id, children }: { id?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.3"] });
  const clipPath = useTransform(scrollYProgress, (v) => {
    const k = reduced ? 0 : 1 - v * v * (3 - 2 * v);
    return `inset(${k * 40}px ${k * 5}% 0px round ${k * 40}px)`;
  });
  return (
    <section ref={ref} id={id} data-dark>
      <motion.div style={{ clipPath }} className="bg-black py-24 px-6 md:px-12 lg:px-24">
        {children}
      </motion.div>
    </section>
  );
}
