import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Vite Configuration
 * Includes:
 * - React plugin with Babel compiler for optimized React 19 compilation
 * - Tailwind CSS integration for utility-first styling
 */
export default defineConfig({
  plugins: [
    // React plugin with compiler for better performance
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    // Tailwind CSS integration for utility-based styling
    tailwindcss(),
  ],
})
