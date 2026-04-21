/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 50px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(59,130,246,0.14) 0%, rgba(16,185,129,0.12) 48%, rgba(255,255,255,0.96) 100%)',
      },
    },
  },
  plugins: [],
};
