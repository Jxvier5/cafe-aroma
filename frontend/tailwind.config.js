/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cafe: {
          brand: '#6F4E37',    // Marrón café
          crema: '#F8F5F2',    // Fondo claro
          oscuro: '#2B2B2B',   // Texto principal
        }
      }
    },
  },
  plugins: [],
}