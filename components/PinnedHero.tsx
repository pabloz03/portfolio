"use client";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { DeviceScene } from "@/components/Devices";
import type { ProjectMedia } from "@/lib/portfolioData";

interface PinnedHeroProps {
  media: ProjectMedia;
  tone: "light" | "dark";
  /** One label per screen, shown while that screen is active */
  labels?: string[];
  children: React.ReactNode;
}

const range = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));
const smooth = (t: number) => t * t * (3 - 2 * t);

function Label({ i, step, text }: { i: number; step: MotionValue<number>; text: string }) {
  const opacity = useTransform(step, (s) => 1 - range(Math.abs(s - i), 0.3, 0.5));
  const y = useTransform(step, (s) => (i - s) * 24);
  return (
    <motion.span className="absolute inset-x-0 text-center" style={{ opacity, y }}>
      {text}
    </motion.span>
  );
}

/* Copy first. On scroll the devices take the centre, grow and play their screens */
export function PinnedHero({ media, tone, labels, children }: PinnedHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const eased = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.4, skipInitialAnimation: true });
  const p = useTransform(eased, (v) => (reduced ? 0 : v));

  const count = Math.max(media.desktop?.length ?? 1, 1);
  const tall = (media.desktop?.[0].ratio ?? 0) > 0.7;
  const long = tall || count > 1;
  const grow = long ? 0.4 : 0.75;

  /* The lid is already open here: the entrance is a CSS rise, and scroll does the rest */
  const open = useMotionValue(1);

  const move = useTransform(p, (v) => smooth(range(v, 0.02, grow)));
  const play = useTransform(p, (v) => range(v, grow, 0.96));
  const step = useTransform(play, (v) => v * (count - 1));
  const textOpacity = useTransform(p, (v) => 1 - range(v, 0.02, grow * 0.45));
  const textY = useTransform(p, (v) => -120 * range(v, 0, grow * 0.6));
  const visibility = useTransform(textOpacity, (v) => (v < 0.02 ? "hidden" : "visible"));
  const dark = tone === "dark";

  return (
    <section
      ref={ref}
      className={`relative motion-reduce:!h-svh ${count > 2 ? "h-[330svh]" : long ? "h-[280svh]" : "h-[190svh]"} ${dark ? "bg-black" : "bg-[#f3f4f6]"}`}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          className={`absolute left-1/2 top-1/2 w-[min(88vw,118vh)] will-change-transform lg:[--x0:23vw] lg:[--y0:2vh] lg:[--s0:0.58] [--x0:0vw] [--s0:0.95] land:![--x0:23vw] land:![--y0:3svh] land:![--s0:0.82] ${dark ? "[--y0:26svh] short:![--y0:calc(50svh-31vw-10px)]" : "[--y0:max(38svh,345px)] short:![--y0:58svh]"}`}
          style={
            {
              "--p": move,
              transform:
                "translate(calc(-50% + var(--x0) * (1 - var(--p))), calc(-50% + var(--y0) * (1 - var(--p)))) scale(calc(var(--s0) + (1 - var(--s0)) * var(--p)))",
            } as unknown as React.CSSProperties
          }
        >
          <div
            aria-hidden="true"
            className="absolute -inset-[14%]"
            style={{
              background: `radial-gradient(closest-side, ${media.accent}, transparent)`,
              opacity: dark ? 0.42 : 0.3,
            }}
          />
          <div className="hero-enter relative">
            <DeviceScene media={media} open={open} step={step} pan={play} spread={media.desktop ? undefined : move} priority />
          </div>
        </motion.div>

        {labels && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[4svh] land:bottom-0 h-10 font-display text-3xl land:text-xl text-black"
            style={{ opacity: move }}
          >
            {labels.map((text, i) => (
              <Label key={text} i={i} step={step} text={text} />
            ))}
          </motion.div>
        )}

        <motion.div className="relative h-full" style={{ opacity: textOpacity, y: textY, visibility }}>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
