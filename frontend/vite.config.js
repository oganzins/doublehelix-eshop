/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: './src/test/setup.ts',
        fileParallelism: false,
        alias: {
            '@mui/icons-material': resolve(__dirname, 'src/test/stubs/mui-icons.ts'),
        },
    },
    server: {
        port: 5173,
        proxy: {
            '/api': {
                target: 'http://localhost:8080',
                rewrite: function (path) { return path.replace(/^\/api/, ''); },
            },
        },
    },
});
