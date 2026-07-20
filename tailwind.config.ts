import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F5F6F4",
        surface: "#FFFFFF",
        ink: "#16211C",
        muted: "#667069",
        faint: "#8A928C",
        line: "#E4E8E4",
        "line-soft": "#EEF1EE",
        jade: {
          DEFAULT: "#1F5C4D",
          deep: "#163F35",
          soft: "#E7F0EB",
          tint: "#F1F6F3",
        },
        amber: {
          DEFAULT: "#A96C1E",
          soft: "#F7ECD8",
        },
        red: {
          DEFAULT: "#AB3E33",
          soft: "#F7E4E1",
        },
        blue: {
          DEFAULT: "#356686",
          soft: "#E5EEF3",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-bricolage)"],
        mono: ["var(--font-ibm-plex-mono)"],
      },
      borderRadius: {
        DEFAULT: "14px",
        sm: "9px",
      },
      boxShadow: {
        DEFAULT: "0 1px 2px rgba(22,33,28,.04), 0 8px 24px -12px rgba(22,33,28,.14)",
      },
    },
  },
  plugins: [],
};

export default config;
