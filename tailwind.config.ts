import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem", lg: "2.5rem" }, screens: { "2xl": "1320px" } },
    extend: {
      colors: {
        navy: { DEFAULT: "#071A3D", 800: "#0C2554", 700: "#14306A" },
        brand: {
          DEFAULT: "#0B3FB8", // deep corporate blue (primary)
          900: "#06266F",
          800: "#08308C",
          700: "#0B3FB8",
          600: "#1553E0",
          500: "#2F6BF0",
          400: "#5B8DF6", // lighter blue (secondary)
          300: "#93B5FA",
          200: "#C4D6FC",
          100: "#E5EEFE",
          50: "#F3F7FF",
        },
        ink: { DEFAULT: "#1F2633", soft: "#4A5366", mute: "#6B7385" },
        line: "#E3E8F1",
        mist: "#F6F8FB",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.045em" },
      boxShadow: {
        card: "0 1px 2px rgba(7,26,61,.04), 0 8px 24px -12px rgba(7,26,61,.12)",
        lift: "0 2px 4px rgba(7,26,61,.04), 0 24px 48px -20px rgba(11,63,184,.28)",
      },
      keyframes: {
        dash: { to: { strokeDashoffset: "-200" } },
        pulseRing: { "0%": { transform: "scale(.6)", opacity: ".7" }, "100%": { transform: "scale(2.6)", opacity: "0" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: {
        dash: "dash 6s linear infinite",
        pulseRing: "pulseRing 2.4s cubic-bezier(.2,.6,.3,1) infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
