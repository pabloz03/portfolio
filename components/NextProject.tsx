"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DeviceScene } from "@/components/Devices";
import type { CaseStudy } from "@/lib/portfolioData";

export function NextProject({ project }: { project: Pick<CaseStudy, "slug" | "title" | "subtitle" | "media"> }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 0.9"] });
  const open = useTransform(scrollYProgress, (v) => (reduced ? 1 : Math.min(1, Math.max(0, (v - 0.3) / 0.6))));
  const y = useTransform(open, (v) => (1 - v) * 40);

  return (
    <section
      ref={ref}
      className="px-6 md:px-12 lg:px-24"
      style={{
        background: `radial-gradient(60% 90% at 75% 100%, color-mix(in srgb, ${project.media.accent} 34%, #eceef1), #eceef1)`,
      }}
    >
      <Link
        href={`/case-study/${project.slug}`}
        className="group max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-20"
      >
        <div>
          <p className="font-sans text-sm text-[#555] mb-4">Next project</p>
          <h2 className="font-display text-5xl md:text-7xl text-black leading-none mb-4">{project.title}</h2>
          <p className="font-sans text-[#444] text-lg max-w-md mb-8">{project.subtitle}</p>
          <span className="inline-grid place-items-center size-14 rounded-full bg-black text-white transition-transform duration-200 ease-out group-hover:scale-110">
            <ArrowUpRight className="size-5" />
          </span>
        </div>
        <motion.div style={{ y }}>
          <DeviceScene media={project.media} open={open} fit="card" />
        </motion.div>
      </Link>
    </section>
  );
}
