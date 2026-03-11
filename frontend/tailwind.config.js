/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fintech: {
          dark: "#0a0b10",
          card: "#12141c",
          border: "#1e2230",
          accent: "#4f46e5",
          approved: "#10b981",
          rejected: "#ef4444",
        }
      }
    },
  },
  plugins: [],
}
