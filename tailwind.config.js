/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#004831",
        secondary: "#afca31",
        light: "#f5f5f5",
        "text-gray": "#9e9e9e",
        neutral: "#4b4b4b",
      },
    },
  },
  plugins: [],
};
