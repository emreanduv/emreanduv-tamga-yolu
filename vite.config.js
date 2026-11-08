import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// Tek dosya derleme: dist/index.html her şeyi içerir (mağaza paketleri ve paylaşım için)
export default defineConfig({ base: './', plugins: [viteSingleFile()], build: { outDir: 'dist', assetsInlineLimit: 100000000 } });
