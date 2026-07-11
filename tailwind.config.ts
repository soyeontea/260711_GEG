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
        pokemon: {
          yellow: {
            light: "#FFFCE6",
            DEFAULT: "#FFCC00",
            dark: "#D4A800",
          },
          blue: {
            light: "#EBF3FF",
            DEFAULT: "#3D7DCA",
            dark: "#1B53BA",
            navy: "#0A285F",
          },
        },
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-15px)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        floatBgSlow: {
          "0%, 100%": { transform: "translate(0px, 0px) rotate(0deg)" },
          "50%": { transform: "translate(20px, -20px) rotate(180deg)" },
        },
        floatBgMedium: {
          "0%, 100%": { transform: "translate(0px, 0px) rotate(0deg)" },
          "50%": { transform: "translate(-20px, 20px) rotate(-180deg)" },
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        fadeInUp: "fadeInUp 0.8s ease-out forwards",
        floatBgSlow: "floatBgSlow 25s ease-in-out infinite",
        floatBgMedium: "floatBgMedium 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
