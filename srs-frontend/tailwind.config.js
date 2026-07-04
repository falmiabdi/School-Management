/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Poppins"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', '"Liberation Mono"', '"Courier New"', 'monospace'],
        display: ['"Manrope"', 'sans-serif'],
      },
      colors: {
        primary: {
          50: "#f0f7f2",
          100: "#d4e8dd",
          200: "#b8d9c7",
          300: "#7db99f",
          400: "#419877",
          500: "#1F5E3B",
          600: "#1a4d30",
          700: "#153c26",
          800: "#0f2b1b",
          900: "#081a10",
        },
        accent: {
          50: "#fffbf0",
          100: "#fef3d9",
          200: "#fde9b8",
          300: "#fcd96f",
          400: "#f4b400",
          500: "#e5a300",
          600: "#c68700",
          700: "#a06800",
          800: "#794c00",
          900: "#5c3900",
        },
        warm: "#FAF9F6",
      },
      backgroundImage: {
        "gradient-premium": "linear-gradient(135deg, #1F5E3B 0%, #2d7a52 100%)",
        "gradient-warm": "linear-gradient(135deg, #FAF9F6 0%, #f0ebe0 100%)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out",
        "slide-in-left": "slideInLeft 0.6s ease-out",
        "slide-in-right": "slideInRight 0.6s ease-out",
        "float": "float 3s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-60px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(60px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      boxShadow: {
        "glass": "0 8px 32px 0 rgba(31, 94, 59, 0.1)",
        "glass-lg": "0 20px 60px 0 rgba(31, 94, 59, 0.15)",
        "premium": "0 20px 80px rgba(0, 0, 0, 0.1)",
      },
    },
  },
  plugins: [],
};
