/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        surface: "#F4F4F4",
        ink: "#111111",
        muted: "#666666",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
      screens: {
        xs: "480px",
        "3xl": "1600px",
      },
      maxWidth: {
        content: "80rem",
      },
      letterSpacing: {
        editorial: "0.18em",
      },
      boxShadow: {
        "soft-shadow": "0 0 40px rgb(17 17 17 / 0.1)",
      },
    },
  },
  plugins: [],
};
