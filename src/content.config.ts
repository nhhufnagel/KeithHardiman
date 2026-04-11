import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const biography = defineCollection({
	loader: glob({ base: './src/content/biography', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
	}),
});

export const collections = {
	biography,
};
