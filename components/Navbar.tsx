"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/data";

export function Navbar() {
  const [active, setActive] = useState("education");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition duration-300 ${
        scrolled
          ? "border-white/10 bg-ink/78 shadow-[0_18px_50px_rgba(0,0,0,0.22)] backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
      aria-label="Primary navigation"
    >
      <div className="mx-auto flex h-20 w-[min(1120px,calc(100%-2rem))] items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="Vemburaj Konar home">
          <span className="flex size-11 items-center justify-center rounded-lg bg-gradient-to-br from-electric via-cyan-pop to-magenta-pop font-display text-base font-black text-white shadow-glow">
            VK
          </span>
          <span className="hidden font-display text-sm font-bold text-white sm:block">
            Vemburaj Konar
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const id = item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={`group relative text-sm font-semibold transition ${
                  active === id ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-2 left-0 h-0.5 rounded-full bg-gradient-to-r from-electric to-magenta-pop transition-all duration-300 ${
                    active === id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-ink/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="mx-auto grid w-[min(1120px,100%)] gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-white/8 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </nav>
  );
}
