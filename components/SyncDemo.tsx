"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Bell, Check, Play } from "lucide-react";
import { PHONE_SHELL } from "@/components/PhoneFrame";
import { EASE_IN, EASE_IN_OUT, EASE_OUT, SPRING } from "@/lib/animations";

type Side = "mom" | "dad";
const OTHER: Record<Side, Side> = { mom: "dad", dad: "mom" };
const NAME: Record<Side, string> = { mom: "Mom", dad: "Dad" };
const TARGET = 70;
const MIN_PER_SEC = 5;

interface Push {
  id: number;
  to: Side;
  text: string;
}

const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.floor(m % 60)).padStart(2, "0")}`;

function Phone({
  side,
  running,
  startedBy,
  minutes,
  push,
  onToggle,
}: {
  side: Side;
  running: boolean;
  startedBy: Side;
  minutes: number;
  push: Push | null;
  onToggle: (side: Side) => void;
}) {
  return (
    <div className={`${PHONE_SHELL} w-full aspect-[390/760] text-white [container-type:inline-size]`}>
      <AnimatePresence>
        {push?.to === side && (
          <motion.div
            key={push.id}
            initial={{ y: "-130%" }}
            animate={{ y: "0%", transition: { ...SPRING, delay: 0.4 } }}
            exit={{ y: "-130%", transition: { duration: 0.15, ease: EASE_IN } }}
            className="absolute z-10 inset-x-[4cqw] top-[4cqw] flex items-center gap-[3cqw] rounded-[5cqw] bg-white text-[#0c111f] p-[3.5cqw] shadow-xl"
          >
            <span className="grid place-items-center shrink-0 size-[10cqw] rounded-[3cqw] bg-[#f5b567]">
              <Bell className="size-[5cqw]" />
            </span>
            <span className="text-[max(11px,4.4cqw)] font-medium leading-tight">{push.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex h-full flex-col items-center justify-between px-[7cqw] pt-[22cqw] pb-[8cqw]">
        <p className="text-[max(12px,5cqw)] text-[#a9b1cc]">{NAME[side]}&apos;s phone</p>
        <div className="relative w-[78cqw] aspect-square">
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#1f2742" strokeWidth="5" />
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#f5b567"
              strokeWidth="5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: running ? Math.max(0.01, minutes / TARGET) : 0, opacity: running ? 1 : 0 }}
              transition={{ duration: running ? 0.1 : 0.3, ease: running ? "linear" : EASE_OUT }}
            />
          </svg>
          <div className="absolute inset-0 grid place-content-center text-center">
            <span className="text-[17cqw] font-bold leading-none tabular-nums">{clock(running ? minutes : 0)}</span>
            <span className="mt-[2cqw] text-[max(11px,4.2cqw)] text-[#a9b1cc]">
              {running ? `Started by ${NAME[startedBy]}` : "Ready for a nap"}
            </span>
          </div>
        </div>
        <motion.button
          type="button"
          onClick={() => onToggle(side)}
          whileTap={{ scaleX: 1.03, scaleY: 0.93, transition: { duration: 0.08, ease: EASE_OUT } }}
          transition={SPRING}
          className={`flex w-full min-h-12 items-center justify-center gap-2 rounded-full text-[max(13px,5cqw)] font-medium text-[#0c111f] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            running ? "bg-[#6fdcae]" : "bg-[#f5b567]"
          }`}
        >
          {running ? <Check className="size-4" /> : <Play className="size-4 fill-current" />}
          {running ? "End nap" : "Start nap"}
        </motion.button>
      </div>
    </div>
  );
}

export function SyncDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduced = useReducedMotion();
  const [running, setRunning] = useState(false);
  const [startedBy, setStartedBy] = useState<Side>("mom");
  const [minutes, setMinutes] = useState(0);
  const [push, setPush] = useState<Push | null>(null);
  const touched = useRef(false);
  const played = useRef(false);
  const [announce, setAnnounce] = useState(false);

  const act = useCallback((side: Side, start: boolean) => {
    setRunning(start);
    if (start) {
      setStartedBy(side);
      setMinutes(0);
    }
    setPush({ id: Date.now(), to: OTHER[side], text: `${NAME[side]} ${start ? "started" : "ended"} the nap` });
  }, []);

  useEffect(() => {
    if (!running) return;
    const t0 = performance.now();
    const id = setInterval(() => {
      const m = Math.min(TARGET, ((performance.now() - t0) / 1000) * MIN_PER_SEC);
      setMinutes(m);
      if (m >= TARGET) act(startedBy, false);
    }, 100);
    return () => clearInterval(id);
  }, [running, startedBy, act]);

  useEffect(() => {
    if (!push) return;
    const id = setTimeout(() => setPush(null), 3200);
    return () => clearTimeout(id);
  }, [push]);

  /* Plays one cycle by itself, until the visitor takes over */
  useEffect(() => {
    if (!inView || reduced || played.current || touched.current) return;
    const ids = [
      setTimeout(() => {
        if (touched.current) return;
        played.current = true;
        act("mom", true);
      }, 700),
    ];
    return () => ids.forEach(clearTimeout);
  }, [inView, reduced, act]);

  useEffect(() => {
    if (!running || touched.current) return;
    const id = setTimeout(() => {
      if (!touched.current) act("dad", false);
    }, 5000);
    return () => clearTimeout(id);
  }, [running, act]);

  const onToggle = (side: Side) => {
    touched.current = true;
    setAnnounce(true);
    act(side, !running);
  };

  const toRight = push?.to === "dad";

  return (
    <section data-dark className="py-24 px-6 md:px-12 lg:px-24 bg-[#0c111f] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-14 items-center">
        <div>
          <h2 className="font-display text-5xl md:text-6xl text-white leading-none mb-6">
            Tap one phone.
            <br />
            <span className="text-[#f5b567]">Both respond.</span>
          </h2>
          <p className="font-sans text-[#a9b1cc] leading-relaxed max-w-md">
            Start or end the nap from either side. The timer changes on both phones, and the other parent gets a push
            alert.
          </p>
          <p className="font-sans text-sm text-[#8b94b3] mt-6">
            Simplified simulation. 1 second equals {MIN_PER_SEC} minutes.
          </p>
        </div>

        <div ref={ref} className="relative mx-auto grid w-full max-w-[600px] grid-cols-2 gap-6 sm:gap-20">
          {(["mom", "dad"] as const).map((side) => (
            <Phone
              key={side}
              side={side}
              running={running}
              startedBy={startedBy}
              minutes={minutes}
              push={push}
              onToggle={onToggle}
            />
          ))}
          <AnimatePresence>
            {push && !reduced && (
              <motion.span
                key={push.id}
                aria-hidden="true"
                className="absolute z-20 top-[44%] size-4 -ml-2 rounded-full bg-[#f5b567] shadow-[0_0_24px_6px_rgba(245,181,103,0.6)]"
                initial={{ left: toRight ? "38%" : "62%", y: 0, opacity: 1, scale: 1 }}
                animate={{ left: toRight ? "62%" : "38%", y: [0, -56, 0], opacity: [1, 1, 0], scale: [1, 1.2, 0.6] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_IN_OUT }}
              />
            )}
          </AnimatePresence>
          <span className="sr-only" aria-live="polite">
            {announce ? push?.text : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
