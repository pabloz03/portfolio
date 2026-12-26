"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SPRING } from "@/lib/animations";

const LINKS = [
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "design", label: "Design" },
  { id: "results", label: "Results" },
];

/* Floating chapter bar. It appears after the hero and leaves before the next project */
export function CaseNav() {
  const [active, setActive] = useState("");
  const [shown, setShown] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    const read = () => {
      frame.current = 0;
      const mid = window.innerHeight * 0.45;
      const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      const end = document.getElementById(LINKS[LINKS.length - 1].id)?.getBoundingClientRect().bottom ?? 0;
      setActive([...LINKS].reverse().find((l) => top(l.id) < mid)?.id ?? "");
      setShown(top(LINKS[0].id) < window.innerHeight * 0.7 && end > window.innerHeight * 0.7);
    };
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Chapters"
      inert={!shown}
      className={`fixed z-40 left-1/2 -translate-x-1/2 bottom-[max(1rem,env(safe-area-inset-bottom))] land:hidden transition-[opacity,translate] ease-out ${
        shown ? "opacity-100 translate-y-0 duration-300" : "opacity-0 translate-y-6 duration-150"
      }`}
    >
      <ul className="flex rounded-full bg-[#1c1c1e]/90 backdrop-blur-xl p-1 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.5)] ring-1 ring-white/15">
        {LINKS.map((l) => (
          <li key={l.id} className="relative">
            {active === l.id && (
              <motion.span layoutId="case-nav" transition={SPRING} className="absolute inset-0 rounded-full bg-white" />
            )}
            <a
              href={`#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              className={`relative grid place-items-center min-h-11 px-3 min-[375px]:px-4 sm:px-5 rounded-full font-sans text-sm transition-colors duration-200 ${
                active === l.id ? "text-black" : "text-[#d6d6d6] hover:text-white"
              }`}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
