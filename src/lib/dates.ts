/** Parse YYYY-MM-DD as a local calendar date (avoids UTC midnight shifting the displayed day). */
export function parseLocalDate(isoDate: string): Date {
	const parts = isoDate.split('-').map(Number);
	if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
		return new Date(isoDate);
	}
	const [y, m, d] = parts;
	return new Date(y, m - 1, d);
}
