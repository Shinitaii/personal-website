<script lang="ts">
	import Icon from '@iconify/svelte';
	import Header from '$lib/Header.svelte';
	import Footer from '$lib/Footer.svelte';
	import UpButton from '$lib/UpButton.svelte';
	import ImagePreviewModal from '$lib/components/ImagePreviewModal.svelte';
	import { profile } from '$lib/data/profile';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const experience = $derived(data.experience);
	const allVisuals = $derived(experience.visuals ?? []);
	let previewOpen = $state(false);
	let previewIndex = $state(0);

	function openPreview(index: number) {
		previewIndex = index;
		previewOpen = true;
	}

	const tocItems = $derived.by(() => {
		const items = [
			{ id: 'overview', label: '01 Overview' },
			{ id: 'implementations', label: '02 Implementations' }
		];
		if (allVisuals.length > 0) {
			items.push({ id: 'visuals', label: '03 Visuals' });
		}
		return items;
	});

	const sectionIndex = $derived.by(() => {
		const map: Record<string, string> = {};
		for (const item of tocItems) {
			map[item.id] = item.label.slice(0, 2);
		}
		return map;
	});

	let activeSection = $state<string>('');

	$effect(() => {
		const ids = tocItems.map((item) => item.id);
		const sections = ids
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
			return;
		}

		activeSection = sections[0].id;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeSection = entry.target.id;
					}
				}
			},
			{
				rootMargin: '-35% 0px -55% 0px',
				threshold: 0
			}
		);

		for (const section of sections) {
			observer.observe(section);
		}

		return () => observer.disconnect();
	});

	const canonicalUrl = $derived(`${profile.siteUrl}/experience/${experience.slug}`);
	const pageTitle = $derived(`${experience.role} — Experience | ${profile.name}`);

	const articleSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: `${experience.role} — ${experience.organization}`,
		description: experience.summary,
		datePublished: experience.endDate ?? experience.startDate,
		url: canonicalUrl,
		author: {
			'@type': 'Person',
			name: profile.name,
			url: profile.siteUrl
		}
	});
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={experience.summary} />
	<meta name="robots" content="noindex, follow" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={experience.summary} />
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content={profile.name} />
	<meta property="og:url" content={canonicalUrl} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={experience.summary} />
	<link rel="canonical" href={canonicalUrl} />
	<!-- eslint-disable svelte/no-at-html-tags -- Static developer-authored JSON-LD structured data -->
	{@html `<script type="application/ld+json">${JSON.stringify(articleSchema)}</` + `script>`}
	<!-- eslint-enable svelte/no-at-html-tags -->
</svelte:head>

<Header />

<main id="main-content" tabindex="-1">
	<!-- Experience Record Header -->
	<section
		aria-labelledby="experience-title"
		class="border-b border-[var(--color-hairline-light)] bg-[var(--color-paper)] py-12 text-[var(--color-ink)] sm:py-16"
	>
		<div class="mx-auto max-w-6xl px-5 sm:px-8">
			<a
				href="/#about"
				class="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
			>
				<Icon icon="lucide:arrow-left" width="16" aria-hidden="true" />
				<span>Back to experience &amp; background</span>
			</a>

			<div class="mt-6 flex flex-wrap items-center gap-3 text-xs">
				<span
					class="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent-light)]/25 bg-[var(--color-paper-tint)] px-3 py-1 font-semibold text-[var(--color-accent-light)]"
				>
					<Icon icon="lucide:briefcase" width="13" aria-hidden="true" />
					<span>{experience.statusLabel}</span>
				</span>
				<span class="text-[var(--color-ink-muted)]">{experience.periodLabel}</span>
				{#if experience.renderedHours}
					<span aria-hidden="true" class="text-[var(--color-ink-subtle)]">·</span>
					<span class="text-[var(--color-ink-muted)]">{experience.renderedHours} hours</span>
				{/if}
			</div>

			<h1
				id="experience-title"
				class="font-display mt-4 text-3xl leading-[1.08] font-bold tracking-[-0.025em] sm:text-5xl"
			>
				{experience.role}
			</h1>

			<p
				class="font-editorial mt-2 text-2xl leading-snug text-[var(--color-accent-light)] italic sm:text-3xl"
			>
				{experience.organization}
			</p>

			<dl
				class="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--color-hairline-light)] pt-5 text-sm sm:flex sm:flex-wrap sm:gap-10"
			>
				<div>
					<dt class="text-xs font-medium tracking-wider text-[var(--color-ink-subtle)] uppercase">
						Period
					</dt>
					<dd class="mt-1 font-medium text-[var(--color-ink)]">{experience.periodLabel}</dd>
				</div>
				{#if experience.renderedHours}
					<div>
						<dt class="text-xs font-medium tracking-wider text-[var(--color-ink-subtle)] uppercase">
							Completed Hours
						</dt>
						<dd class="mt-1 font-medium text-[var(--color-ink)]">
							{experience.renderedHours} hours
						</dd>
					</div>
				{/if}
				<div>
					<dt class="text-xs font-medium tracking-wider text-[var(--color-ink-subtle)] uppercase">
						Team
					</dt>
					<dd class="mt-1 font-medium text-[var(--color-ink)]">{experience.teamContext}</dd>
				</div>
			</dl>
		</div>
	</section>

	<!-- Implementation-Focused Experience Record Body -->
	<div class="bg-[var(--color-paper-tint)] py-14 text-[var(--color-ink)] sm:py-20">
		<div class="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
			<!-- Sticky Experience Index -->
			<aside aria-label="Experience sections" class="hidden lg:col-span-3 lg:block">
				<nav class="sticky top-24 space-y-1 border-l border-[var(--color-hairline-light)] pl-4">
					<p
						class="mb-3 text-xs font-semibold tracking-[0.14em] text-[var(--color-ink-subtle)] uppercase"
					>
						Contents
					</p>
					{#each tocItems as item (item.id)}
						{@const active = activeSection === item.id}
						<a
							href={`#${item.id}`}
							aria-current={active ? 'location' : undefined}
							class={`-ml-[17px] block border-l-2 py-1.5 pl-4 text-sm transition-colors ${
								active
									? 'border-[var(--color-accent-light)] font-semibold text-[var(--color-ink)]'
									: 'border-transparent text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
							}`}
						>
							{item.label}
						</a>
					{/each}
				</nav>
			</aside>

			<!-- Narrative Column -->
			<article class="space-y-14 lg:col-span-8 lg:col-start-5">
				<!-- Overview -->
				<section id="overview" aria-labelledby="overview-heading" class="space-y-3">
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						{sectionIndex.overview} · Overview
					</p>
				<h2
					id="overview-heading"
					class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
				>
					Context &amp; scope
				</h2>
				<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)] sm:text-lg">
					{experience.overview}
				</p>
			</section>

			<!-- Implementations -->
			<section
				id="implementations"
				aria-labelledby="implementations-heading"
				class="space-y-8 border-t border-[var(--color-hairline-light)] pt-10"
			>
				<div class="space-y-2">
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						{sectionIndex.implementations} · Implementations
					</p>
					<h2
						id="implementations-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						Individual contributions by area
					</h2>
				</div>

				<div
					class="divide-y divide-[var(--color-hairline-light)] border-t border-b border-[var(--color-hairline-light)]"
				>
					{#each experience.implementations as group (group.area)}
						<div class="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:gap-8">
							<h3
								class="font-display text-base font-bold tracking-tight text-[var(--color-ink)] sm:col-span-4"
							>
								{group.area}
							</h3>
							<ul
								class="space-y-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:col-span-8 sm:text-base"
							>
								{#each group.items as item (item)}
									<li class="flex items-start gap-2.5">
										<span
											aria-hidden="true"
											class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-light)]"
										></span>
										<span>{item}</span>
									</li>
								{/each}
							</ul>
						</div>
					{/each}
				</div>

				<!-- Collaborative & Team-Level Distinction -->
				<div class="grid grid-cols-1 gap-8 pt-2 sm:grid-cols-2">
					<div class="space-y-2.5">
						<h3
							class="text-xs font-semibold tracking-[0.14em] text-[var(--color-ink-subtle)] uppercase"
						>
							Collaborative Work
						</h3>
						<ul
							class="space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
						>
							{#each experience.collaborativeWork as item (item)}
								<li class="flex items-start gap-2.5">
									<span
										aria-hidden="true"
										class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-ink-subtle)]"
									></span>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					</div>

					<div class="space-y-2.5">
						<h3
							class="text-xs font-semibold tracking-[0.14em] text-[var(--color-ink-subtle)] uppercase"
						>
							Team-Level Development
						</h3>
						<ul
							class="space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
						>
							{#each experience.teamDevelopment as item (item)}
								<li class="flex items-start gap-2.5">
									<span
										aria-hidden="true"
										class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-ink-subtle)]"
									></span>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</section>

			{#if allVisuals.length > 0}
				<!-- Supporting Visuals (certificates, approved artifacts, etc.) -->
				<section
					id="visuals"
					aria-labelledby="visuals-heading"
					class="space-y-4 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<div class="space-y-2">
						<p
							class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
						>
							{sectionIndex.visuals} · Supporting visuals
						</p>
						<h2
							id="visuals-heading"
							class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
						>
							Proof &amp; visuals
						</h2>
					</div>

					<div class={`grid grid-cols-1 gap-6 ${allVisuals.length > 1 ? 'sm:grid-cols-2' : ''}`}>
						{#each allVisuals as visual, index (visual.src)}
							<figure
								class="overflow-hidden rounded-xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)] shadow-sm"
							>
								<button
									type="button"
									onclick={() => openPreview(index)}
									aria-label={`Open visual preview: ${visual.alt}`}
									class="group relative block w-full cursor-zoom-in overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-light)]"
								>
									<img
										src={visual.src}
										alt={visual.alt}
										loading="lazy"
										class="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
									/>
									<span
										class="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-band-projects)]/90 px-3 py-1.5 text-xs font-medium text-[var(--color-dark-ink)] shadow-sm backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
									>
										<Icon icon="lucide:expand" width="13" aria-hidden="true" />
										<span>Click to enlarge</span>
									</span>
								</button>
								<figcaption
									class="border-t border-[var(--color-hairline-light)] px-4 py-3 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:px-5 sm:text-sm"
								>
									{visual.caption}
								</figcaption>
							</figure>
						{/each}
					</div>
				</section>
			{/if}
		</article>
		</div>
	</div>
</main>

{#if allVisuals.length > 0}
	<ImagePreviewModal
		images={allVisuals}
		currentIndex={previewIndex}
		open={previewOpen}
		onClose={() => (previewOpen = false)}
		onSelect={(index) => (previewIndex = index)}
	/>
{/if}

<UpButton />
<Footer />
