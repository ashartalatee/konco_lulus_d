/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0f2947",
          800: "#14345c",
          700: "#1b4472",
        },
        blue: {
          600: "#2563a8",
          100: "#eaf2fb",
          50: "#f4f9ff",
        },
        ink: {
          DEFAULT: "#152437",
          soft: "#5b6b7f",
        },
        line: "#e4eaf1",
        gold: "#f2a93b",
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        brand: "linear-gradient(135deg, #0237B9 0%, #0273CF 100%)",
      },
      boxShadow: {
        card: "0 10px 30px -14px rgba(15,41,71,0.18)",
      },
      borderRadius: {
        lg2: "18px",
      },
    },
  },
  plugins: [],
};
