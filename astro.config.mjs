// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

// Set PUBLIC_SITE_URL in .env for production canonical URLs and OG tags (e.g. https://yoursite.com)
export default defineConfig(({ mode }) => {
	const fileEnv = loadEnv(mode, process.cwd(), '');
	/** Shell / CI vars are not in loadEnv() alone; merge so `PUBLIC_DEV_SITE_LOCK=true npm run build` works */
	const env = { ...fileEnv, ...process.env };
	const lockRequested = env.PUBLIC_DEV_SITE_LOCK === 'true';
	const hasPassword = Boolean(env.DEV_SITE_PASSWORD);

	if (lockRequested && !hasPassword) {
		console.warn(
			'[dev-site-lock] PUBLIC_DEV_SITE_LOCK is true but DEV_SITE_PASSWORD is empty. Set DEV_SITE_PASSWORD in .env (not committed) so the gate can verify access.',
		);
	}

	return {
		site: env.PUBLIC_SITE_URL || process.env.PUBLIC_SITE_URL,
	};
});
