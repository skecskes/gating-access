import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Keep the variable names and output folder used before the move to Vite.
  envPrefix: 'REACT_APP_',
  build: { outDir: 'build' },
  server: { port: 3000 },
  test: { environment: 'jsdom', setupFiles: './src/setupTests.js' },
});
