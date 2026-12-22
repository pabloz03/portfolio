"use client";
import { motion } from "framer-motion";
import { slideInUp, fadeIn, scaleIn } from "@/lib/animations";

const variantMap = { slideInUp, fadeIn, scaleIn };

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: keyof typeof variantMap;
  delay?: number;
  className?: string;
}

export function ScrollReveal({ children, variant = "slideInUp", delay = 0, className }: ScrollRevealProps) {
  return (
    <motion.div
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={variantMap[variant]}
      className={className}
    >
      {children}
    </motion.div>
  );
}
