import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18313f",
        muted: "#72828c",
        canvas: "#f4f8fa",
        teal: { 50: "#ecfbf8", 500: "#16a995", 600: "#108a7c" },
        ocean: { 50: "#edf6ff", 500: "#3e86c8", 700: "#28689e" },
      },
      boxShadow: { card: "0 8px 28px rgba(27, 62, 79, .06)" },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
export default config;
