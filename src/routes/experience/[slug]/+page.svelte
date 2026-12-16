<script lang="ts">
	import Icon from '@iconify/svelte';
	import Header from '$lib/Header.svelte';
	import Footer from '$lib/Footer.svelte';
	import UpButton from '$lib/UpButton.svelte';
	import { profile } from '$lib/data/profile';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const experience = $derived(data.experience);

	const canonicalUrl = $derived(`${profile.siteUrl}/experience/${experience.slug}`);
	const pageTitle = $derived(`${experience.organization} — Experience | ${profile.name}`);

	const articleSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: `${experience.organization} — ${experience.role}`,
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
		<div class="mx-auto max-w-4xl px-5 sm:px-8">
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
				{experience.organization}
			</h1>

			<p
				class="font-editorial mt-2 text-2xl leading-snug text-[var(--color-accent-light)] italic sm:text-3xl"
			>
				{experience.role}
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
		<article class="mx-auto max-w-4xl space-y-12 px-5 sm:px-8">
			<!-- Overview -->
			<section id="overview" aria-labelledby="overview-heading" class="space-y-3">
				<p
					class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
				>
					Overview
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
						Implementations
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
		</article>
	</div>
</main>

<UpButton />
<Footer />
