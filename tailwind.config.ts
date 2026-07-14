import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0B1F3A",
        electric: "#0D6EFD",
        steel: "#6B7280",
        charcoal: "#1F2937",
        section: "#F5F7FA",
        recycled: "#0E8F5A",
        platinum: "#E5E7EB",
        champagne: "#D6B46A"
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"]
      },
      boxShadow: {
        premium: "0 24px 80px rgba(11, 31, 58, 0.14)",
        card: "0 18px 55px rgba(11, 31, 58, 0.10)",
        glow: "0 20px 70px rgba(13, 110, 253, 0.18)",
        line: "0 1px 0 rgba(11, 31, 58, 0.08)"
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(135deg, #0B1F3A 0%, #0D6EFD 100%)",
        "steel-grid":
          "linear-gradient(rgba(11, 31, 58, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(11, 31, 58, 0.05) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
