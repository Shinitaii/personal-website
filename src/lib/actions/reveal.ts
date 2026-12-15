export function reveal(node: HTMLElement, options: { delay?: number } = {}) {
	if (typeof window === 'undefined') {
		return {};
	}

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reducedMotion || typeof IntersectionObserver === 'undefined') {
		node.setAttribute('data-reveal', 'visible');
		return {};
	}

	if (options.delay) {
		node.style.setProperty('--reveal-delay', `${options.delay}ms`);
	}

	const rect = node.getBoundingClientRect();
	if (rect.top <= window.innerHeight * 0.92 && rect.bottom >= 0) {
		node.setAttribute('data-reveal', 'visible');
	} else if (rect.bottom < 0) {
		node.setAttribute('data-reveal', 'hidden-top');
	} else {
		node.setAttribute('data-reveal', 'hidden-bottom');
	}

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
			threshold: 0.05,
			rootMargin: '0px 0px -24px 0px'
		}
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
