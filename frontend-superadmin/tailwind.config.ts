import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx,scss}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config