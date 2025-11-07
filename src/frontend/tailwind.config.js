const colors = require("tailwindcss/colors");

module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: colors.indigo,
        gray: colors.slate,
        success: colors.emerald,
        warning: colors.amber,
        error: colors.rose,
      },
      boxShadow: {
        card: "0 6px 18px rgba(14,20,26,0.06)",
        "card-hover": "0 8px 24px rgba(14,20,26,0.08)",
      },
      keyframes: {
        "fade-in": { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
      },
      animation: {
        "fade-in": "fade-in 200ms ease-out",
      },
    },
  },
  plugins: [],
};
