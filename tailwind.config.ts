import type { Config } from "tailwindcss";

export default {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Public Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Anybody', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        background:    "var(--background)",
        foreground:    "var(--foreground)",
        surface:       "var(--surface)",
        "surface-2":   "var(--surface-2)",
        rule:          "var(--rule)",
        muted:         "var(--muted)",
        accent:        "var(--accent)",
        "accent-ink":  "var(--accent-ink)",
        moss:          "var(--moss)",
      },
    },
  },
  plugins: [],
} satisfies Config;
