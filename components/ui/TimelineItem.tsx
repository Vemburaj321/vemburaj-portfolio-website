"use client";

import { motion } from "framer-motion";
import type { EducationItem } from "@/lib/data";

type TimelineItemProps = {
  item: EducationItem;
  index: number;
};

export function TimelineItem({ item, index }: TimelineItemProps) {
  const Icon = item.icon;

  return (
    <motion.article
      className="relative grid gap-4 rounded-lg border border-white/10 bg-white/[0.055] p-5 shadow-glow backdrop-blur-md sm:grid-cols-[auto_1fr_auto] sm:items-center"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
    >
      <div className="flex size-12 items-center justify-center rounded-lg bg-gradient-to-br from-electric to-magenta-pop shadow-glow">
        <Icon className="size-6 text-white" aria-hidden="true" />
      </div>
      <div>
        <h3 className="font-display text-xl font-bold text-white">{item.qualification}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-300">{item.institution}</p>
      </div>
      <div className="min-w-48">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-slate-300">Percentage</span>
          <span className="font-display font-bold text-white">{item.percentage.toFixed(2)}%</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-electric via-cyan-pop to-magenta-pop"
            initial={{ width: 0 }}
            whileInView={{ width: `${item.percentage}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.2 + index * 0.08, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.article>
  );
}
