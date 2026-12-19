export const MIN_ZOOM = 1;
export const MAX_ZOOM = 4;
export const ZOOM_STEP = 0.5;

export type PanOffset = {
	x: number;
	y: number;
};

/**
 * Clamps a zoom factor to the supported preview range.
 */
export function clampZoom(zoom: number, min = MIN_ZOOM, max = MAX_ZOOM): number {
	if (!Number.isFinite(zoom)) return min;
	const clamped = Math.min(max, Math.max(min, zoom));
	return Math.round(clamped * 100) / 100;
}

/**
 * Steps the zoom level up or down by `step`, clamped to `[min, max]`.
 */
export function stepZoom(
	current: number,
	direction: 'in' | 'out',
	step = ZOOM_STEP,
	min = MIN_ZOOM,
	max = MAX_ZOOM
): number {
	const delta = direction === 'in' ? step : -step;
	return clampZoom(current + delta, min, max);
}

/**
 * Clamps a pan offset so the zoomed image stays anchored within reasonable bounds
 * relative to its base rendered dimensions and current zoom level.
 */
export function clampPan(
	offset: PanOffset,
	zoom: number,
	baseWidth: number,
	baseHeight: number
): PanOffset {
	if (zoom <= MIN_ZOOM || baseWidth <= 0 || baseHeight <= 0) {
		return { x: 0, y: 0 };
	}

	const maxX = Math.max(0, (baseWidth * (zoom - 1)) / 2);
	const maxY = Math.max(0, (baseHeight * (zoom - 1)) / 2);

	return {
		x: Math.min(maxX, Math.max(-maxX, offset.x)),
		y: Math.min(maxY, Math.max(-maxY, offset.y))
	};
}

/**
 * Returns the wrapped index when moving forward or backward in a gallery.
 */
export function wrapIndex(index: number, total: number): number {
	if (total <= 0) return -1;
	return ((index % total) + total) % total;
}

export function getNextIndex(current: number, total: number): number {
	return wrapIndex(current + 1, total);
}

export function getPrevIndex(current: number, total: number): number {
	return wrapIndex(current - 1, total);
}
