/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2b6cb0",
        secondary: "#2d3748",
        glass: "rgba(255, 255, 255, 0.15)",
        surface: "#f7fafc",
      },
    },
  },
  plugins: [],
}
