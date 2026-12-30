import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink:    { DEFAULT: "rgb(var(--base) / <alpha-value>)", soft: "var(--soft)" },
        paper:  { DEFAULT: "rgb(var(--base) / <alpha-value>)" },
        screen: "var(--screen)",
        line:   "var(--line)",
        amber:  { DEFAULT: "#BC984E", deep: "#A68440" }, // honey
        accent: "var(--accent)",
        night:  "#211F1D",
        white:  "rgb(var(--fg) / <alpha-value>)", // the text colour of the current section
      },
      fontFamily: { sans: ["var(--font-fg)", "system-ui", "sans-serif"] },
      letterSpacing: { tightest: "-0.04em" },
    },
  },
  plugins: [],
} satisfies Config;
