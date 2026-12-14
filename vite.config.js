import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves project sites from /<repo>/. The deploy workflow sets
// VITE_BASE_PATH=/<repo>/. The "./" default makes the build work from any folder.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react()],
});
