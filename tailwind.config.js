/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        neon: "#00ff88",
        cyber: "#0f172a",
        accent: "#ff003c",
      },
    },
  },
  plugins: [],
};