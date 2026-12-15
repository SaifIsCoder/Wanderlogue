import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Lato", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        forest: {
          DEFAULT: "hsl(161 39% 17%)",
          light: "hsl(161 30% 25%)",
          dark: "hsl(161 45% 10%)",
        },
        sand: {
          DEFAULT: "hsl(38 55% 80%)",
          light: "hsl(38 55% 92%)",
          dark: "hsl(38 40% 65%)",
        },
        coral: {
          DEFAULT: "hsl(0 100% 71%)",
          dark: "hsl(0 85% 60%)",
        },
        gold: "hsl(43 70% 60%)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.5)", opacity: "0.7" },
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-forest": "linear-gradient(135deg, hsl(161 45% 10%), hsl(161 30% 25%))",
        "gradient-sand": "linear-gradient(135deg, hsl(38 55% 92%), hsl(38 55% 80%))",
        "gradient-hero": "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(26,60,52,0.75) 100%)",
        "gradient-card": "linear-gradient(to top, rgba(26,60,52,0.95) 0%, rgba(26,60,52,0.3) 60%, transparent 100%)",
        "gradient-coral": "linear-gradient(135deg, hsl(0 100% 71%), hsl(0 85% 60%))",
      },
      boxShadow: {
        forest: "0 10px 30px -10px rgba(26,60,52,0.4)",
        coral: "0 8px 25px -8px rgba(255,107,107,0.5)",
        sand: "0 8px 25px -8px rgba(232,213,176,0.6)",
        card: "0 4px 20px rgba(0,0,0,0.08)",
        "card-hover": "0 15px 40px rgba(0,0,0,0.15)",
      },
    },
  },
} satisfies Config;
