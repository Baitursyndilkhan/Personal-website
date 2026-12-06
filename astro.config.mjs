// @ts-check
import { defineConfig } from 'astro/config';

// Static output for InfinityFree (plain Apache hosting, no Node at runtime).
export default defineConfig({
  site: 'https://example.invalid', // TODO(T8): replace with the InfinityFree HTTPS subdomain
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
