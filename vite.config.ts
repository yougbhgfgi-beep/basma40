import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'memories/*'],
      manifest: {
        name: 'حكايتنا في شتاء وردي | BASMA DESIGN',
        short_name: 'حكايتنا',
        description: 'تجربة كريسماس رومانسية كرتونية لطيفة من BASMA DESIGN',
        theme_color: '#A63E5D',
        background_color: '#FFF8F6',
        lang: 'ar',
        dir: 'rtl',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,jpg,jpeg,png,mp3,mp4,woff2}'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024
      }
    })
  ],
})
