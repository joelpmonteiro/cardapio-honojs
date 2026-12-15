import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [cloudflare()],
  assetsInclude:['public/css/styles.css'],
  build: {
    minify: true
  }
})
