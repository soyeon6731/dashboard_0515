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
        primary: {
          50: "#F3F0FF",
          100: "#E9E2FF",
          200: "#D4C7FF",
          300: "#B39CFF",
          400: "#8B6BFF",
          500: "#4B2BE3",
          600: "#3617CE",
          700: "#2A11A8",
          800: "#1F0C7D",
          900: "#140852",
        },
        neutral: {
          50: "#FAFAFB",
          100: "#F5F6F8",
          200: "#ECEEF2",
          300: "#D8DCE3",
          400: "#B0B8C5",
          500: "#7B8494",
          600: "#5A6272",
          700: "#3D4451",
          800: "#252A34",
          900: "#151922",
        },
        success: {
          500: "#16A34A",
        },
        warning: {
          500: "#F59E0B",
        },
        critical: {
          500: "#DC2626",
        },
      },
      fontFamily: {
        sans: ["Pretendard", "SUIT", "Noto Sans KR", "sans-serif"],
      },
      fontSize: {
        display: ["52px", { fontWeight: "700", lineHeight: "1.15" }],
        h1: ["36px", { fontWeight: "700", lineHeight: "1.25" }],
        h2: ["28px", { fontWeight: "600", lineHeight: "1.3" }],
        h3: ["22px", { fontWeight: "600", lineHeight: "1.4" }],
        body: ["17px", { fontWeight: "400", lineHeight: "1.65" }],
        caption: ["14px", { fontWeight: "400", lineHeight: "1.5" }],
        table: ["15px", { fontWeight: "500", lineHeight: "1.5" }],
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
      },
      boxShadow: {
        soft: "0 1px 4px 0 rgba(0,0,0,0.06), 0 2px 8px 0 rgba(0,0,0,0.04)",
        card: "0 2px 12px 0 rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
