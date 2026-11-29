import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project URL needs the repository name as base.
// The workflow below sets it automatically during deployment.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? '/personal-lifeos/' : '/',
})
