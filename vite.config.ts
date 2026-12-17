import { defineConfig } from 'vite'; import react from '@vitejs/plugin-react'; import { viteSingleFile } from 'vite-plugin-singlefile';
export default defineConfig({ root: 'demo', publicDir: false, plugins: [react(), viteSingleFile()], build: { outDir: '../dist-demo', emptyOutDir: true, assetsInlineLimit: 1e8, chunkSizeWarningLimit: 1e5 } });
