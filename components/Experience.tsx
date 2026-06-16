"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { experience } from "@/lib/data";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="section-shell scroll-mt-24">
      <SectionHeading
        eyebrow="Experience"
        title="Hands-on roles where execution mattered."
        description="From sports footage analysis to leading warehouse operations, each role sharpened practical decision-making."
      />
      <motion.div
        className="grid gap-6 lg:grid-cols-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.12 } },
        }}
      >
        {experience.map((item) => {
          const Icon = item.icon;
          return (
            <GlowCard
              key={item.company}
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className={`flex size-14 items-center justify-center rounded-lg bg-gradient-to-br ${item.accent}`}>
                    <Icon className="size-7 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-white">{item.company}</p>
                    <p className="text-sm text-slate-400">{item.companyLabel}</p>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                  {item.duration}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">{item.role}</h3>
              <ul className="mt-5 grid gap-3">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-6 text-slate-300">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-cyan-pop" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>
          );
        })}
      </motion.div>
    </section>
  );
}
