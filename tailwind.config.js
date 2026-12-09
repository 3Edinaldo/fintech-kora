/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        ink: "#10231C",
        paper: "#F3EFE6",
        mint: "#1F7A62",
        gold: "#C8963E",
        line: "#E4DCCB",
        card: "#14352B",
      },
      fontFamily: {
        sans: ["Outfit", "Segoe UI", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 16px 40px rgba(16, 35, 28, 0.08)",
      },
    },
  },
  plugins: [],
};
