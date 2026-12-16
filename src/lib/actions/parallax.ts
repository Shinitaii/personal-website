export type ParallaxOptions = {
	/**
	 * Relative vertical shift multiplier.
	 * Negative moves opposite scroll; positive moves with scroll.
	 */
	speed?: number;
	/** Maximum vertical pixel offset in either direction. */
	maxOffset?: number;
	/** Minimum viewport width (px) at which parallax is active. */
	minWidth?: number;
};

type ActiveEntry = {
	node: HTMLElement;
	speed: number;
	maxOffset: number;
	minWidth: number;
	visible: boolean;
};

const activeEntries = new Set<ActiveEntry>();
let rafId: number | null = null;
let listenersAttached = false;

function updateParallax() {
	rafId = null;
	const viewportHeight = window.innerHeight || 1;
	const viewportWidth = window.innerWidth;

	for (const entry of activeEntries) {
		if (!entry.visible) continue;

		if (viewportWidth < entry.minWidth) {
			entry.node.style.setProperty('--parallax-y', '0px');
			continue;
		}

		const rect = entry.node.getBoundingClientRect();
		const elementCenter = rect.top + rect.height / 2;
		const viewportCenter = viewportHeight / 2;
		const normalized = (elementCenter - viewportCenter) / viewportHeight;
		const rawOffset = normalized * entry.speed * 100;
		const clamped = Math.max(-entry.maxOffset, Math.min(entry.maxOffset, rawOffset));
		entry.node.style.setProperty('--parallax-y', `${clamped.toFixed(2)}px`);
	}
}

function scheduleUpdate() {
	if (rafId !== null) return;
	rafId = window.requestAnimationFrame(updateParallax);
}

function attachGlobalListeners() {
	if (listenersAttached) return;
	listenersAttached = true;
	window.addEventListener('scroll', scheduleUpdate, { passive: true });
	window.addEventListener('resize', scheduleUpdate, { passive: true });
}

function detachGlobalListenersIfEmpty() {
	if (!listenersAttached || activeEntries.size > 0) return;
	listenersAttached = false;
	window.removeEventListener('scroll', scheduleUpdate);
	window.removeEventListener('resize', scheduleUpdate);
	if (rafId !== null) {
		window.cancelAnimationFrame(rafId);
		rafId = null;
	}
}

export function parallax(node: HTMLElement, options: ParallaxOptions = {}) {
	if (typeof window === 'undefined') {
		return {};
	}

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reducedMotion || typeof IntersectionObserver === 'undefined') {
		node.style.setProperty('--parallax-y', '0px');
		return {};
	}

	const entry: ActiveEntry = {
		node,
		speed: options.speed ?? -0.25,
		maxOffset: options.maxOffset ?? 36,
		minWidth: options.minWidth ?? 768,
		visible: false
	};

	activeEntries.add(entry);
	attachGlobalListeners();

	const observer = new IntersectionObserver(
		(entries) => {
			for (const ioEntry of entries) {
				entry.visible = ioEntry.isIntersecting;
			}
			if (entry.visible) {
				scheduleUpdate();
			}
		},
		{ rootMargin: '120px 0px 120px 0px', threshold: 0 }
	);

	observer.observe(node);

	return {
		update(next: ParallaxOptions = {}) {
			entry.speed = next.speed ?? -0.25;
			entry.maxOffset = next.maxOffset ?? 36;
			entry.minWidth = next.minWidth ?? 768;
			scheduleUpdate();
		},
		destroy() {
			observer.disconnect();
			activeEntries.delete(entry);
			node.style.removeProperty('--parallax-y');
			detachGlobalListenersIfEmpty();
		}
	};
}
