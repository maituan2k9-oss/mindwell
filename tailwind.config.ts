import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
      colors: {
        sage: {
          50:  "#f4f8f4",
          100: "#e6f0e7",
          200: "#cde1cf",
          300: "#a8c9ab",
          400: "#7daa81",
          500: "#5a8e5f",
          600: "#46724b",
          700: "#395c3d",
          800: "#2f4a32",
          900: "#273d2a",
        },
        blush: {
          50:  "#fdf5f7",
          100: "#fbeaef",
          200: "#f7d5e0",
          300: "#f0b4c5",
          400: "#e585a0",
          500: "#d95f7e",
          600: "#c4405f",
          700: "#a3314c",
          800: "#882b41",
          900: "#72273a",
        },
        sky: {
          50:  "#f0f7ff",
          100: "#e0effe",
          200: "#baddfd",
          300: "#7dc0fb",
          400: "#389df6",
          500: "#0e80e7",
          600: "#0264c5",
          700: "#0350a0",
          800: "#074584",
          900: "#0c3b6e",
        },
        cream: {
          50:  "#fefdf8",
          100: "#fdf9ed",
          200: "#faf1d0",
          300: "#f5e4a3",
          400: "#efd06d",
          500: "#e8bb44",
          600: "#d49e2c",
          700: "#b07c24",
          800: "#8f6223",
          900: "#755120",
        },
      },
      animation: {
        "fade-up":    "fadeUp 0.4s ease forwards",
        "fade-in":    "fadeIn 0.3s ease forwards",
        "bounce-dot": "bounceDot 1.4s infinite ease-in-out",
        "float":      "float 3s ease-in-out infinite",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "slide-in":   "slideIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        bounceDot: {
          "0%, 80%, 100%": { transform: "scale(0)" },
          "40%":           { transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-6px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.6" },
        },
        slideIn: {
          "0%":   { opacity: "0", transform: "translateX(20px) scale(0.95)" },
          "100%": { opacity: "1", transform: "translateX(0) scale(1)" },
        },
      },
      boxShadow: {
        "soft":    "0 4px 24px -4px rgba(90, 142, 95, 0.12)",
        "medium":  "0 8px 40px -8px rgba(90, 142, 95, 0.18)",
        "card":    "0 2px 16px -2px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.04)",
        "bubble":  "0 4px 14px -2px rgba(90, 142, 95, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
