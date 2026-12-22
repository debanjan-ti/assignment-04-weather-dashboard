import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/assignment-04-weather-dashboard/',
  plugins: [react()],
});
