// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class", // ← HARUS "class", bukan "media"
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        light : "rgba(255, 255, 255, 0.8)",
        dark : "rgba(17, 24, 39, 0.8)",
      },
      zIndex: {
        '9999': '9999',
        '10000': '10000',
        '10001': '10001',
      },
    },
  },
  plugins: [],
};

export default config;