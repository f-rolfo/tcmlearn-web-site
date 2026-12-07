// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import legalLinks from './src/lib/legal-links.mjs';

export default defineConfig({
  site: 'https://www.tcmlearn.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  markdown: {
    processor: satteri({ mdastPlugins: [legalLinks] }),
  },
});
