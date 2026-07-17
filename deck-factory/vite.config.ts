import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// App del Presenter (HTML interactivo con @remotion/player).
// Remotion Studio y el render MP4 NO usan Vite; usan el bundler propio de Remotion.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5178, open: true },
  build: { outDir: 'dist-player' },
})
