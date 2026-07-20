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
        // iOS system colors
        "ios-bg": "#E5E5EA",
        "ios-card": "#FFFFFF",
        "ios-label": "#000000",
        "ios-secondary": "#3C3C43",
        "ios-tertiary": "#3C3C4399",
        "ios-separator": "#3C3C4329",
        "ios-fill": "#78788033",

        // Keep jade accent
        jade: {
          DEFAULT: "#1F5C4D",
          deep: "#163F35",
          soft: "#E7F0EB",
          tint: "#F1F6F3",
        },

        // iOS semantic colors
        amber: {
          DEFAULT: "#A96C1E",
          soft: "#F7ECD8",
        },
        red: {
          DEFAULT: "#FF3B30", // iOS red
          soft: "#FFE5E5",
        },
        blue: {
          DEFAULT: "#007AFF", // iOS blue
          soft: "#E5F0FF",
        },

        // Legacy colors (for backward compatibility during migration)
        paper: "#F2F2F7",
        surface: "#FFFFFF",
        ink: "#000000",
        muted: "#3C3C43",
        faint: "#3C3C4399",
        line: "#3C3C4329",
        "line-soft": "#3C3C4314",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Text",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "SF Mono",
          "Monaco",
          "Consolas",
          "Liberation Mono",
          "Courier New",
          "monospace",
        ],
      },
      borderRadius: {
        "ios": "16px",
        "ios-sm": "12px",
        "ios-xs": "8px",
        DEFAULT: "16px",
        sm: "12px",
      },
      boxShadow: {
        "ios": "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06), 0 0 0 0.5px rgba(0,0,0,0.04)",
        "ios-lg": "0 8px 24px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.06)",
        "ios-deep": "0 4px 16px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)",
        DEFAULT: "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06), 0 0 0 0.5px rgba(0,0,0,0.04)",
      },
      animation: {
        "spring": "spring 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
        "scale-press": "scale-press 0.15s ease-out",
      },
      keyframes: {
        spring: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "scale-press": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.97)" },
          "100%": { transform: "scale(1)" },
        },
      },
      backdropBlur: {
        "ios": "20px",
      },
    },
  },
  plugins: [],
};

export default config;
