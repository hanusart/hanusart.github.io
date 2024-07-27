import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        thisextralightpurple: "rgba(71, 25, 89, 0.03)",
        thislightpurple: "rgba(71, 25, 89, 0.5)",
        thispurple: "rgba(71, 25, 89, 1)",
        thispink: "rgba(255, 231, 239, 1)",
        navbarpink: "rgba(255, 242, 247, 1)",
        thislightgreen: "rgba(250, 255, 240, 1)",
        thisgreen: "rgba(217, 255, 142, 0.5)",
        thisdarkgreen: "rgba(53, 92, 70, 1)",
        thislightblue: "rgba(125, 190, 255, 0.1)",
      },
    },
  },
  plugins: [],
};
export default config;
