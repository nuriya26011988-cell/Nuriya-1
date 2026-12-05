import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Негізгі бренд түсі — терең көк-жасыл (азаматтық сервис сезімі)
        brand: {
          50: "#eef7f6",
          100: "#d4ecea",
          200: "#a9d9d5",
          300: "#73beb8",
          400: "#419d97",
          500: "#2a817c",
          600: "#1f6763",
          700: "#1c5350",
          800: "#194442",
          900: "#163a38",
        },
        // Қауіп деңгейлері
        safe: { bg: "#e9f6ec", fg: "#176b34", line: "#9cd6ad" },
        warn: { bg: "#fdf3e3", fg: "#8a5a00", line: "#f0cf8f" },
        danger: { bg: "#fdeceb", fg: "#9b1c17", line: "#f1b0ac" },
      },
      fontFamily: {
        sans: ["var(--font-golos)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
