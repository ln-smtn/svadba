import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ln-smtn.github.io',
  base: '/svadba',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
});
