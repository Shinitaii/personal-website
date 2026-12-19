<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import AccessibilityMenu from '$lib/components/AccessibilityMenu.svelte';
	import '../app.css';

	let { children } = $props();

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<div id="top">
	<a href="#main-content" class="skip-link">Skip to main content</a>
	{@render children()}
	<AccessibilityMenu />
</div>
