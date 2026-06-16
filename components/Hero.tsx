"use client";

import { ArrowDown, Download, Mail } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { socials } from "@/lib/data";

export function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="top" className="section-shell flex min-h-screen items-center pt-28">
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        >
          <p className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-pop shadow-glow backdrop-blur-md">
            AI & Data Science | Operations | Sports Analysis
          </p>
          <h1 className="font-display text-5xl font-black leading-tight tracking-normal text-white sm:text-6xl lg:text-7xl">
            Vemburaj <span className="text-gradient">Konar</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
            Hi, I&apos;m Vemburaj Konar, an Artificial Intelligence and Data Science
            graduate with a passion for solving real-world problems through technology
            and data-driven decision-making. My journey spans AI, machine learning,
            data analytics, and operations management, where I have led teams, built
            innovative projects, and continuously sought opportunities to learn and grow.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="/Vemburaj-Konar-Resume.pdf"
              download
              className="inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-electric via-cyan-pop to-magenta-pop px-6 font-bold text-white shadow-glow transition duration-300 hover:scale-[1.02] hover:shadow-glow-strong"
            >
              <Download className="size-5" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 font-bold text-white backdrop-blur-md transition duration-300 hover:border-cyan-pop/70 hover:bg-white/10"
            >
              <Mail className="size-5" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex size-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition hover:-translate-y-1 hover:border-cyan-pop/60 hover:text-white"
                >
                  <Icon className="size-5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="relative min-h-[440px]"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12 }}
        >
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-electric/25 via-cyan-pop/10 to-magenta-pop/25 blur-3xl" />
          <div className="relative grid min-h-[440px] place-items-center rounded-lg border border-white/10 bg-white/[0.045] p-8 shadow-glow backdrop-blur-md">
            <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300">
              <span className="size-2 rounded-full bg-cyan-pop shadow-[0_0_18px_rgba(6,182,212,0.9)]" />
              Open to opportunities
            </div>
            <div className="text-center">
              <div className="mx-auto grid size-52 place-items-center overflow-hidden rounded-lg bg-gradient-to-br from-electric via-violet-pop to-magenta-pop p-1 shadow-[0_0_70px_rgba(139,92,246,0.35)]">
                {photoFailed ? (
                  <span className="font-display text-6xl font-black text-white">VK</span>
                ) : (
                  <Image
                    src="/profile.jpg"
                    alt="Portrait of Vemburaj Konar"
                    width={416}
                    height={416}
                    priority
                    className="size-full rounded-md object-cover object-top"
                    onError={() => setPhotoFailed(true)}
                  />
                )}
              </div>
              <p className="mt-7 font-display text-2xl font-bold text-white">
                Analyst. Team Lead.
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-300">
                {/* Add Vemburaj's profile photo at public/profile.jpg to replace the fallback monogram. */}
                Turning complex signals into clear decisions across data, operations, and sport.
              </p>
            </div>
            <a
              href="#education"
              className="absolute bottom-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
            >
              Explore
              <ArrowDown className="size-4 animate-bounce" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
