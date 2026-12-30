import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative paths, so the built site also works inside a GitHub Pages sub-folder
  base: './',
});
