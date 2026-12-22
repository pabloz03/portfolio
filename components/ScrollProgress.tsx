"use client";
import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[3px] bg-white mix-blend-difference origin-left z-[60]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
