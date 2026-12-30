export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
      colors: {
        background: "#F4F7FC",
        sidebar: "#FFFFFF",
        surface: "#FFFFFF",
        primary: "#2563EB",
        accent: "#7C3AED",
        success: "#059669",
        danger: "#E11D48",
        warning: "#F59E0B",
        muted: "#64748B",
      },
    },
  },
  plugins: [],
};