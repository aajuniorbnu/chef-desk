/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        chef: {
          50: "#fff1f7",
          100: "#ffe0ed",
          200: "#ffc7df",
          300: "#ff9dc7",
          400: "#fb6ba9",
          500: "#e73786",
          600: "#c81f6d",
          700: "#a41659",
          800: "#87164d",
          900: "#711743"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(135, 22, 77, 0.14)"
      }
    }
  },
  plugins: []
};
