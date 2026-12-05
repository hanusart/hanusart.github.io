import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#471959",
          dark: "#24092F",
          light: "#6B3A80",
        },
        blush: "#FFE7EF",
        cream: "#FFFBF5",
        rose: "#FF8FB3",
        lilac: "#D18BFF",
        sky: "#7DBEFF",
        lime: "#C6F16B",
        sun: "#FFC94D",
        leaf: "#355C46",
        mint: "#F2FBE3",
      },
      fontFamily: {
        sans: ["var(--font-kalameh)", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 40px -18px rgba(71, 25, 89, 0.35)",
        pop: "6px 6px 0 0 #471959",
        "pop-sm": "4px 4px 0 0 #471959",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(var(--r, 0deg))" },
          "50%": { transform: "translateY(-12px) rotate(var(--r, 0deg))" },
        },
        spinslow: { to: { transform: "rotate(360deg)" } },
        marquee: { to: { transform: "translateX(50%)" } },
        "marquee-rev": { from: { transform: "translateX(50%)" }, to: { transform: "translateX(0)" } },
        blob: {
          "0%, 100%": { borderRadius: "42% 58% 63% 37% / 41% 44% 56% 59%" },
          "50%": { borderRadius: "58% 42% 38% 62% / 55% 61% 39% 45%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        spinslow: "spinslow 18s linear infinite",
        marquee: "marquee 40s linear infinite",
        "marquee-rev": "marquee-rev 40s linear infinite",
        blob: "blob 10s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
