import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0D1013",
        surface: "#161B20",
        raised: "#1F262D",
        steel: "#2A333B",
        "steel-light": "#3A454F",
        ink: "#E8EDF2",
        muted: "#8A97A3",
        faint: "#5B6670",
        amber: "#FF7A1A",
        "amber-dim": "#B85714",
        cyan: "#3ED6C4",
        risk: "#FF4545",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(232,237,242,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(232,237,242,0.035) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      keyframes: {
        pulseLine: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
      },
      animation: {
        "pulse-line": "pulseLine 3.5s linear infinite",
        blink: "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
