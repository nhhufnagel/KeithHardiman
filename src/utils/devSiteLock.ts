import { loadEnv } from 'vite';

/**
 * Lock state for the dev preview gate. Uses loadEnv + process.env so it works in
 * `astro dev` (SSR bundle often does not expose arbitrary process.env.* literals).
 */
export function getDevSiteLockState(): { active: boolean; password: string } {
	const cwd = process.cwd();
	const mode = process.env.NODE_ENV === 'production' ? 'production' : 'development';
	const fromFiles = loadEnv(mode, cwd, '');
	const e = { ...fromFiles, ...process.env } as Record<string, string | undefined>;
	const password = e.DEV_SITE_PASSWORD ?? '';
	const active = e.PUBLIC_DEV_SITE_LOCK === 'true' && Boolean(password);
	return { active, password };
}
