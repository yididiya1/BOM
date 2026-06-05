import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ---- Brand core ----
        ink: "#141210", // black
        cream: "#FBF3E7", // creamy white (page background)
        paper: "#FFFCF6", // near-white (cards)
        clay: "#E8552B", // orange-red (brand)
        berry: "#6E3DB0", // purple (brand)
        // ---- On-brand tints ----
        plum: "#3F2470", // deep purple
        lilac: "#E6D9F7", // light purple
        peach: "#F9D2BC", // light orange
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        brutal: "6px 6px 0 0 #141210",
        "brutal-lg": "10px 10px 0 0 #141210",
        "brutal-sm": "4px 4px 0 0 #141210",
        "brutal-clay": "6px 6px 0 0 #E8552B",
        "brutal-berry": "6px 6px 0 0 #6E3DB0",
      },
      borderWidth: {
        3: "3px",
        5: "5px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        wiggle: "wiggle 0.4s ease-in-out",
      },
    },
  },
  plugins: [],
};

export default config;
