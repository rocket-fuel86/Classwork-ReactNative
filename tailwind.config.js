/** @type {import('tailwindcss').Config} */
module.exports = {
  // content: ["./src/app/**/*.{js,jsx,ts,tsx}"],
  content: ["./src/app/tabs/windstyles.tsx"],
  presets: [ require('nativewind/preset') ],
  theme: {
    extend: {},
  },
  plugins: [],
}
