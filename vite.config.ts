import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Fixed port: 5173 is Dagohoy Pharmacy and 5174 is JB STORE on this PC.
  server: { port: 5176, strictPort: true },
});
