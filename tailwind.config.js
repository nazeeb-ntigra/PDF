/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#362E6C",
        secondary: "#E83A6F",
        background: "#FCFAF6",
        card: "#FFFFFF",
        text: {
          primary: "#23213D",
          secondary: "#94A3B8",
        }
      },
      boxShadow: {
        card: "0 1px 4px rgba(0,0,0,0.03)",
        'card-hover': "0 4px 12px rgba(0,0,0,0.08)",
      }
    },
  },
  plugins: [],
}