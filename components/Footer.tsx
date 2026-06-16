"use client";

import { motion } from "framer-motion";
import { socials } from "@/lib/data";

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-white/10 bg-white/[0.03]">
      <motion.div
        className="section-shell py-12 text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <p className="font-display text-3xl font-black text-white">
          Vemburaj <span className="text-gradient">Konar</span>
        </p>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          Let us connect around analytics, operations, sports performance, or the next sharp problem to solve.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex size-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition hover:-translate-y-1 hover:border-magenta-pop/70 hover:text-white"
              >
                <Icon className="size-5" aria-hidden="true" />
              </a>
            );
          })}
        </div>
        <p className="mt-8 text-sm text-slate-500">
          © {new Date().getFullYear()} Vemburaj Konar. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
}
