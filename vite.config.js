import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { viteStaticCopy } from 'vite-plugin-static-copy'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    viteStaticCopy({
      targets: [
        {
          src: 'public/sw.js',
          dest: ''
        },
        {
          src: 'manifest.json',
          dest: ''
        },
        {
          src: 'public/js/app.js',
          dest: 'js'
        },
        {
          src: 'public/js/sw-utils.js',
          dest: 'js'
        },
        {
          src: 'img/',
          dest: 'assets'
        }
      ]
    }),
    react()],
    build: {
      rollupOptions: {
        output: {
          entryFileNames: 'assets/index-001.js'
        }
      }
    }
})
