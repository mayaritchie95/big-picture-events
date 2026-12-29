import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps asset paths relative, so the build works on GitHub Pages
// (username.github.io/repo-name/) and on any other static host.
export default defineConfig({
  base: './',
  plugins: [react()],
});
