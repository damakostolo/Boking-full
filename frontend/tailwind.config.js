/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#e8f2ff",
          100: "#d3e6ff",
          200: "#a8cdff",
          300: "#7ab2ff",
          400: "#4b97ff",
          500: "#1c7bff",
          600: "#006ce4",
          700: "#0057b8",
          800: "#00418a",
          900: "#002d5d"
        },
        ink: {
          50: "#f7fafc",
          100: "#ebf0f5",
          200: "#d5dee8",
          300: "#b5c2d1",
          400: "#90a1b5",
          500: "#6d829a",
          600: "#536881",
          700: "#405165",
          800: "#2a3645",
          900: "#111a24"
        }
      },
      boxShadow: {
        card: "0 12px 30px -18px rgba(10, 37, 64, 0.35)"
      }
    }
  },
  plugins: []
};