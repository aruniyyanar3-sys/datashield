/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "#e5e7eb",
        input: "#e5e7eb",
        ring: "#2563eb",

        background: "#f8fafc",
        foreground: "#0f172a",

        primary: {
          DEFAULT: "#2563eb",
          foreground: "#ffffff",
        },

        secondary: {
          DEFAULT: "#6366f1",
          foreground: "#ffffff",
        },

        destructive: {
          DEFAULT: "#dc2626",
          foreground: "#ffffff",
        },

        muted: {
          DEFAULT: "#f1f5f9",
          foreground: "#64748b",
        },

        accent: {
          DEFAULT: "#f1f5f9",
          foreground: "#0f172a",
        }
      },

      borderRadius: {
        lg: "0.5rem",
        md: "calc(0.5rem - 2px)",
        sm: "calc(0.5rem - 4px)",
      }
    },
  },
  plugins: [],
}