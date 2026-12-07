// @ts-check
import { defineConfig, envField } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import legalLinks from './src/lib/legal-links.mjs';

export default defineConfig({
  site: 'https://www.tcmlearn.com',
  output: 'static',
  trailingSlash: 'ignore',
  // 'preserve' builds /terminos as terminos.html so Netlify serves it without a redirect to
  // /terminos/ (specs/002-netlify-hosting/research.md R7).
  build: { format: 'preserve' },
  // Build-time flags, set per Netlify context in netlify.toml (specs/002-netlify-hosting).
  env: {
    schema: {
      SITE_LAUNCHED: envField.boolean({ context: 'server', access: 'public', default: false }),
      PUBLIC_UMAMI_WEBSITE_ID: envField.string({ context: 'server', access: 'public', default: '' }),
    },
  },
  markdown: {
    processor: satteri({ mdastPlugins: [legalLinks] }),
  },
});
