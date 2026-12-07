/** Content collections. `legal` holds the app's legal texts, copied by `npm run legal:sync`. */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
});

export const collections = { legal };
