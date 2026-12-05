/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      yekan: ["yekan"],
      vazir: ["vazir"],
    },
    screens: {
      "max-sm": "320px",
      "max-sm2": "360px",
      "max-sm3": "390px",
      "max-sm4": "420px",
      "sm": "481px",
      'md': "641px",
      "md2": "768px",
      "md3": "900px",
      "lg2": "918px",
      "lg": "961px",
      "xl": "1025px",
      "2xl": "1100px",
      "3xl": "1250px",
      "4xl": "1400px",
      "5xl": "1640px",
    },
    extend: {
      colors: {
        // رنگ برند هر کافه؛ از template_data.brand_color در MainLayout مقداردهی می‌شود
        brand: "var(--brand-color)",
      },
    },
  },
  plugins: [],
};
