/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#C89B3C",      // Luxury Gold
        secondary: "#1A1A1A",    // Rich Charcoal
        luxury: "#F5F2EA",       // Ivory White
        accent: "#E3B04B",       // Bright Gold
        dark: "#111111",         // Deep Black
        slate: "#2F2F2F",        // Elegant Gray
      },

      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        sans: ["Outfit", "sans-serif"],
      },

      boxShadow: {
        luxury: "0 20px 50px rgba(0,0,0,0.15)",
        card: "0 15px 40px rgba(0,0,0,0.12)",
      },

      backgroundImage: {
        "gold-gradient":
          "linear-gradient(90deg, #C89B3C 0%, #E3B04B 50%, #C89B3C 100%)",
      },

      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.5rem",
          lg: "2rem",
          xl: "3rem",
        },
      },
    },
  },

  plugins: [],
};
