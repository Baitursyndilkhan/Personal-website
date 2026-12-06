// @ts-check
import { defineConfig } from 'astro/config';

// Static output for InfinityFree (plain Apache hosting, no Node at runtime).
export default defineConfig({
  site: 'https://adilkhan-baitursyn.infinityfree.io',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
