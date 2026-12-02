import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps asset paths relative, so the site works whether it is served
// from https://<user>.github.io/  OR  https://<user>.github.io/<repo>/
export default defineConfig({
  plugins: [react()],
  base: './',
  // The footer's "Last updated" date is the build date.
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
})
