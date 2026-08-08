export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f9ff",
          100: "#dff4ff",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1"
        },
        accent: "#f97316"
      },
      boxShadow: {
        glow: "0 30px 60px rgba(14, 165, 233, 0.18)"
      }
    }
  },
  plugins: []
};
