import { Hero } from "@/components/Hero";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { MaskedLines } from "@/components/MaskedLines";
import { ScrubText } from "@/components/ScrubText";
import { CountUp } from "@/components/CountUp";
import { caseStudies } from "@/lib/portfolioData";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "I ask people to walk me through the last time they did the task. Real events tell me more than opinions, and the data tells me how often they happen.",
  },
  {
    number: "02",
    title: "Prototype",
    description:
      "I build working prototypes in code with Claude and Cursor. Stakeholders and developers try the real interaction before anyone commits to it.",
  },
  {
    number: "03",
    title: "Scale",
    description:
      "What works becomes a pattern in the system: documented, accessible and reviewed. The next designer on the team starts from there.",
  },
];

const skills = [
  "Design Leadership",
  "Design Systems",
  "Design Ops",
  "Mobile Banking",
  "UX Research",
  "Prototyping in Code",
  "Accessibility (WCAG)",
  "0→1 Products",
];

export default function Home() {
  const featured = caseStudies.filter((c) => c.featured);
  const rest = caseStudies.filter((c) => !c.featured);
  const ordered = [...featured, ...rest];

  return (
    <main>
      <Hero />

      {/* ── WORK ─────────────────────────────────────────────────────── */}
      <section id="work" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-16">
            <p className="text-xs font-sans text-[#6b6b6b] tracking-[0.18em] uppercase mb-6">
              Selected Work
            </p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-black leading-tight">
              <MaskedLines
                lines={[{ text: "Nine projects." }, { text: "What changed, and why.", className: "text-[#8a8a8a]" }]}
              />
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {ordered.map((cs, i) => (
              <CaseStudyCard key={cs.id} caseStudy={cs} wide={i === 0 && ordered.length % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────────────────── */}
      <section id="process" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-16">
            <p className="text-xs font-sans text-[#6b6b6b] tracking-[0.18em] uppercase mb-6">
              How I Work
            </p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-black leading-tight">
              <MaskedLines lines={[{ text: "Ask. Build." }, { text: "Make it last." }]} />
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-black">
            {processSteps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 0.06}>
                <div className={`pt-10 pb-10 ${i < processSteps.length - 1 ? "border-b md:border-b-0 border-[#e0e0e0]" : ""} ${i < 2 ? "md:border-r md:border-[#e0e0e0] md:pr-10" : ""} ${i > 0 ? "md:pl-10" : ""}`}>
                  <span aria-hidden="true" className="font-display text-7xl text-[#8a8a8a] block mb-6">
                    {step.number}
                  </span>
                  <h3 className="font-display text-3xl text-black mb-4">
                    {step.title}
                  </h3>
                  <p className="font-sans text-[#666] leading-relaxed text-base">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <ScrollReveal>
              <p className="text-xs font-sans text-[#6b6b6b] tracking-[0.18em] uppercase mb-6">
                About
              </p>
              <h2 className="font-display text-5xl md:text-6xl text-black leading-tight mb-8">
                I lead, and I still build.
              </h2>
              <ScrubText text={SITE_CONFIG.bio} dim={0.56} className="font-sans text-xl md:text-2xl text-black leading-relaxed mb-6" />
              <p className="font-sans text-[#666] leading-relaxed mb-4 text-base">
                My week goes from design reviews and mentoring to flows and prototypes.
                Outside the bank I build my own products: the app for my CrossFit gym,
                a sleep tracker for my family, and a body and meal tracker for myself.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center min-h-11 font-sans text-base text-black underline underline-offset-4 decoration-1 hover:decoration-2 mb-10"
              >
                Experience and background
              </Link>

              <div className="flex items-center gap-4 min-[375px]:gap-8 border-t border-[#e0e0e0] pt-8">
                <div>
                  <span className="font-display text-4xl min-[375px]:text-5xl text-black block"><CountUp value={10} suffix="+" /></span>
                  <span className="font-sans text-xs text-[#6b6b6b] tracking-[0.08em] sm:tracking-[0.2em] uppercase">Years</span>
                </div>
                <div className="w-px h-12 bg-[#e0e0e0]" />
                <div>
                  <span className="font-display text-4xl min-[375px]:text-5xl text-black block"><CountUp value={150} suffix="+" /></span>
                  <span className="font-sans text-xs text-[#6b6b6b] tracking-[0.08em] sm:tracking-[0.2em] uppercase">Components</span>
                </div>
                <div className="w-px h-12 bg-[#e0e0e0]" />
                <div>
                  <span className="font-display text-4xl min-[375px]:text-5xl text-black block"><CountUp value={6} /></span>
                  <span className="font-sans text-xs text-[#6b6b6b] tracking-[0.08em] sm:tracking-[0.2em] uppercase">Designers</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.06}>
              <div className="space-y-8">
                <div>
                  <h3 className="font-sans text-xs tracking-[0.18em] text-[#6b6b6b] uppercase mb-5 border-b border-[#e0e0e0] pb-3">
                    Expertise
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-sans text-xs text-black px-3 py-1.5 border border-[#e0e0e0] hover:bg-black hover:text-white hover:border-black transition-all duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-sans text-xs tracking-[0.18em] text-[#6b6b6b] uppercase mb-5 border-b border-[#e0e0e0] pb-3">
                    Tools
                  </h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {["Figma", "FigJam", "Claude Code", "Cursor", "React", "Supabase", "Pendo"].map((tool) => (
                      <span key={tool} className="font-sans text-sm text-[#6b6b6b]">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
