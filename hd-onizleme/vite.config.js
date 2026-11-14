import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import klasikHaritalar from './araclar/klasik-haritalar.js';
export default defineConfig({ plugins: [klasikHaritalar(), viteSingleFile()], build: { assetsInlineLimit: 100000000 } });
