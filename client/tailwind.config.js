/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface": "#fbf9f4",
        "surface-dim": "#dbdad5",
        "surface-bright": "#fbf9f4",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f5f3ee",
        "surface-container": "#f0eee9",
        "surface-container-high": "#eae8e3",
        "surface-container-highest": "#e4e2dd",
        "surface-variant": "#e4e2dd",
        "on-surface": "#1b1c19",
        "on-surface-variant": "#444748",
        "inverse-surface": "#30312e",
        "inverse-on-surface": "#f2f1ec",
        "outline": "#747878",
        "outline-variant": "#c4c7c7",
        "surface-tint": "#5f5e5e",
        "primary": "#181919",
        "on-primary": "#ffffff",
        "primary-container": "#2d2d2d",
        "on-primary-container": "#959494",
        "inverse-primary": "#c8c6c6",
        "secondary": "#6b5c4c",
        "on-secondary": "#ffffff",
        "secondary-container": "#f4dfcb",
        "on-secondary-container": "#716252",
        "tertiary": "#0b1d04",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#1f3216",
        "on-tertiary-container": "#859b76",
        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        "background": "#fbf9f4",
        "on-background": "#1b1c19",
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "bolt": "80px",
        "stitch": "8px",
        "thread": "4px",
        "layer": "48px",
        "fold": "24px",
        "weave": "16px"
      },
      fontFamily: {
        "display-lg": ["Playfair Display", "serif"],
        "display-lg-mobile": ["Playfair Display", "serif"],
        "headline-md": ["Playfair Display", "serif"],
        "headline-sm": ["Playfair Display", "serif"],
        "body-lg": ["Montserrat", "sans-serif"],
        "body-md": ["Montserrat", "sans-serif"],
        "label-sm": ["Montserrat", "sans-serif"]
      }
    },
  },
  plugins: [],
}
