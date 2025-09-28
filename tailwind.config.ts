import type { Config } from "tailwindcss";
const { nextui } = require("@nextui-org/theme");

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "void-eclipse": "#0B0B0B",
        "abyss-blue": "#2B396D",
        "silver-mist": "#E4E4E4",
      },
    },
  },
  darkMode: "class",
  plugins: [nextui()],
};
export default config;
