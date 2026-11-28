/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cs: {
          dark: '#0a0a0f',
          darker: '#050508',
          accent: '#00ff9d',
          gold: '#ffd700',
          red: '#ff3b5c',
        },
      },
    },
  },
  plugins: [],
};
