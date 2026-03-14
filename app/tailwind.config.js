/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#2D5BFF",
        "on-primary": "#FFFFFF",
        "primary-container": "#E9EFFF",
        "on-primary-container": "#001A72",
        "secondary": "#5C5E65",
        "surface": "#FFFFFF",
        "on-surface": "#1A1C1E",
        "surface-variant": "#E1E2E8",
        "on-surface-variant": "#44474E",
        "outline": "#74777F",
        "background": "#F8F9FF",
        "surface-container-low": "#f0f1f3",
        "surface-container": "#e7e8eb",
        "surface-container-high": "#e1e2e5",
        "surface-container-highest": "#dbdde0",
        "surface-container-lowest": "#ffffff"
      },
      fontFamily: {
        "headline": ["Plus Jakarta Sans", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Inter", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "0.5rem",
        "xl": "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
