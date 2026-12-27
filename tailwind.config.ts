import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        primary: "hsl(var(--primary))",
        "primary-foreground": "hsl(var(--primary-foreground))",
        secondary: "hsl(var(--secondary))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Hind Siliguri", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Noto Serif Bengali", "Georgia", "serif"],
        sans: ["var(--font-body)", "Hind Siliguri", "system-ui", "sans-serif"],
        bangla: ["var(--font-bangla)", "Noto Sans Bengali", "sans-serif"],
        mono: ["var(--font-mono)", "Hind Siliguri", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
