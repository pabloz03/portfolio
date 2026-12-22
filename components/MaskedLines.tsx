"use client";
import { motion } from "framer-motion";
import { EASE_OUT, STAGGER } from "@/lib/animations";

interface MaskedLinesProps {
  lines: { text: string; className?: string }[];
  delay?: number;
}

/* Each line rises from behind its own baseline */
export function MaskedLines({ lines, delay = 0 }: MaskedLinesProps) {
  return (
    <motion.span className="block" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
      {lines.map((line, i) => (
        <span key={line.text} className="block overflow-hidden">
          <motion.span
            className={`block ${line.className ?? ""}`}
            variants={{
              hidden: { y: "105%" },
              visible: { y: "0%", transition: { duration: 0.5, ease: EASE_OUT, delay: delay + i * STAGGER } },
            }}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
