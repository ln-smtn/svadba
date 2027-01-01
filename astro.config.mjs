import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ivanelenalove.ru',
  base: '/',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
});
