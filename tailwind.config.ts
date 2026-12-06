import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-tajawal)", "Tajawal", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          green: {
            950: "#042A20",
            900: "#073F32",
            800: "#07583C",
            700: "#086348",
            600: "#087052",
            500: "#1A8A68",
          },
          gold: {
            700: "#8B6E2B",
            600: "#A88838",
            500: "#B49A50",
            400: "#D7C18A",
          },
          ivory: "#F8F6EF",
          border: "#E1E7E2",
          ink: "#172D25",
          muted: "#718078",
        },
        status: {
          ok: "#1A8A68",
          warn: "#D29A2C",
          risk: "#C85C3C",
          crit: "#A1332A",
          info: "#2E7AB0",
        },
      },
      boxShadow: {
        soft: "0 1px 2px rgba(23,45,37,0.04), 0 2px 8px rgba(23,45,37,0.06)",
        card: "0 1px 3px rgba(23,45,37,0.06), 0 8px 24px rgba(23,45,37,0.06)",
      },
      borderRadius: {
        xl: "14px",
      },
    },
  },
  plugins: [],
};

export default config;
