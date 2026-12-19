import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // www is the served host (the apex 308-redirects to it), so canonical URLs, og:url and the
  // sitemap must use it: a canonical that redirects is a mixed signal to search engines.
  site: 'https://www.dirthaven.net',
});
