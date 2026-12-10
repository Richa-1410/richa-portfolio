/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        editorial: {
          bg: "rgb(var(--editorial-bg) / <alpha-value>)",
          surface: "rgb(var(--editorial-surface) / <alpha-value>)",
          text: "rgb(var(--editorial-text) / <alpha-value>)",
          muted: "rgb(var(--editorial-muted) / <alpha-value>)",
          red: "rgb(var(--editorial-red) / <alpha-value>)",
          border: "rgb(var(--editorial-border) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["Anton", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        serif: ["Playfair Display", "serif"],
        grotesk: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
};