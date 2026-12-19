// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import { cacheCloudflare } from '@astrojs/cloudflare/cache';

// https://astro.build/config
export default defineConfig({
  site: 'https://agenciadigilopes.com.br',
  // 'compile': optimize images with Sharp at build time (prerendered pages only),
  // avoiding the default Cloudflare Images binding (D2: free tier only).
  adapter: cloudflare({ imageService: 'compile' }),
  cache: {
    provider: cacheCloudflare(),
  },
});
