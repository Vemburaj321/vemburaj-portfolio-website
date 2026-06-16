import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0F",
        "ink-soft": "#0F1020",
        electric: "#3B82F6",
        "cyan-pop": "#06B6D4",
        "violet-pop": "#8B5CF6",
        "magenta-pop": "#EC4899",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(99, 102, 241, 0.15)",
        "glow-strong": "0 0 46px rgba(6, 182, 212, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
