"use client";

import { motion } from "framer-motion";
import { hobbies } from "@/lib/data";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Hobbies() {
  return (
    <section id="hobbies" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Hobbies"
        title="Energy outside the work."
        description="The interests that keep the pace lively, creative, and grounded."
      />
      <motion.div
        className="grid gap-6 md:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1 } },
        }}
      >
        {hobbies.map((hobby) => {
          const Icon = hobby.icon;
          return (
            <GlowCard
              key={hobby.title}
              className="min-h-56"
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              <div className="mb-6 flex size-14 items-center justify-center rounded-lg bg-white/8 text-cyan-pop ring-1 ring-white/10">
                <Icon className="size-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">{hobby.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{hobby.tagline}</p>
            </GlowCard>
          );
        })}
      </motion.div>
    </section>
  );
}
