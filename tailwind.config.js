/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./pages/**/*.html",
    "./components/**/*.html",
    "./js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        // Surface Layer - Dark Mode
        "core": {
          "deep": "#0B0F14",      // Primary background
          "layer": "#111827",     // Section layers
          "interactive": "#1F2937" // Interactive/Hover states
        },
        // Typography
        "text": {
          "main": "#E5E7EB",      // Primary text
          "muted": "#9CA3AF",     // Secondary text
          "dim": "#6B7280"        // Tertiary text
        },
        // Accent Colors - Indian & AI Theme
        "saffron": "#FF9933",     // High-impact interactions
        "ashoka": {
          "green": "#22C55E"      // Success/Active states
        },
        "cyber": {
          "cyan": "#22D3EE"       // Neural connections/Glows
        }
      },
      boxShadow: {
        // Glow effects
        "glow-cyan": "0 0 15px rgba(34, 211, 238, 0.3)",
        "glow-cyan-lg": "0 0 30px rgba(34, 211, 238, 0.5)",
        "glow-saffron": "0 0 15px rgba(255, 153, 51, 0.2)",
      },
      backgroundImage: {
        // Subtle gradient overlays
        "gradient-core": "linear-gradient(135deg, #0B0F14 0%, #111827 50%, #1F2937 100%)",
      }
    },
  },
  plugins: [],
}
