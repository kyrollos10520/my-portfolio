import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative base so the build works both at a domain root AND under a
  // GitHub Pages project subpath (e.g. username.github.io/portfolio-final/).
  // Without this, every absolute "/assets/..." reference silently 404s
  // once deployed anywhere that isn't the domain root — this was the
  // actual cause of "no images on the main page".
  base: './',
  plugins: [react()],
})
