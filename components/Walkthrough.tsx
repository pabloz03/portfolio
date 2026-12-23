"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { PHONE_SHELL, PhoneFrame } from "@/components/PhoneFrame";
import { EASE_OUT, SPRING } from "@/lib/animations";
import { ScrollReveal } from "@/components/ScrollReveal";

interface Shot {
  src: string;
  caption: string;
  title: string;
  body: string;
}

export function Walkthrough({ shots }: { shots: Shot[] }) {
  const [active, setActive] = useState(0);

  return (
    <section className="px-6 md:px-12 lg:px-24 bg-[#e9ebf5]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 py-24 lg:py-0">
        <div className="hidden lg:block">
          <div className="sticky top-0 h-svh flex items-center justify-center">
            <div className={`${PHONE_SHELL} h-[min(76vh,680px)] aspect-[390/844]`}>
              {shots.map((shot, i) => (
                <motion.div
                  key={shot.src}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ opacity: i === active ? 1 : 0, y: i === active ? 0 : i < active ? -32 : 32 }}
                  transition={{ y: SPRING, opacity: { duration: 0.25, ease: EASE_OUT } }}
                >
                  <Image src={shot.src} alt={shot.caption} fill sizes="330px" className="object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-24 lg:space-y-0">
          {shots.map((shot, i) => (
            <motion.div
              key={shot.src}
              className="lg:min-h-screen flex flex-col justify-center"
              onViewportEnter={() => setActive(i)}
              viewport={{ margin: "-50% 0px -50% 0px" }}
            >
              <ScrollReveal>
                <PhoneFrame src={shot.src} alt={shot.caption} className="lg:hidden w-[68%] max-w-[260px] mx-auto mb-10" />
                <h3 className="font-display text-5xl md:text-6xl text-[#0c111f] leading-none mb-5">{shot.title}</h3>
                <p className="font-sans text-lg text-[#4a5169] leading-relaxed max-w-md">{shot.body}</p>
              </ScrollReveal>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
