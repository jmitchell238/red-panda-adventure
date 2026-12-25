import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';

const versionFile = readFileSync(new URL('./public/js/config.js', import.meta.url), 'utf-8');
const gameVersion = /GAME_VERSION\s*=\s*'([^']+)'/.exec(versionFile)?.[1] ?? '0.0.000';

export default defineConfig({
  base: '/red-panda-adventure/',
  define: {
    __APP_VERSION__: JSON.stringify(gameVersion),
  },
  build: {
    target: 'safari16',
  },
  server: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
});
