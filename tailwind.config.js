/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        canvas: "#F8F4EC",
        sand: "#EADBC8",
        coral: "#E76F51",
        gold: "#D9A441",
        teal: "#2A9D8F",
      },
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        display: ["Sora", "sans-serif"],
      },
      boxShadow: {
        glow: "0 25px 80px rgba(15, 23, 42, 0.16)",
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at top left, rgba(231, 111, 81, 0.28), transparent 28%), radial-gradient(circle at 80% 20%, rgba(42, 157, 143, 0.22), transparent 24%), radial-gradient(circle at 50% 80%, rgba(217, 164, 65, 0.22), transparent 24%)",
      },
    },
  },
  plugins: [],
};
