/** @type {import('tailwindcss').Config} */
export default {
  important: true,
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx}',
    './src/components/ui/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        pretendard: ['Pretendard', 'sans-serif'],
      },
    },
  },
  future: {
    hoverOnlyWhenSupported: false,
  },
  experimental: {
    optimizeUniversalDefaults: true,
  },
};
