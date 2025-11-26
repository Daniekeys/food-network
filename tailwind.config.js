/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pfp/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      black: "#000000",
      gold: {
        primary: "#D4AF37",
        soft: "#C8A951",
      },
      white: "#FFFFFF",
      transparent: "transparent",
      current: "currentColor",
    },
    fontFamily: {
      display: ["Playfair Display", "serif"],
      body: ["Inter", "sans-serif"],
      sans: ["Inter", "sans-serif"],
    },
    extend: {
      backgroundImage: {
        "gold-gradient": "linear-gradient(90deg, #D4AF37, #C8A951)",
        "gold-gradient-r": "linear-gradient(270deg, #D4AF37, #C8A951)",
        "gold-gradient-vertical": "linear-gradient(180deg, #D4AF37, #C8A951)",
      },
      animation: {
        fadeInUp: "fadeInUp 0.6s ease-out",
        fadeIn: "fadeIn 0.8s ease-out",
        slideUp: "slideUp 0.5s ease-out",
        glow: "glow 2s ease-in-out infinite alternate",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(30px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": {
            transform: "translateY(100%)",
            opacity: "0",
          },
          "100%": {
            transform: "translateY(0)",
            opacity: "1",
          },
        },
        glow: {
          "0%": {
            boxShadow: "0 0 5px #D4AF37, 0 0 10px #D4AF37, 0 0 15px #D4AF37",
          },
          "100%": {
            boxShadow: "0 0 10px #D4AF37, 0 0 20px #D4AF37, 0 0 30px #D4AF37",
          },
        },
        float: {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-20px)",
          },
        },
      },
      boxShadow: {
        gold: "0 4px 14px 0 rgba(212, 175, 55, 0.39)",
        "gold-lg": "0 10px 25px 0 rgba(212, 175, 55, 0.5)",
        "gold-xl": "0 20px 40px 0 rgba(212, 175, 55, 0.6)",
      },
    },
  },
  plugins: [],
};
