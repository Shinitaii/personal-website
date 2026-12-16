<script lang="ts">
	import Icon from '@iconify/svelte';
	import ProjectDiagram from '$lib/components/ProjectDiagram.svelte';
	import { profile } from '$lib/data/profile';
	import { getVisibleProjects, type ProjectDiagramType } from '$lib/data/projects';

	type HeroStripItem =
		| { slug: string; kind: 'image'; src: string }
		| { slug: string; kind: 'diagram'; title: string; diagramType: ProjectDiagramType };

	// One visual representation per visible project (screenshot if available, otherwise ProjectDiagram)
	const heroStripItems: HeroStripItem[] = getVisibleProjects().map((project) => {
		const preferredVisual =
			project.visuals?.find((visual) => visual.layout !== 'portrait') ?? project.visuals?.[0];
		if (preferredVisual) {
			return {
				slug: project.slug,
				kind: 'image',
				src: preferredVisual.src
			};
		}
		return {
			slug: project.slug,
			kind: 'diagram',
			title: project.title,
			diagramType: project.diagramType
		};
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
									class={`relative h-[220px] w-[340px] shrink-0 overflow-hidden rounded-3xl sm:h-[300px] sm:w-[480px] lg:h-[340px] lg:w-[560px] ${tileOffsets[index % tileOffsets.length]}`}
								>
									{#if item.kind === 'image'}
										<img
											src={item.src}
											alt=""
											loading="eager"
											decoding="async"
											class="h-full w-full scale-110 object-cover opacity-50 blur-[14px] saturate-[1.3] sm:opacity-55 sm:blur-[18px]"
										/>
									{:else}
										<div
											class="flex h-full w-full scale-110 items-center justify-center opacity-50 blur-[10px] saturate-[1.25] sm:opacity-55 sm:blur-[12px]"
										>
											<ProjectDiagram type={item.diagramType} title={item.title} theme="light" />
										</div>
									{/if}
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
				class="absolute inset-0 bg-gradient-to-r from-[var(--color-paper)]/85 via-transparent to-[var(--color-paper)]/85"
			></div>
		</div>
	{/if}

	<div
		class="relative z-10 mx-auto flex max-w-6xl flex-col justify-center px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:min-h-[calc(100vh-4.75rem)] lg:py-16"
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
