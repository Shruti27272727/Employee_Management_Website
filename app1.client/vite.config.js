import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        open: true,
        strictPort: true,
        https: false, // use http locally
        proxy: {
            '/api': {
                target: 'http://localhost:5149', // http!
                secure: false,
                changeOrigin: true,
                // keep rewrite commented out
                // rewrite: (path) => path.replace(/^\/api/, ''),
            },
        },
    },
    define: {
        'process.env': {},
    },
});
