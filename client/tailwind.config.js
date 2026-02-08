/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"] ,
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4f7ff",
          100: "#e1e8ff",
          500: "#4c6fff",
          700: "#3347d4"
        }
      }
    }
  },
  plugins: []
};
