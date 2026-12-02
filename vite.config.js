import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');

    return {
        plugins: [react()],
        server: {
            proxy: {
                '/api/unsplash': {
                    target: 'https://api.unsplash.com',
                    changeOrigin: true,
                    rewrite: path =>
                        path.replace(/^\/api\/unsplash/, ''),
                    headers: {
                        Authorization: `Client-ID ${env.UNSPLASH_ACCESS_KEY}`
                    }
                }
            }
        }
    }
})
