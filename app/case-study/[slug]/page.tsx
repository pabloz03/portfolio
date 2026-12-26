import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/portfolioData";
import { AnimatedMetrics } from "@/components/AnimatedMetrics";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HeroLines } from "@/components/HeroLines";
import { PinnedHero } from "@/components/PinnedHero";
import { ScrubSteps } from "@/components/ScrubSteps";
import { ScrubText } from "@/components/ScrubText";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CloserLook } from "@/components/CloserLook";
import { NextProject } from "@/components/NextProject";
import { TokenDemo } from "@/components/TokenDemo";
import { SyncDemo } from "@/components/SyncDemo";
import { Walkthrough } from "@/components/Walkthrough";
import { BodyTurn } from "@/components/BodyTurn";
import { PlateScan } from "@/components/PlateScan";
import { CaseNav } from "@/components/CaseNav";
import { ExpandPanel } from "@/components/ExpandPanel";
import { Footer } from "@/components/Footer";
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
    alternates: { canonical: `/case-study/${cs.slug}` },
    openGraph: {
      title: `${cs.title} — Pablo Rodriguez`,
      description: cs.hook.statement,
      type: "article",
      url: `/case-study/${cs.slug}`,
      images: [{ url: `/og/${cs.slug}.jpg`, width: 1200, height: 630, alt: `${cs.title}, case study` }],
    },
    twitter: { card: "summary_large_image" },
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
      <CaseNav />
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <PinnedHero media={cs.media} tone="dark">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 h-full flex flex-col pt-24 lg:pt-0 lg:justify-center short:pt-20 land:!pt-12 land:justify-center">
          <div className="lg:max-w-[38vw] land:max-w-[40vw]">
            <div className="rise flex flex-wrap gap-2 mb-5 short:hidden land:hidden">
              {cs.tags.map((tag) => (
                <span key={tag} className="text-xs text-[#b3b3b3] px-3 py-1 rounded-full border border-white/25">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="font-display text-white leading-[0.95] text-6xl lg:text-[min(6vw,7rem)] short:text-5xl land:!text-5xl mb-4">
              <HeroLines delay={0.06} lines={[{ text: cs.title }]} />
            </h1>
            <div className="rise" style={{ "--d": "0.18s" } as React.CSSProperties}>
              <p className="font-sans text-[#a3a3a3] text-base lg:text-lg short:text-sm land:!text-sm">{cs.subtitle}</p>
            </div>
            <div className="rise" style={{ "--d": "0.24s" } as React.CSSProperties}>
              <span className="font-display block mt-4 lg:mt-8 short:mt-3 text-3xl lg:text-5xl land:!text-3xl text-white">{cs.hook.metric}</span>
            </div>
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
      {cs.slug === "aurora" && <TokenDemo />}
      {cs.slug === "cuerpo" && <BodyTurn />}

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
      <section id="problem" className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal>
            <p className="font-sans text-xs tracking-[0.2em] text-[#6b6b6b] uppercase mb-6">
              The Problem
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-black leading-none mb-8">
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
            <p className="font-sans text-xs tracking-[0.2em] text-[#6b6b6b] uppercase mb-4">
              Discovery
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-black leading-none mb-6">
              What I learned.
            </h2>
            <p className="font-sans text-[#666] max-w-2xl leading-relaxed">
              {cs.discovery.research}
            </p>
          </ScrollReveal>

          <div className="space-y-8 mt-12">
            {cs.discovery.keyInsights.map((insight, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <div className="flex gap-8 items-start border-b border-black/10 pb-8">
                  <span aria-hidden="true" className="font-display text-5xl text-[#757575] leading-none flex-shrink-0 w-12">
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
      <section id="solution" className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-12">
            <p className="font-sans text-xs tracking-[0.2em] text-[#6b6b6b] uppercase mb-4">
              Solution
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-black leading-none mb-6">
              How it works.
            </h2>
            <p className="font-sans text-[#666] max-w-2xl leading-relaxed">
              {cs.solution.approach}
            </p>
          </ScrollReveal>

          <ScrubSteps steps={cs.solution.architecture} />
        </div>
      </section>

      {cs.slug === "cuerpo" && <PlateScan />}

      {/* ── DESIGN ITERATIONS ────────────────────────────────────────── */}
      <ExpandPanel id="design">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-12">
            <p className="font-sans text-xs tracking-[0.2em] text-[#999] uppercase mb-4">
              Design Process
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-white leading-none mb-4">
              {cs.design.direction}
            </h2>
          </ScrollReveal>

          <div className={`grid grid-cols-1 gap-6 mt-12 ${cs.design.iterations.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {cs.design.iterations.map((iter, i) => {
              const isFinal =
                iter.title.toLowerCase().includes("final") ||
                iter.title.toLowerCase().includes("v3") ||
                (/\d/.test(iter.title) &&
                  i === cs.design.iterations.length - 1 &&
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
                        className={`font-display text-2xl ${
                          isFinal ? "text-[#f9c98a]" : "text-white"
                        }`}
                      >
                        {iter.title.replace(" (Final)", "")}
                      </h3>
                      {isFinal && (
                        <span className="text-xs font-sans text-[#d0d0d0] border border-[#999]/60 px-2 py-1 rounded-full">
                          Final
                        </span>
                      )}
                    </div>
                    <p className="font-sans text-[#bdbdbd] text-base leading-relaxed">
                      {iter.rationale}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </ExpandPanel>

      {cs.gallery && <Walkthrough shots={cs.gallery} />}
      {cs.details && <CloserLook details={cs.details} />}

      {/* ── IMPLEMENTATION ───────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <ScrollReveal>
            <p className="font-sans text-xs tracking-[0.2em] text-[#6b6b6b] uppercase mb-4">
              Specifications
            </p>
            <p className="font-sans text-black leading-relaxed">
              {cs.implementation.specs}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <p className="font-sans text-xs tracking-[0.2em] text-[#6b6b6b] uppercase mb-4">
              Constraints &amp; Solutions
            </p>
            <p className="font-sans text-[#666] leading-relaxed">
              {cs.implementation.constraints}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── OUTCOMES ─────────────────────────────────────────────────── */}
      <section id="results" className="py-24 px-6 md:px-12 lg:px-24 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-12">
            <p className="font-sans text-xs tracking-[0.2em] text-[#6b6b6b] uppercase mb-4">
              Outcomes
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-black leading-none mb-6">
              What changed.
            </h2>
          </ScrollReveal>

          <AnimatedMetrics metrics={cs.outcomes.metrics} />

          <ScrollReveal delay={0.06} className="mt-12">
            <div className="bg-white rounded-2xl p-10 border border-[#f5f5f5]">
              <p className="font-sans text-xs tracking-[0.2em] text-[#6b6b6b] uppercase mb-4">
                Impact
              </p>
              <p className="font-display text-2xl text-black leading-relaxed">
                {cs.outcomes.impact}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <NextProject
        project={{ slug: nextCS.slug, title: nextCS.title, subtitle: nextCS.subtitle, media: nextCS.media }}
      />

      <Footer />
    </main>
  );
}
