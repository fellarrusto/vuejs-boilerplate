// minerva-fe/vite.config.mjs
import { PrimeVueResolver } from '@primevue/auto-import-resolver'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'

// https://vitejs.dev/config/
export default defineConfig({
    optimizeDeps: {
        noDiscovery: true
    },
    plugins: [
        vue(),
        Components({
            resolvers: [PrimeVueResolver()]
        })
    ],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    server: {
        host: '0.0.0.0',
        watch: {
            usePolling: true,
            interval: 500
        },
        proxy: {
            '/api/v1': {
                target: 'http://minerva-bff-api:8000',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api\/v1/, '')
            }
        }
    }
})