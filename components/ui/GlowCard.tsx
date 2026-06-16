"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";

type GlowCardProps = HTMLMotionProps<"article">;

export function GlowCard({ className = "", children, ...props }: GlowCardProps) {
  return (
    <motion.article
      className={`glow-border rounded-lg border border-white/10 bg-white/[0.055] p-6 shadow-glow backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-glow-strong ${className}`}
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      {...props}
    >
      {children}
    </motion.article>
  );
}
