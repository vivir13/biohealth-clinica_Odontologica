import type { Config } from 'tailwindcss'

const config: Config = {
  // En v4 esto se hereda del CSS, pero lo dejamos por compatibilidad
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {}, // Deja que el @theme de globals.css maneje esto
  },
  plugins: [],
}
export default config
