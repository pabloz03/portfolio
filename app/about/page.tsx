import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About — Pablo Rodriguez",
  description: "Ten years in product design. I lead mobile banking design at Banrural and founded the Aurora design system.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Pablo Rodriguez",
    description: "I lead mobile banking design at Banrural and founded the Aurora design system.",
    url: "/about",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "Pablo Rodriguez, Product Design Lead" }],
  },
};

const skills = [
  { name: "Design Leadership", desc: "I lead six designers: reviews, mentoring, priorities, and alignment with product and engineering." },
  { name: "Design Systems", desc: "Aurora: 150+ components on semantic tokens, in use across five business areas." },
  { name: "Design Ops", desc: "Approval flow, quality criteria, pattern documentation and team rituals that do not depend on me." },
  { name: "UX Research", desc: "Interviews about real, recent events, usability tests and product analytics." },
  { name: "Prototyping in Code", desc: "Working prototypes in React and HTML with Claude and Cursor, before the final design in Figma." },
  { name: "Accessibility", desc: "WCAG 2.1 as part of every design review, not as a final check." },
];

const experience = [
  {
    year: "Feb 2025 – Present",
    title: "Product Design Lead",
    company: "Banrural · Guatemala",
    desc: "I lead UX for the mobile banking app with a team of six designers. I founded Aurora, the bank's design system, and I run the Design Ops program: approvals, quality, documentation and team culture.",
  },
  {
    year: "Mar 2024 – Feb 2025",
    title: "Lead UX/UI and Product Designer",
    company: "Eyefly Technologies · Remote",
    desc: "I led the product from research to launch, including the analytics dashboard that real estate sales teams use to decide which units to push.",
  },
  {
    year: "Apr 2024 – Jan 2025",
    title: "UX/UI Lead Consultant",
    company: "SafeGuard Global, via Cognits · Freelance",
    desc: "I led the design of the Safeguard Pay site, from discovery to launch.",
  },
  {
    year: "Nov 2019 – Apr 2024",
    title: "Design Lead",
    company: "Zoomforth · Remote",
    desc: "I designed 440+ microsites for enterprise clients and built the Figma design system that kept them consistent.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white pt-32">
      {/* ── INTRO ────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="rise mb-4">
            <p className="font-sans text-xs tracking-[0.18em] text-[#6b6b6b] uppercase">
              About
            </p>
          </div>
          <div className="rise mb-16" style={{ "--d": "0.06s" } as React.CSSProperties}>
            <h1 className="font-display text-6xl md:text-8xl text-black leading-[1.0] tracking-tight max-w-4xl">
              I lead a design team, and I still build.
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ScrollReveal>
              <p className="font-sans text-[#666] leading-relaxed mb-6 text-base">
                {SITE_CONFIG.bio}
              </p>
              <p className="font-sans text-[#666] leading-relaxed mb-6 text-base">
                Banking is a good test for a designer. People check their balance in a
                hurry, send money to family and worry about mistakes. My job is to make
                each step clear, and to help six designers do the same.
              </p>
              <p className="font-sans text-[#666] leading-relaxed text-base">
                I also run a CrossFit gym in Guatemala City and build its app. I made a
                sleep tracker for my family. I like to own a problem from the first
                question to the working product.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-3 gap-0 border border-[#e0e0e0] mb-8">
                {[
                  { value: "10+", label: "Years" },
                  { value: "150+", label: "Components" },
                  { value: "6", label: "Designers" },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className={`px-2 py-8 sm:p-8 text-center ${i < 2 ? "border-r border-[#e0e0e0]" : ""}`}
                  >
                    <span className="font-display text-4xl sm:text-5xl text-black block mb-1">
                      {stat.value}
                    </span>
                    <span className="font-sans text-xs text-[#6b6b6b] tracking-[0.08em] sm:tracking-[0.2em] uppercase">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border border-[#e0e0e0] p-6">
                <p className="font-sans text-xs tracking-[0.2em] text-[#6b6b6b] uppercase mb-3">
                  Currently
                </p>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <p className="font-sans text-sm text-black">
                    Leading mobile banking design at Banrural
                  </p>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <p className="font-sans text-sm text-black">
                    Studying a Master&apos;s in Animation and Illustration at ESDESIGN Barcelona
                  </p>
                </div>
                <p className="font-sans text-xs text-[#6b6b6b] mt-1">
                  {SITE_CONFIG.location}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-16">
            <p className="font-sans text-xs tracking-[0.18em] text-[#6b6b6b] uppercase mb-6">
              Expertise
            </p>
            <h2 className="font-display text-6xl md:text-7xl text-black leading-tight">
              What I do.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#e0e0e0]">
            {skills.map((skill, i) => (
              <ScrollReveal key={skill.name} delay={(i % 3) * 0.06}>
                <div className="bg-white p-8 h-full">
                  <h3 className="font-display text-2xl text-black mb-3">
                    {skill.name}
                  </h3>
                  <p className="font-sans text-base text-[#666] leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="mb-16">
            <p className="font-sans text-xs tracking-[0.18em] text-[#6b6b6b] uppercase mb-6">
              Experience
            </p>
            <h2 className="font-display text-6xl md:text-7xl text-black leading-tight">
              Where I have worked.
            </h2>
          </ScrollReveal>

          <div className="space-y-0">
            {experience.map((exp, i) => (
              <ScrollReveal key={i} delay={(i % 3) * 0.06}>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-10 border-b border-[#e0e0e0]">
                  <div>
                    <p className="font-sans text-xs text-[#6b6b6b] tracking-wide">
                      {exp.year}
                    </p>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="font-display text-2xl text-black mb-1">
                      {exp.title}
                    </h3>
                    <p className="font-sans text-xs text-[#6b6b6b] mb-3 tracking-wide">
                      {exp.company}
                    </p>
                    <p className="font-sans text-base text-[#666] leading-relaxed">
                      {exp.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
