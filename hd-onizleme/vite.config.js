import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import klasikHaritalar from './araclar/klasik-haritalar.js';
import klasikKopru from './araclar/klasik-kopru.js';
export default defineConfig({ plugins: [klasikKopru(), klasikHaritalar(), viteSingleFile()], build: { assetsInlineLimit: 100000000 } });
