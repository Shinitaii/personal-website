export function reveal(node: HTMLElement, options: { delay?: number } = {}) {
	if (typeof window === 'undefined') {
		return {};
	}

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reducedMotion || typeof IntersectionObserver === 'undefined') {
		node.setAttribute('data-reveal', 'true');
		return {};
	}

	if (options.delay) {
		node.style.setProperty('--reveal-delay', `${options.delay}ms`);
	}

	const rect = node.getBoundingClientRect();
	if (rect.top <= window.innerHeight * 0.92) {
		node.setAttribute('data-reveal', 'true');
		return {};
	}

	node.setAttribute('data-reveal', 'false');

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.setAttribute('data-reveal', 'true');
					observer.unobserve(node);
				}
			}
		},
		{
			threshold: 0.08,
			rootMargin: '0px 0px -32px 0px'
		}
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
