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
        charcoal: {
          50: "#f7f7f6",
          100: "#e3e3e0",
          200: "#c7c7c2",
          300: "#a4a49d",
          400: "#81817a",
          500: "#666660",
          600: "#51514c",
          700: "#43433f",
          800: "#393936",
          900: "#1a1a18",
          950: "#0d0d0c",
        },
        gold: {
          400: "#e8c547",
          500: "#d4a83b",
          600: "#c4942e",
          700: "#a67b1f",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      animation: {
        shake: "shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both",
      },
      keyframes: {
        shake: {
          "10%, 90%": { transform: "translateX(-2px)" },
          "20%, 80%": { transform: "translateX(4px)" },
          "30%, 50%, 70%": { transform: "translateX(-6px)" },
          "40%, 60%": { transform: "translateX(6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
