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
        black: "#050505",
        white: "#FAFAFA",
        gold: "#C9A84C",
        "cr7-red": "#D62828",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        body: ["var(--font-inter)"],
        display: ["var(--font-bebas)"],
        accent: ["var(--font-anton)"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 24px 60px rgba(0,0,0,0.35)",
        "gold-glow": "0 0 40px rgba(201,168,76,0.15)",
      },
      screens: {
        xs: "360px",
      },
    },
  },
  plugins: [],
};

export default config;
