import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0A2540",
          navy: "#0F172A",
          petroleum: "#032B43",
          primary: "#0284C7",
          sky: "#0EA5E9",
          cyan: "#06B6D4",
          lightCyan: "#E0F2FE",
          ice: "#F0F9FF",
          gold: "#D4AF37",
          slate: "#64748B",
          cardBg: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
        heading: ["var(--font-outfit)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -5px rgba(2, 132, 199, 0.08)",
        glow: "0 0 25px rgba(6, 182, 212, 0.25)",
        card: "0 20px 40px -15px rgba(15, 23, 42, 0.05)",
        premium: "0 25px 50px -12px rgba(10, 37, 64, 0.12)",
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'gradient-glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.6) 100%)',
        'hero-pattern': 'radial-gradient(circle at 50% 0%, rgba(14, 165, 233, 0.12) 0%, rgba(255, 255, 255, 0) 70%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        floatSlow: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite',
      },
    },
  },
  plugins: [],
};
export default config;
