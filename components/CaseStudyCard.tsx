"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import type { CaseStudy } from "@/lib/portfolioData";
import { ArrowUpRight } from "lucide-react";
import { Tilt } from "@/components/Tilt";
import { DeviceScene } from "@/components/Devices";

export function CaseStudyCard({ caseStudy, wide }: { caseStudy: CaseStudy; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 32, mass: 0.4 });
  const open = useTransform(smooth, (v) => (reduced ? 1 : Math.min(1, Math.max(0, (v - 0.25) / 0.7))));
  const scale = useTransform(open, [0, 1], [0.84, 1]);

  return (
    <Link href={`/case-study/${caseStudy.slug}`} className={`group block ${wide ? "md:col-span-2" : ""}`}>
      <Tilt max={wide ? 2 : 4} className="mb-6">
        <div
          ref={ref}
          className={`relative overflow-hidden rounded-3xl aspect-[4/3] ${wide ? "md:aspect-[21/9]" : ""} grid place-items-center`}
          style={{
            background: `radial-gradient(90% 70% at 50% 105%, color-mix(in srgb, ${caseStudy.media.accent} 38%, #eceef1) 0%, #eceef1 100%)`,
          }}
        >
          <motion.div className={`w-[80%] ${wide ? "md:w-[52%]" : ""}`} style={{ scale }}>
            <div className="transition-transform duration-300 ease-out group-hover:scale-[1.04]">
              <DeviceScene media={caseStudy.media} open={open} fit="card" />
            </div>
          </motion.div>
          <div className="absolute z-10 top-5 right-5 size-11 rounded-full bg-white grid place-items-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-[opacity,scale] duration-200 ease-out">
            <ArrowUpRight className="w-4 h-4 text-black" />
          </div>
        </div>
      </Tilt>

      <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3">
        {caseStudy.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-xs font-sans text-[#6b6b6b] tracking-[0.08em] uppercase">
            {tag}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 mb-2">
        <h3 className="font-display text-3xl text-black leading-tight">{caseStudy.title}</h3>
        <span className="font-display text-2xl text-[#333] whitespace-nowrap">{caseStudy.hook.metric}</span>
      </div>
      <p className="font-sans text-[#555] text-base leading-relaxed">{caseStudy.subtitle}</p>
    </Link>
  );
}
