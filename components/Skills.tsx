"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Skills"
        title="A toolkit for finding signal and moving teams."
        description="A focused mix of analytics, machine learning awareness, leadership, and structured problem solving."
      />
      <motion.div
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.07 } },
        }}
      >
        {skills.map((skill) => {
          const Icon = skill.icon;
          return (
            <GlowCard
              key={skill.label}
              className="min-h-36"
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.97 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } },
              }}
            >
              <div className="mb-5 flex size-12 items-center justify-center rounded-lg bg-gradient-to-br from-electric/90 to-magenta-pop/90">
                <Icon className="size-6 text-white" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">{skill.label}</h3>
            </GlowCard>
          );
        })}
      </motion.div>
    </section>
  );
}
