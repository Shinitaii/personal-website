<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from '@iconify/svelte';
	import { profile } from '$lib/data/profile';
	import { getVisibleProjects } from '$lib/data/projects';

	type HeroStripItem = { slug: string; src: string };

	// Image-only representation for visible projects that have screenshots
	const baseHeroStripItems: HeroStripItem[] = getVisibleProjects().flatMap((project) => {
		const preferredVisual =
			project.visuals?.find((visual) => visual.layout !== 'portrait') ?? project.visuals?.[0];
		if (!preferredVisual) return [];
		return [{ slug: project.slug, src: preferredVisual.src }];
	});

	let heroStripItems = $state<HeroStripItem[]>(baseHeroStripItems);

	onMount(() => {
		const shuffled = [...baseHeroStripItems];
		for (let i = shuffled.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
		}
		heroStripItems = shuffled;
	});

	// Subtle vertical cadence so the backdrop feels editorial rather than a uniform grid
	const tileOffsets = [
		'-translate-y-6',
		'translate-y-8',
		'-translate-y-2',
		'translate-y-6',
		'-translate-y-8',
		'translate-y-4'
	];
</script>

<section
	aria-labelledby="hero-heading"
	class="relative overflow-hidden border-b border-[var(--color-hairline-light)] bg-[var(--color-paper)] text-[var(--color-ink)]"
>
	<!-- Atmospheric Blurred Project Scroller Backdrop (decorative, hidden from AT) -->
	{#if heroStripItems.length > 0}
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 overflow-hidden select-none"
		>
			<div class="absolute inset-0 flex items-center">
				<div class="hero-scroller-track items-center">
					{#each [0, 1] as pass (pass)}
						<div class="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
							{#each heroStripItems as item, index (`${pass}-${item.slug}`)}
								<div
									class={`relative h-[220px] w-[340px] shrink-0 overflow-hidden rounded-3xl sm:h-[300px] sm:w-[480px] lg:h-[21.25rem] lg:w-[35rem] ${tileOffsets[index % tileOffsets.length]}`}
								>
									<img
										src={item.src}
										alt=""
										loading="eager"
										decoding="async"
										class="h-full w-full scale-110 object-cover opacity-55 blur-[2px] saturate-[1.3] sm:opacity-60"
									/>
								</div>
							{/each}
						</div>
					{/each}
				</div>
			</div>

			<!-- Soft paper veil & edge fades to guarantee foreground contrast and editorial depth -->
			<div
				class="absolute inset-0 bg-gradient-to-b from-[var(--color-paper)]/80 via-[var(--color-paper)]/42 to-[var(--color-paper)]/88"
			></div>
			<div
				class="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white via-[var(--color-paper)]/80 to-transparent sm:w-44 lg:w-64"
			></div>
			<div
				class="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white via-[var(--color-paper)]/80 to-transparent sm:w-44 lg:w-64"
			></div>
		</div>
	{/if}

	<div
		class="relative z-10 mx-auto flex max-w-6xl flex-col justify-center px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:max-h-[72rem] lg:min-h-[calc(100vh-4.75rem)] lg:py-16"
	>
		<div class="max-w-4xl">
			<p
				class="mb-4 text-xs font-medium tracking-[0.16em] text-[var(--color-ink-muted)] uppercase sm:text-sm"
			>
				{profile.name} <span aria-hidden="true">·</span>
				{profile.roleTitle}
			</p>

			<h1
				id="hero-heading"
				class="font-display text-[clamp(2.4rem,5.2vw,4.75rem)] leading-[1.03] font-bold tracking-[-0.032em] text-[var(--color-ink)]"
			>
				{profile.headline.lead}
				<span
					class="font-editorial font-normal tracking-[-0.01em] text-[var(--color-accent-light)] italic"
				>
					{profile.headline.emphasis}
				</span>
				{profile.headline.tail}
			</h1>

			<p
				class="mt-6 max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:mt-7 sm:text-lg"
			>
				{profile.heroLead}
			</p>

			<div class="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10">
				<a
					href="#projects"
					class="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-[var(--color-paper)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-light)] active:translate-y-0"
				>
					<span>View selected work</span>
					<Icon icon="lucide:arrow-down-right" width="16" aria-hidden="true" />
				</a>
				<a
					href="#contact"
					class="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--color-ink)]/25 bg-[var(--color-paper)]/70 px-6 py-3 text-sm font-semibold text-[var(--color-ink)] backdrop-blur-xs transition-colors duration-200 hover:border-[var(--color-ink)] hover:bg-[var(--color-paper-tint)]"
				>
					<span>Get in touch</span>
				</a>
			</div>

			<div
				class="mt-12 hidden items-center gap-2 text-xs tracking-[0.12em] text-[var(--color-ink-subtle)] uppercase lg:mt-16 lg:inline-flex"
			>
				<Icon icon="lucide:arrow-down" width="14" aria-hidden="true" />
				<span>Scroll to explore</span>
			</div>
		</div>
	</div>
</section>
