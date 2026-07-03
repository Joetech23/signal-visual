import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        panel: "#0A0A0A",
        signal: "#D82305",
        paper: "#FEFEFE",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "Helvetica", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      keyframes: {
        svMarquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        svPulse: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: ".35", transform: "scale(.72)" },
        },
        svRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(216,35,5,.55)" },
          "100%": { boxShadow: "0 0 0 18px rgba(216,35,5,0)" },
        },
        svFadeUp: {
          from: { opacity: "0", transform: "translateY(26px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "svMarquee 26s linear infinite",
        "pulse-dot": "svPulse 1.6s ease-in-out infinite",
        ring: "svRing 2.2s ease-out infinite",
        "fade-up": "svFadeUp .8s ease both",
      },
    },
  },
  plugins: [],
};
export default config;
