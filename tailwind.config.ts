import type { Config } from "tailwindcss";
const c = (v: string) => `rgb(var(--c-${v}) / <alpha-value>)`;
// Colors come from CSS variables (src/app/globals.css) so light and dark themes share one set of class names.
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: c("bg"), surface: c("surface"), fg: c("fg"), muted: c("muted"), line: c("line"),
        brand: c("brand"), onbrand: c("onbrand"), leaf: c("leaf"), gold: c("gold"), forest: "#0f3d1e" },
      fontFamily: {
        display: ['"Outfit Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
