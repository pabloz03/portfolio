"use client";
import { motion } from "framer-motion";
import { slideInUp, fadeIn } from "@/lib/animations";
import { MaskedLines } from "@/components/MaskedLines";
import { PinnedHero } from "@/components/PinnedHero";
import { caseStudies, type ProjectMedia } from "@/lib/portfolioData";
import { ArrowDown } from "lucide-react";

const bySlug = (slug: string) => caseStudies.find((c) => c.slug === slug)!;
const [guro, eyefly, nova, safeguard, arrullo] = ["guro-box", "eyefly-analytics", "nova-crm", "safeguard-pay", "arrullo"].map(bySlug);

const media: ProjectMedia = {
  accent: "#9aa7bd",
  desktop: [guro, eyefly, nova, safeguard].map((c) => ({ ...c.media.desktop![0], ratio: 0.625 })),
  phones: [guro, eyefly, nova, arrullo].map((c) => c.media.phones![0]),
};
const labels = [guro.title, eyefly.title, nova.title, `${safeguard.title} · ${arrullo.title}`];

export function Hero() {
  return (
    <PinnedHero
      media={media}
      tone="light"
      labels={labels}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-24 lg:pt-28 short:pt-20 land:!pt-[72px] h-full">
        <motion.div initial="hidden" animate="visible" className="lg:max-w-[44vw] land:max-w-[44vw]">
          {/* Status */}
          <motion.div variants={fadeIn} custom={0} className="flex items-center gap-3 mb-5 lg:mb-6 land:hidden">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-sans font-light text-[#666] tracking-[0.12em] sm:tracking-[0.2em] uppercase">
              Leading mobile design at Banrural
            </span>
          </motion.div>

          {/* Label */}
          <motion.p
            variants={slideInUp}
            custom={0.05}
            className="text-xs font-sans font-light text-[#6b6b6b] tracking-[0.18em] uppercase mb-4 lg:mb-6 short:hidden land:hidden"
          >
            Pablo Rodriguez · Product Design Lead · Guatemala City
          </motion.p>

          {/* Headline — Bebas Neue, massive */}
          <h1 className="font-display text-[17vw] sm:text-[14vw] md:text-[10vw] lg:text-[min(9vw,12.8vh)] text-black leading-[0.92] tracking-tight mb-5 md:mb-10 land:!mb-3 land:!text-[13svh]">
            <MaskedLines
              delay={0.05}
              lines={[
                { text: "I lead" },
                { text: "the design", className: "text-[#c4c4c4]" },
                { text: "of banking" },
                { text: "products." },
              ]}
            />
          </h1>

          {/* Subhead — DM Sans light */}
          <motion.p
            variants={slideInUp}
            custom={0.3}
            className="text-sm md:text-base lg:text-lg font-sans font-light text-[#666] max-w-md leading-relaxed mb-6 md:mb-12 lg:mb-8 land:!mb-3 land:!text-xs tracking-wide"
          >
            I run a team of six designers and founded Aurora, the design system
            behind five areas of the bank. I still design, prototype and code.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={slideInUp}
            custom={0.36} className="flex flex-row gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 px-4 min-[375px]:px-6 md:px-8 py-3.5 md:py-4 land:!py-3.5 whitespace-nowrap bg-black text-white font-sans font-light text-xs tracking-[0.12em] sm:tracking-[0.2em] uppercase hover:bg-[#333] transition-all duration-300"
            >
              View Work
              <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-3 px-4 min-[375px]:px-6 md:px-8 py-3.5 md:py-4 land:!py-3.5 whitespace-nowrap border border-black text-black font-sans font-light text-xs tracking-[0.12em] sm:tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300"
            >
              About Me
            </a>
          </motion.div>
        </motion.div>
      </div>
    </PinnedHero>
  );
}
