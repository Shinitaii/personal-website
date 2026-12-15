import { describe, expect, it } from 'vitest';
import { formatPeriod, isOngoing } from './period';

describe('period formatting helpers', () => {
	it('treats missing endPeriod as ongoing', () => {
		expect(isOngoing(undefined)).toBe(true);
		expect(isOngoing('2026-05-01')).toBe(false);
	});

	it('formats completed and ongoing date ranges consistently', () => {
		expect(formatPeriod('2026-02-01', '2026-05-01')).toBe('Feb 2026 - May 2026');
		expect(formatPeriod('2026-05-01')).toBe('May 2026 - Present');
	});
});
