import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://3guys.chat',
  // Inline the one shared stylesheet so no request blocks the first paint (Rampify / Lighthouse finding).
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/thanks/') })],
});
