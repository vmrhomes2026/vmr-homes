/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#B08D57",
        secondary: "#1A1A1A",
        background: "#F8F8F8",
        accent: "#E7D3A4",
      },

      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Poppins", "sans-serif"],
      },

      boxShadow: {
        luxury: "0 20px 50px rgba(0,0,0,.15)",
      },

      container: {
        center: true,
        padding: "1rem",
      },
    },
  },
  plugins: [],
};