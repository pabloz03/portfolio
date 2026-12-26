"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import type { Detail } from "@/lib/portfolioData";
import { ScrollReveal } from "@/components/ScrollReveal";

function Shot({ detail, wide }: { detail: Detail; wide: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], reduced ? [1, 1] : [1.14, 1]);
  /* The wide shot opens from a smaller card, up to the full column */
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start 0.95", "center 0.6"] });
  const clipPath = useTransform(enter, (v) => {
    const k = reduced || !wide ? 0 : 1 - v;
    return `inset(${k * 9}% ${k * 13}% round 24px)`;
  });
  return (
    <figure className={wide ? "md:col-span-2" : ""}>
      <motion.div ref={ref} style={{ clipPath }} className="overflow-hidden rounded-3xl bg-[#e9ebf0] aspect-[3/2]">
        <motion.div style={{ scale }} className="relative h-full">
          <Image
            src={detail.src}
            alt={detail.alt}
            fill
            sizes={wide ? "(min-width: 768px) 84vw, 90vw" : "(min-width: 768px) 42vw, 90vw"}
            className="object-cover"
          />
        </motion.div>
      </motion.div>
      <figcaption className="mt-5 max-w-xl">
        <span className="font-display text-2xl text-black block mb-1">{detail.title}</span>
        <span className="font-sans text-[#555] leading-relaxed">{detail.body}</span>
      </figcaption>
    </figure>
  );
}

export function CloserLook({ details }: { details: Detail[] }) {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="mb-12">
          <h2 className="font-display text-5xl md:text-7xl text-black leading-none">A closer look.</h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
          {details.map((d, i) => (
            <Shot key={d.src} detail={d} wide={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
