"use client";
import { motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { PHONE_SHELL } from "@/components/PhoneFrame";
import type { ProjectMedia, Screen } from "@/lib/portfolioData";

const SCREEN_RATIO = 0.625;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/* step 0..n-1: holds each screen, then crossfades to the next one */
function Layer({ i, step, children }: { i: number; step: MotionValue<number>; children: React.ReactNode }) {
  const opacity = useTransform(step, (s) => (i === 0 ? 1 : clamp((s - (i - 1) - 0.42) / 0.16)));
  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      {children}
    </motion.div>
  );
}

function PannedScreen({ screen, pan, priority, sizes }: { screen: Screen; pan: MotionValue<number>; priority?: boolean; sizes: string }) {
  const max = Math.max(0, 1 - SCREEN_RATIO / screen.ratio) * 100;
  const y = useTransform(pan, (v) => `${-max * v}%`);
  return (
    <motion.div style={{ y }}>
      <Image
        src={screen.src}
        alt={screen.alt}
        width={1600}
        height={Math.round(1600 * screen.ratio)}
        priority={priority}
        sizes={sizes}
        className="w-full h-auto block"
      />
    </motion.div>
  );
}

/** `hero` fills the viewport, `card` sits in a column */
type Fit = "hero" | "card";
const SIZES = {
  laptop: { hero: "(min-width: 1024px) 76vw, 84vw", card: "(min-width: 768px) 38vw, 78vw" },
  phone: { hero: "18vw", card: "(min-width: 768px) 9vw, 18vw" },
  fan: { hero: "26vw", card: "(min-width: 768px) 14vw, 26vw" },
} as const;

interface SceneProps {
  fit?: Fit;
  media: ProjectMedia;
  /** 0 closed, 1 open */
  open: MotionValue<number>;
  /** 0..n-1 through the screens */
  step?: MotionValue<number>;
  /** 0..1 through a tall screen */
  pan?: MotionValue<number>;
  /** 0..1 separates the devices */
  spread?: MotionValue<number>;
  priority?: boolean;
}

function Laptop({ screens, open, step, pan, priority, fit }: { screens: Screen[]; open: MotionValue<number>; step: MotionValue<number>; pan: MotionValue<number>; priority?: boolean; fit: Fit }) {
  const rotateX = useTransform(open, [0, 1], [-78, 0]);
  const light = useTransform(open, [0.35, 1], [0, 1]);
  return (
    <div className="relative [perspective:1600px]">
      <motion.div
        style={{ rotateX, transformOrigin: "50% 100%" }}
        className="relative mx-[7%] rounded-t-[2.6%/4%] bg-[#0b0c0e] p-[1.5%] pb-[1.9%] ring-1 ring-[#8d9197] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
      >
        <motion.div style={{ opacity: light }} className="relative overflow-hidden rounded-[0.8%/1.2%] aspect-[16/10] bg-[#14161b]">
          {screens.map((s, i) => (
            <Layer key={s.src} i={i} step={step}>
              <PannedScreen screen={s} pan={pan} priority={priority && i === 0} sizes={SIZES.laptop[fit]} />
            </Layer>
          ))}
        </motion.div>
      </motion.div>
      <div className="relative aspect-[100/2.5] rounded-b-[2.4%/90%] bg-[linear-gradient(180deg,#eceef0_0%,#b9bdc3_30%,#83878e_100%)] shadow-[0_30px_50px_-18px_rgba(8,12,28,0.55)]">
        <div className="absolute left-1/2 top-0 h-[45%] w-[14%] -translate-x-1/2 rounded-b-full bg-[#8d9198]" />
      </div>
    </div>
  );
}

function Phone({ screens, step, priority, sizes }: { screens: Screen[]; step: MotionValue<number>; priority?: boolean; sizes: string }) {
  return (
    <div className={`${PHONE_SHELL} aspect-[390/844]`}>
      {screens.map((s, i) => (
        <Layer key={s.src} i={i} step={step}>
          <Image src={s.src} alt={s.alt} fill sizes={sizes} priority={priority && i === 0} className="object-cover" />
        </Layer>
      ))}
    </div>
  );
}

function FanPhone({ side, screen, open, spread, step, priority, fit }: { side: -1 | 0 | 1; screen: Screen; open: MotionValue<number>; spread: MotionValue<number>; step: MotionValue<number>; priority?: boolean; fit: Fit }) {
  const transform = useTransform([open, spread], ([o, s]: number[]) => {
    const x = side * (66 + 46 * s) * o;
    const y = (1 - o) * 45 + Math.abs(side) * 5 * (1 - s);
    return `translate(${x}%, ${y}%) rotate(${side * 8 * o * (1 - s)}deg) scale(${side ? 0.88 + 0.08 * s : 1})`;
  });
  return (
    <motion.div className="absolute inset-0 origin-bottom" style={{ transform, zIndex: side ? 1 : 2 }}>
      <Phone screens={[screen]} step={step} priority={priority} sizes={SIZES.fan[fit]} />
    </motion.div>
  );
}

/* The single device layout for every project. Box is always 16:11 */
export function DeviceScene({ media, open, step, pan, spread, priority, fit = "hero" }: SceneProps) {
  const zero = useMotionValue(0);
  const st = step ?? zero;
  const sp = spread ?? zero;
  const phoneY = useTransform([open, sp], ([o, s]: number[]) => `${(1 - clamp((o - 0.35) / 0.65)) * 130 - s * 4}%`);
  const phoneX = useTransform(sp, (s) => `${s * 14}%`);

  if (!media.desktop) {
    const [center, right, left] = media.phones ?? [];
    return (
      <div className="relative aspect-[16/11] w-full">
        <div className="absolute left-1/2 top-[3%] h-[94%] aspect-[390/844] -translate-x-1/2">
          <FanPhone side={-1} screen={left} open={open} spread={sp} step={zero} priority={priority} fit={fit} />
          <FanPhone side={1} screen={right} open={open} spread={sp} step={zero} priority={priority} fit={fit} />
          <FanPhone side={0} screen={center} open={open} spread={sp} step={zero} priority={priority} fit={fit} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/11] w-full">
      <div className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2">
        <Laptop screens={media.desktop} open={open} step={st} pan={pan ?? zero} priority={priority} fit={fit} />
      </div>
      {media.phones && (
        <motion.div className="absolute right-[1%] bottom-0 w-[19%]" style={{ x: phoneX, y: phoneY }}>
          <Phone screens={media.phones} step={st} priority={priority} sizes={SIZES.phone[fit]} />
        </motion.div>
      )}
    </div>
  );
}
