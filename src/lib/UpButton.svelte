<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from '@iconify/svelte';

	let visible = $state(false);

	onMount(() => {
		const onScroll = () => {
			visible = window.scrollY > 420;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener('scroll', onScroll);
	});

	function backToTop() {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
	}
</script>

{#if visible}
	<button
		type="button"
		onclick={backToTop}
		aria-label="Back to top"
		title="Back to top"
		class="fixed right-5 bottom-5 z-40 inline-flex h-12 min-h-[44px] w-12 min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#dce1ea]/30 bg-[#111318] text-[#faf9f6] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1e3a5f] active:translate-y-0 sm:right-7 sm:bottom-7"
	>
		<Icon icon="lucide:arrow-up" width="20" aria-hidden="true" />
	</button>
{/if}
