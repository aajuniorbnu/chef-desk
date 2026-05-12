/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        chef: {
          50: "#fff8ed",
          100: "#ffedcf",
          200: "#ffd79a",
          300: "#ffbb61",
          400: "#ff9c32",
          500: "#f47b14",
          600: "#d85d0a",
          700: "#b3440d",
          800: "#913612",
          900: "#762f12"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(145, 54, 18, 0.12)"
      }
    }
  },
  plugins: []
};
