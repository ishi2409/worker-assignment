/**
 * Tailwind CSS Configuration
 * Customizes default Tailwind theme with project-specific fonts, spacing, and animations
 */
module.exports = {
  // Scan these files for class names to include in final CSS bundle
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Define custom fonts used throughout the project
      fontFamily: {
        inter: ['Inter', 'sans-serif'],      // Body text and UI elements
        urbanist: ['Urbanist', 'sans-serif'], // Headings and display text
      },
      // Add custom spacing values not in default Tailwind
      spacing: {
        '15': '60px',   // Container padding on desktop
        '25': '100px',  // Large container padding on extra large screens
      },
      // Custom animations for page transitions and interactions
      animation: {
        'fadeIn': 'fadeIn 0.2s ease-in-out',
      },
      // Define keyframes for custom animations
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },   // Start: hidden and above
          '100%': { opacity: '1', transform: 'translateY(0)' },    // End: visible and in place
        },
      },
    },
  },
  plugins: [],
}