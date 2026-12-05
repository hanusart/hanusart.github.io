import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#471959",
          dark: "#2E0F3B",
          light: "#6B3A80",
        },
        blush: "#FFE7EF",
        rose: "#FF8FB3",
        lilac: "#D18BFF",
        sky: "#7DBEFF",
        lime: "#ACC866",
        leaf: "#355C46",
        mint: "#F4FBE6",
      },
      fontFamily: {
        sans: ["var(--font-kalameh)", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(71, 25, 89, 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
