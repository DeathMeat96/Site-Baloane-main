/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  
  theme: {
    screens: {
      '2xs': { 'raw': '(max-height: 650px)' }, // Mobile (iPhone 3 - iPhone XS Max).
      xs: { min: '375px' }, // Mobile (iPhone 3 - iPhone XS Max).
      sm: { min: '530px', max: '896px' }, // Landscape
      md: { min: '897px', max: '1199px' }, // Tablet (matches max: iPad Pro @ 1112px). laptop
      lg: { min: '1200px' }, // Desktop smallest.
      xl: { min: '1680px' }, // Desktop wide.
      '2xl': { min: '1930px' }, // Desktop widescreen. 4k
    },
    
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#ffffff",
      purple: "#CF9FFF",
      black: "#000000",
      lightgrey: "#444245",
      grey: 'rgba(0, 0, 0, 0.55)',
      lightpink: '#F8F7F7',
      pink: '#DF6751',
      carouselbg: '#b57db1',
      bgpink: 'rgba(223, 103, 81, 0.15)',
      darkpink: '#FEEDEA',
      lightblack : '#333333',
      textbl: "#363636",
      footerlinks: 'rgba(54, 54, 54, 0.9)',
      bordertop: 'rgba(105, 120, 131, 0.16)',
      darkgrey: 'rgba(44, 9, 11, 0.8)'
    },
    
    fontSize: {
      xs: ["0.75rem", { lineHeight: "1rem" }],
      sm: ["0.875rem", { lineHeight: "1.25rem" }],
      base: ["1rem", { lineHeight: "1.5rem" }],
      lg: ["1.125rem", { lineHeight: "1.75rem" }],
      xl: ["1.25rem", { lineHeight: "1.75rem" }],
      "2xl": ["1.5rem", { lineHeight: "2rem" }],
      "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
      "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
      "5xl": ["3rem", { lineHeight: "4.25rem" }],
      "6xl": ["3.75rem", { lineHeight: "1" }],
      "7xl": ["4.5rem", { lineHeight: "6.75rem" }],
      "8xl": ["6rem", { lineHeight: "1" }],
      "9xl": ["8rem", { lineHeight: "1" }],
    },
    
    extend: {
      backgroundImage: {
        explosion: 'url("/bg-explosion.png")',
        site: 'url("/site-bg.svg")',
      },
    },
  },
  
  plugins: [],
};
