/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#ffffff",
        surface: "#f7f8fa",
        surface2: "#eef1f5",
        ink: "#10151c",
        ink2: "#3c4654",
        muted: "#6b7683",
        line: "#e4e8ee",
        lineSoft: "#eef0f4",
        accent: "#2d4ad0",
        accentSoft: "#eef1fd",
        signal: "#0f7a5a",
        signalSoft: "#e9f6f1",
        amber: "#b4700c",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "Trebuchet MS", "sans-serif"],
        sans: ['"Source Serif 4"', "Georgia", "Cambria", "Times New Roman", "serif"],
        ui: ['"IBM Plex Sans"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Consolas", "monospace"],
      },
      maxWidth: { page: "1160px" },
      boxShadow: {
        card: "0 1px 2px rgba(16,21,28,0.04), 0 12px 32px -16px rgba(16,21,28,0.08)",
        "card-hover": "0 4px 12px rgba(16,21,28,0.05), 0 22px 48px -18px rgba(45,74,208,0.14)",
        glow: "0 8px 24px -6px rgba(45,74,208,0.45)",
      },
      keyframes: {
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
      animation: { blink: "blink 1.1s steps(1) infinite" },
    },
  },
  plugins: [],
};
