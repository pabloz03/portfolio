import { notFound } from "next/navigation";
import Link from "next/link";
import { caseStudies } from "@/lib/portfolioData";
import { AnimatedMetrics } from "@/components/AnimatedMetrics";
import { ScrollReveal } from "@/components/ScrollReveal";
import { MaskedLines } from "@/components/MaskedLines";
import { PinnedHero } from "@/components/PinnedHero";
import { ScrubSteps } from "@/components/ScrubSteps";
import { ScrubText } from "@/components/ScrubText";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SyncDemo } from "@/components/SyncDemo";
import { Walkthrough } from "@/components/Walkthrough";
import { Footer } from "@/components/Footer";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — Pablo Rodriguez`,
    description: cs.hook.statement,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  const currentIndex = caseStudies.findIndex((c) => c.slug === slug);
  const nextCS = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <main className="bg-white">
      <ScrollProgress />
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <PinnedHero media={cs.media} tone="dark">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 h-full flex flex-col pt-24 lg:pt-0 lg:justify-center short:pt-20 land:!pt-12 land:justify-center">
          <div className="lg:max-w-[38vw] land:max-w-[40vw]">
            <ScrollReveal className="flex flex-wrap gap-2 mb-5 short:hidden land:hidden">
              {cs.tags.map((tag) => (
                <span key={tag} className="text-xs text-[#b3b3b3] px-3 py-1 rounded-full border border-white/25">
                  {tag}
                </span>
              ))}
            </ScrollReveal>
            <h1 className="font-display text-white leading-[0.95] text-6xl lg:text-[min(6vw,7rem)] short:text-5xl land:!text-5xl mb-4">
              <MaskedLines delay={0.06} lines={[{ text: cs.title }]} />
            </h1>
            <ScrollReveal delay={0.18}>
              <p className="font-sans text-[#a3a3a3] text-base lg:text-lg short:text-sm land:!text-sm">{cs.subtitle}</p>
            </ScrollReveal>
            <ScrollReveal delay={0.24}>
              <span className="font-display block mt-4 lg:mt-8 short:mt-3 text-3xl lg:text-5xl land:!text-3xl text-white">{cs.hook.metric}</span>
            </ScrollReveal>
          </div>
        </div>
      </PinnedHero>

      {/* ── HOOK STATEMENT ───────────────────────────────────────────── */}
      <section className="py-28 md:py-40 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrubText
            text={cs.hook.statement}
            className="font-display text-4xl md:text-6xl text-black leading-[1.1] max-w-5xl"
          />
        </div>
      </section>

      {cs.slug === "arrullo" && <SyncDemo />}

      {/* ── OVERVIEW STRIP ───────────────────────────────────────────── */}
      <section className="py-12 px-6 md:px-12 lg:px-24 border-b border-[#f5f5f5]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="font-sans text-xs tracking-[0.15em] text-[#666] uppercase mb-2">
              Role
            </p>
            <p className="font-sans text-sm text-black leading-relaxed">
              {cs.role}
            </p>
          </div>
          <div>
            <p className="font-sans text-xs tracking-[0.15em] text-[#666] uppercase mb-2">
              Timeline
            </p>
            <p className="font-sans text-sm text-black">{cs.timeline}</p>
          </div>
          <div>
            <p className="font-sans text-xs tracking-[0.15em] text-[#666] uppercase mb-2">
              Year
            </p>
            <p className="font-sans text-sm text-black">{cs.year}</p>
          </div>
          <div>
            <p className="font-sans text-xs tracking-[0.15em] text-[#666] uppercase mb-2">
              Team
            </p>
            <ul className="space-y-1">
              {cs.team.map((member) => (
                <li key={member} className="font-sans text-sm text-black">
                  {member}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── PROBLEM SPACE ────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal>
            <p className="font-sans text-xs tracking-[0.2em] text-[#999] uppercase mb-6">
              The Problem
            </p>
            <h2 className="font-display text-4xl text-black leading-tight mb-8">
              Why this mattered.
            </h2>
            <p className="font-sans text-[#666] leading-relaxed mb-6">
              {cs.problem.context}
            </p>
            <p className="font-sans text-black leading-relaxed font-medium">
              {cs.problem.insight}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <div className="bg-[#f5f5f5] rounded-2xl p-10">
              <p className="font-sans text-xs tracking-[0.2em] text-[#666] uppercase mb-4">
                Starting Baseline
              </p>
              <p className="font-display text-2xl md:text-3xl text-black leading-snug">
                {cs.problem.baseline}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── DISCOVERY ────────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-12">
            <p className="font-sans text-xs tracking-[0.2em] text-[#999] uppercase mb-4">
              Discovery
            </p>
            <h2 className="font-display text-4xl text-black leading-tight mb-6">
              What the research revealed.
            </h2>
            <p className="font-sans text-[#666] max-w-2xl leading-relaxed">
              {cs.discovery.research}
            </p>
          </ScrollReveal>

          <div className="space-y-8 mt-12">
            {cs.discovery.keyInsights.map((insight, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <div className="flex gap-8 items-start border-b border-black/10 pb-8">
                  <span className="font-display text-5xl text-[#999] leading-none flex-shrink-0 w-12">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="font-sans text-black text-lg leading-relaxed pt-2">
                    {insight}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTION ARCHITECTURE ────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-12">
            <p className="font-sans text-xs tracking-[0.2em] text-[#999] uppercase mb-4">
              Solution
            </p>
            <h2 className="font-display text-4xl text-black leading-tight mb-6">
              The architecture.
            </h2>
            <p className="font-sans text-[#666] max-w-2xl leading-relaxed">
              {cs.solution.approach}
            </p>
          </ScrollReveal>

          <ScrubSteps steps={cs.solution.architecture} />
        </div>
      </section>

      {/* ── DESIGN ITERATIONS ────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-black">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-12">
            <p className="font-sans text-xs tracking-[0.2em] text-[#999] uppercase mb-4">
              Design Process
            </p>
            <h2 className="font-display text-4xl text-white leading-tight mb-4">
              {cs.design.direction}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {cs.design.iterations.map((iter, i) => {
              const isFinal =
                iter.title.toLowerCase().includes("final") ||
                iter.title.toLowerCase().includes("v3") ||
                (i === cs.design.iterations.length - 1 &&
                  cs.design.iterations.length > 1);
              return (
                <ScrollReveal key={i} delay={i * 0.06}>
                  <div
                    className={`rounded-2xl p-8 h-full ${
                      isFinal
                        ? "bg-[#999]/10 border border-[#999]/30"
                        : "bg-white/5 border border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3
                        className={`font-display text-lg ${
                          isFinal ? "text-[#999]" : "text-white"
                        }`}
                      >
                        {iter.title}
                      </h3>
                      {isFinal && (
                        <span className="text-xs font-sans text-[#999] border border-[#999]/40 px-2 py-1 rounded-full">
                          Final
                        </span>
                      )}
                    </div>
                    <p className="font-sans text-[#a3a3a3] text-sm leading-relaxed">
                      {iter.rationale}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {cs.gallery && <Walkthrough shots={cs.gallery} />}

      {/* ── IMPLEMENTATION ───────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <ScrollReveal>
            <p className="font-sans text-xs tracking-[0.2em] text-[#999] uppercase mb-4">
              Specifications
            </p>
            <p className="font-sans text-black leading-relaxed">
              {cs.implementation.specs}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <p className="font-sans text-xs tracking-[0.2em] text-[#999] uppercase mb-4">
              Constraints &amp; Solutions
            </p>
            <p className="font-sans text-[#666] leading-relaxed">
              {cs.implementation.constraints}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── OUTCOMES ─────────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-12">
            <p className="font-sans text-xs tracking-[0.2em] text-[#999] uppercase mb-4">
              Outcomes
            </p>
            <h2 className="font-display text-4xl text-black leading-tight mb-6">
              What moved.
            </h2>
          </ScrollReveal>

          <AnimatedMetrics metrics={cs.outcomes.metrics} />

          <ScrollReveal delay={0.06} className="mt-12">
            <div className="bg-white rounded-2xl p-10 border border-[#f5f5f5]">
              <p className="font-sans text-xs tracking-[0.2em] text-[#999] uppercase mb-4">
                Impact
              </p>
              <p className="font-display text-2xl text-black leading-relaxed">
                {cs.outcomes.impact}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── NEXT PROJECT ─────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <p className="font-sans text-xs tracking-[0.2em] text-[#666] uppercase mb-8">
              Next Project
            </p>
            <Link
              href={`/case-study/${nextCS.slug}`}
              className="group flex flex-col md:flex-row md:items-center justify-between gap-6 border-t-2 border-black/10 pt-10 hover:border-[#999] transition-colors duration-300"
            >
              <div>
                <h3 className="font-display text-4xl md:text-5xl text-black group-hover:text-[#999] transition-colors duration-300 leading-tight">
                  {nextCS.title}
                </h3>
                <p className="font-sans text-[#666] mt-2">
                  {nextCS.subtitle}
                </p>
              </div>
              <div className="w-14 h-14 rounded-full border border-black/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#999] group-hover:border-[#999] transition-all duration-300">
                <ArrowUpRight className="w-5 h-5 text-black group-hover:text-white transition-colors duration-300" />
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
