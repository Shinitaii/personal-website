import { describe, expect, it } from 'vitest';
import {
	MAX_ZOOM,
	MIN_ZOOM,
	clampPan,
	clampZoom,
	getNextIndex,
	getPrevIndex,
	stepZoom,
	wrapIndex
} from './imagePreview';

describe('imagePreview helpers', () => {
	it('clamps zoom within supported bounds and handles non-finite inputs', () => {
		expect(clampZoom(0.2)).toBe(MIN_ZOOM);
		expect(clampZoom(10)).toBe(MAX_ZOOM);
		expect(clampZoom(Number.NaN)).toBe(MIN_ZOOM);
		expect(clampZoom(2.25)).toBe(2.25);
	});

	it('steps zoom in and out cleanly', () => {
		expect(stepZoom(1, 'in')).toBe(1.5);
		expect(stepZoom(1.5, 'out')).toBe(1);
		expect(stepZoom(MIN_ZOOM, 'out')).toBe(MIN_ZOOM);
		expect(stepZoom(MAX_ZOOM, 'in')).toBe(MAX_ZOOM);
	});

	it('resets pan to origin at minimum zoom and clamps when zoomed in', () => {
		expect(clampPan({ x: 100, y: -50 }, 1, 800, 600)).toEqual({ x: 0, y: 0 });
		expect(clampPan({ x: 500, y: -500 }, 2, 800, 600)).toEqual({ x: 400, y: -300 });
		expect(clampPan({ x: 120, y: -80 }, 2, 800, 600)).toEqual({ x: 120, y: -80 });
	});

	it('wraps gallery indices for next/prev navigation', () => {
		expect(wrapIndex(-1, 3)).toBe(2);
		expect(wrapIndex(3, 3)).toBe(0);
		expect(wrapIndex(0, 0)).toBe(-1);
		expect(getNextIndex(2, 3)).toBe(0);
		expect(getPrevIndex(0, 3)).toBe(2);
	});
});
