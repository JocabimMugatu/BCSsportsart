/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        garnet: {
          DEFAULT: "#782F40",
          dark: "#4b1a25",
          light: "#9d3f4f",
        },
        gold: {
          DEFAULT: "#CEB888",
          dark: "#9d8a61",
          light: "#e6d2af",
        },
      },
      fontFamily: {
        heading: ["Oswald", "sans-serif"],
        body: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        focus: "0 0 0 3px rgba(206, 184, 136, 0.45)",
      },
    },
  },
  plugins: [],
}
