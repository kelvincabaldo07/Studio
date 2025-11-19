import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "rgb(var(--color-brand) / <alpha-value>)",
        brandForeground: "rgb(var(--color-brand-foreground) / <alpha-value>)",
        background: "rgb(var(--color-background) / <alpha-value>)",
        text: "rgb(var(--color-text) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
      },
      fontFamily: {
        heading: "var(--font-heading)",
        body: "var(--font-body)",
      },
      borderRadius: {
        brand: "var(--radius-brand)",
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ":root": {
          "--color-brand": "11 61 46",
          "--color-brand-foreground": "250 250 250",
          "--color-background": "255 255 255",
          "--color-text": "28 28 28",
          "--color-accent": "183 110 121",
          "--font-heading": "'Inter', sans-serif",
          "--font-body": "'Inter', sans-serif",
          "--radius-brand": "0.75rem",
        },
      });
    }),
  ],
};

export default config;
