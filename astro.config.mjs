import { defineConfig } from 'astro/config';

export default defineConfig({
  scopedStyleStrategy: 'where',
  server: {
    host: true
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: {
      prefixDefaultLocale: false
    }
  }
});
