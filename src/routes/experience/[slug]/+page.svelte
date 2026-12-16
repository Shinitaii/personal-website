<script lang="ts">
	import Icon from '@iconify/svelte';
	import Header from '$lib/Header.svelte';
	import Footer from '$lib/Footer.svelte';
	import UpButton from '$lib/UpButton.svelte';
	import ExperienceDiagram from '$lib/components/ExperienceDiagram.svelte';
	import { profile } from '$lib/data/profile';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const experience = $derived(data.experience);

	const canonicalUrl = $derived(`${profile.siteUrl}/experience/${experience.slug}`);
	const pageTitle = $derived(
		`${experience.organization} — Experience Case Study | ${profile.name}`
	);

	const articleSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'TechArticle',
		headline: `${experience.organization} — ${experience.role}`,
		description: experience.summary,
		datePublished: experience.endDate ?? experience.startDate,
		url: canonicalUrl,
		keywords: experience.tags.join(', '),
		author: {
			'@type': 'Person',
			name: profile.name,
			url: profile.siteUrl
		}
	});

	const tocItems = [
		{ id: 'overview', label: '01 Overview' },
		{ id: 'context', label: '02 Organization & Context' },
		{ id: 'role', label: '03 Role & Responsibilities' },
		{ id: 'architecture', label: '04 System Architecture' },
		{ id: 'contributions', label: '05 Engineering Contributions' },
		{ id: 'collaboration', label: '06 Collaboration & Delivery' },
		{ id: 'lessons', label: '07 Challenges & Lessons' },
		{ id: 'evidence', label: '08 Outcomes & Evidence' }
	];
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={experience.summary} />
	<meta name="robots" content={experience.noindex ? 'noindex, nofollow' : 'index,follow'} />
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
	<!-- Editorial Experience Case Study Hero -->
	<section
		aria-labelledby="case-study-title"
		class="border-b border-[var(--color-hairline-light)] bg-[var(--color-paper)] py-12 text-[var(--color-ink)] sm:py-16"
	>
		<div class="mx-auto max-w-6xl px-5 sm:px-8">
			<a
				href="/#about"
				class="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
			>
				<Icon icon="lucide:arrow-left" width="16" aria-hidden="true" />
				<span>Back to background &amp; experience</span>
			</a>

			<div class="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
				<div class="lg:col-span-7">
					<div class="flex flex-wrap items-center gap-3 text-xs">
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
						id="case-study-title"
						class="font-display mt-4 text-4xl leading-[1.06] font-bold tracking-[-0.025em] sm:text-5xl"
					>
						{experience.organization}
					</h1>

					<p
						class="font-editorial mt-3 text-2xl leading-snug text-[var(--color-accent-light)] italic sm:text-3xl"
					>
						{experience.tagline}
					</p>

					<dl
						class="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--color-hairline-light)] pt-5 text-sm sm:flex sm:flex-wrap sm:gap-8"
					>
						<div>
							<dt
								class="text-xs font-medium tracking-wider text-[var(--color-ink-subtle)] uppercase"
							>
								Role
							</dt>
							<dd class="mt-1 font-medium text-[var(--color-ink)]">{experience.role}</dd>
						</div>
						<div>
							<dt
								class="text-xs font-medium tracking-wider text-[var(--color-ink-subtle)] uppercase"
							>
								Team
							</dt>
							<dd class="mt-1 font-medium text-[var(--color-ink)]">{experience.teamContext}</dd>
						</div>
						<div>
							<dt
								class="text-xs font-medium tracking-wider text-[var(--color-ink-subtle)] uppercase"
							>
								Scope
							</dt>
							<dd class="mt-1 font-medium text-[var(--color-ink)]">{experience.projectScope}</dd>
						</div>
					</dl>
				</div>

				<div class="space-y-3 lg:col-span-5">
					<ExperienceDiagram
						type={experience.diagramType}
						title={experience.organization}
						theme="light"
					/>
					<div class="flex flex-wrap gap-1.5">
						{#each experience.tags as tag (tag)}
							<span
								class="rounded-md border border-[var(--color-hairline-light)] bg-[var(--color-paper-tint)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-muted)]"
							>
								{tag}
							</span>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Experience Case Study Body -->
	<div class="bg-[var(--color-paper-tint)] py-14 text-[var(--color-ink)] sm:py-20">
		<div class="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
			<!-- Sticky Case Study Index -->
			<aside aria-label="Case study sections" class="hidden lg:col-span-3 lg:block">
				<nav class="sticky top-24 space-y-1 border-l border-[var(--color-hairline-light)] pl-4">
					<p
						class="mb-3 text-xs font-semibold tracking-[0.14em] text-[var(--color-ink-subtle)] uppercase"
					>
						Contents
					</p>
					{#each tocItems as item (item.id)}
						<a
							href={`#${item.id}`}
							class="block py-1.5 text-sm text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
						>
							{item.label}
						</a>
					{/each}
				</nav>
			</aside>

			<!-- Narrative Column -->
			<article class="space-y-14 lg:col-span-8 lg:col-start-5">
				<section id="overview" aria-labelledby="overview-heading" class="space-y-4">
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						01 · Overview
					</p>
					<h2
						id="overview-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						Engagement summary
					</h2>
					<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)] sm:text-lg">
						{experience.overview}
					</p>
				</section>

				<section
					id="context"
					aria-labelledby="context-heading"
					class="space-y-4 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						02 · Organization &amp; Problem Context
					</p>
					<h2
						id="context-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						From single-tenant prototype to multi-tenant HRIS
					</h2>
					<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)]">
						{experience.organizationAndProblem}
					</p>
				</section>

				<section
					id="role"
					aria-labelledby="role-heading"
					class="space-y-6 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						03 · Role &amp; Responsibilities
					</p>
					<h2 id="role-heading" class="font-display text-2xl font-bold tracking-tight sm:text-3xl">
						Ownership boundaries across the cohort
					</h2>
					<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)]">
						{experience.roleAndResponsibilities}
					</p>

					<div
						class="space-y-5 rounded-xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)] p-5 sm:p-6"
					>
						<div>
							<h3
								class="text-xs font-semibold tracking-wider text-[var(--color-accent-light)] uppercase"
							>
								Personally implemented
							</h3>
							<ul
								class="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
							>
								{#each experience.contributions.independent as item (item)}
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

						{#if experience.contributions.collaborative && experience.contributions.collaborative.length > 0}
							<div>
								<h3
									class="text-xs font-semibold tracking-wider text-[var(--color-ink-subtle)] uppercase"
								>
									Collaborative work
								</h3>
								<ul
									class="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
								>
									{#each experience.contributions.collaborative as item (item)}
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
						{/if}

						{#if experience.contributions.teamDeliverables && experience.contributions.teamDeliverables.length > 0}
							<div>
								<h3
									class="text-xs font-semibold tracking-wider text-[var(--color-ink-subtle)] uppercase"
								>
									Team-level deliverables
								</h3>
								<ul
									class="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
								>
									{#each experience.contributions.teamDeliverables as item (item)}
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
						{/if}
					</div>
				</section>

				<section
					id="architecture"
					aria-labelledby="architecture-heading"
					class="space-y-5 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						04 · System Architecture
					</p>
					<h2
						id="architecture-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						Multi-tenant request isolation &amp; access control
					</h2>
					<ul
						class="max-w-[65ch] space-y-3 text-base leading-relaxed text-[var(--color-ink-muted)]"
					>
						{#each experience.architectureHighlights as item (item)}
							<li class="flex items-start gap-3">
								<Icon
									icon="lucide:layers"
									width="17"
									class="mt-1 shrink-0 text-[var(--color-accent-light)]"
									aria-hidden="true"
								/>
								<span>{item}</span>
							</li>
						{/each}
					</ul>
				</section>

				<section
					id="contributions"
					aria-labelledby="contributions-heading"
					class="space-y-6 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						05 · Engineering Contributions
					</p>
					<h2
						id="contributions-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						Key architectural decisions &amp; trade-offs
					</h2>

					<div class="space-y-5">
						{#each experience.decisionsAndTradeoffs as record (record.title)}
							<div
								class="rounded-xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)] p-5 sm:p-6"
							>
								<h3 class="font-display text-lg font-bold text-[var(--color-ink)]">
									{record.title}
								</h3>
								<dl class="mt-4 space-y-3 text-sm leading-relaxed sm:text-base">
									<div>
										<dt
											class="text-xs font-semibold tracking-wider text-[var(--color-ink-subtle)] uppercase"
										>
											Context
										</dt>
										<dd class="mt-1 text-[var(--color-ink-muted)]">{record.context}</dd>
									</div>
									<div>
										<dt
											class="text-xs font-semibold tracking-wider text-[var(--color-accent-light)] uppercase"
										>
											Decision
										</dt>
										<dd class="mt-1 font-medium text-[var(--color-ink)]">{record.decision}</dd>
									</div>
									<div>
										<dt
											class="text-xs font-semibold tracking-wider text-[var(--color-ink-subtle)] uppercase"
										>
											Trade-off
										</dt>
										<dd class="mt-1 text-[var(--color-ink-muted)]">{record.tradeoff}</dd>
									</div>
								</dl>
							</div>
						{/each}
					</div>
				</section>

				<section
					id="collaboration"
					aria-labelledby="collaboration-heading"
					class="space-y-4 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						06 · Collaboration &amp; Delivery
					</p>
					<h2
						id="collaboration-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						Integrating shared infrastructure across a seven-intern team
					</h2>
					<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)]">
						{experience.collaborationAndDelivery}
					</p>
				</section>

				<section
					id="lessons"
					aria-labelledby="lessons-heading"
					class="space-y-5 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						07 · Challenges &amp; Lessons
					</p>
					<h2
						id="lessons-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						What broke, what changed &amp; what stuck
					</h2>
					<ul
						class="max-w-[65ch] space-y-3 text-base leading-relaxed text-[var(--color-ink-muted)]"
					>
						{#each experience.challengesAndLessons as lesson (lesson)}
							<li class="flex items-start gap-3">
								<Icon
									icon="lucide:corner-down-right"
									width="16"
									class="mt-1 shrink-0 text-[var(--color-accent-light)]"
									aria-hidden="true"
								/>
								<span>{lesson}</span>
							</li>
						{/each}
					</ul>
				</section>

				<section
					id="evidence"
					aria-labelledby="evidence-heading"
					class="space-y-6 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						08 · Outcomes &amp; Evidence
					</p>
					<h2
						id="evidence-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						Verified outcomes &amp; public scope boundaries
					</h2>

					<div class="grid gap-4">
						<div
							class="rounded-xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)] p-5"
						>
							<h3
								class="flex items-center gap-2 text-sm font-bold tracking-wide text-[var(--color-ink)] uppercase"
							>
								<Icon
									icon="lucide:check-circle-2"
									width="16"
									class="text-emerald-700"
									aria-hidden="true"
								/>
								<span>Verified Outcomes</span>
							</h3>
							<ul
								class="mt-3 space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
							>
								{#each experience.outcomesAndEvidence.verifiedOutcomes as item (item)}
									<li class="flex items-start gap-2.5">
										<span
											aria-hidden="true"
											class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700"
										></span>
										<span>{item}</span>
									</li>
								{/each}
							</ul>
						</div>

						<div
							class="rounded-xl border border-dashed border-[var(--color-ink-subtle)]/40 bg-[var(--color-paper)] p-5"
						>
							<h3
								class="flex items-center gap-2 text-sm font-bold tracking-wide text-[var(--color-ink)] uppercase"
							>
								<Icon
									icon="lucide:shield-alert"
									width="16"
									class="text-[var(--color-accent-light)]"
									aria-hidden="true"
								/>
								<span>Scope &amp; Confidentiality Boundaries</span>
							</h3>
							<ul
								class="mt-3 space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
							>
								{#each experience.outcomesAndEvidence.scopeBoundaries as item (item)}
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
					</div>
				</section>
			</article>
		</div>
	</div>
</main>

<UpButton />
<Footer />
