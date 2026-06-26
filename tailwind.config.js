/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        gold: { 400: "#D4AF37", 500: "#C5A028", 600: "#A8841F" },
        navy: { 900: "#0A1128", 800: "#0F1B3D", 700: "#162552" },
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Poppins", "sans-serif"],
      },
      backdropBlur: { xs: "2px" },
      animation: {
        shimmer: "shimmer 2.5s infinite linear",
        float: "float 6s ease-in-out infinite",
        "pulse-live": "pulse-live 1.6s infinite",
      },
      keyframes: {
        shimmer: { "0%": { backgroundPosition: "-500px 0" }, "100%": { backgroundPosition: "500px 0" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        "pulse-live": { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.4 } },
      },
    },
  },
  plugins: [],
};
