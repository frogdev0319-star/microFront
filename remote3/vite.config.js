import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
    plugins: [
        vue(),
        federation({
            name: 'remote3',
            filename: 'remoteEntry.js',
            exposes: {
                './App': './src/App.vue',
                './Counter': './src/components/Counter.vue',
            },
            shared: ['vue'],
        }),
    ],
    server: {
        port: 3003,
        cors: true,
    },
    preview: {
        port: 3003,
        cors: true,
    },
    build: {
        modulePreload: false,
        target: 'esnext',
        minify: false,
        cssCodeSplit: false,
    },
});
