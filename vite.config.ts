import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';

// https://vitejs.dev/config/
export default defineConfig({
  // Set the base path for deployment to GitHub Pages.
  // This should be the name of your repository.
  base: '/The-one-clinic/',
  plugins: [react()],
  resolve: {
    alias: {
      // FIX: `__dirname` is not available in ES modules.
      // Use `import.meta.url` to get the current module's URL and derive the directory path.
      '@': path.resolve(path.dirname(fileURLToPath(import.meta.url)), '.'),
    },
  },
});