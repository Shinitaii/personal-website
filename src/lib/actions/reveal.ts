export type RevealOptions = {
	delay?: number;
	variant?: 'fade-up' | 'fade-scale';
};

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	if (typeof window === 'undefined') {
		return {};
	}

	if (options.variant) {
		node.setAttribute('data-reveal-variant', options.variant);
	}

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reducedMotion || typeof IntersectionObserver === 'undefined') {
		node.setAttribute('data-reveal', 'visible');
		return {};
	}

	if (options.delay) {
		node.style.setProperty('--reveal-delay', `${options.delay}ms`);
	}

	const syncVisibility = () => {
		const rect = node.getBoundingClientRect();
		if (rect.top <= window.innerHeight * 0.96 && rect.bottom >= 0) {
			node.setAttribute('data-reveal', 'visible');
		} else if (rect.bottom < 0) {
			node.setAttribute('data-reveal', 'hidden-top');
		} else {
			node.setAttribute('data-reveal', 'hidden-bottom');
		}
	};

	syncVisibility();

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.setAttribute('data-reveal', 'visible');
				} else if (entry.boundingClientRect.bottom <= 0) {
					node.setAttribute('data-reveal', 'hidden-top');
				} else if (entry.boundingClientRect.top >= window.innerHeight) {
					node.setAttribute('data-reveal', 'hidden-bottom');
				}
			}
		},
		{
			threshold: 0.01,
			rootMargin: '0px 0px -8px 0px'
		}
	);

	observer.observe(node);

	const handleHashChange = () => {
		window.requestAnimationFrame(syncVisibility);
	};
	window.addEventListener('hashchange', handleHashChange);

	return {
		destroy() {
			observer.disconnect();
			window.removeEventListener('hashchange', handleHashChange);
		}
	};
}
