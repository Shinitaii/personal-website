<script lang="ts">
	import Icon from '@iconify/svelte';
	import Header from '$lib/Header.svelte';
	import Footer from '$lib/Footer.svelte';
	import UpButton from '$lib/UpButton.svelte';
	import ProjectDiagram from '$lib/components/ProjectDiagram.svelte';
	import { profile } from '$lib/data/profile';
	import { formatPeriod } from '$lib/utils/period';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const project = $derived(data.project);
	const previousProject = $derived(data.previousProject);
	const nextProject = $derived(data.nextProject);

	const canonicalUrl = $derived(`${profile.siteUrl}/projects/${project.slug}`);
	const pageTitle = $derived(`${project.title} — Case Study | ${profile.name}`);

	const creativeWorkSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'CreativeWork',
		name: project.title,
		description: project.summary,
		dateCreated: project.startPeriod,
		url: canonicalUrl,
		keywords: project.tags.join(', '),
		author: {
			'@type': 'Person',
			name: profile.name,
			url: profile.siteUrl
		},
		...(project.endPeriod ? { dateModified: project.endPeriod } : {}),
		...(project.githubUrl ? { codeRepository: project.githubUrl } : {})
	});

	const tocItems = $derived([
		{ id: 'overview', label: '01 Overview' },
		{ id: 'origin-problem', label: '02 Origin & Problem' },
		{ id: 'decisions', label: '03 Evolution & Trade-offs' },
		{ id: 'architecture', label: '04 Architecture & Process' },
		...(project.aiWorkflow ? [{ id: 'ai-workflow', label: '05 AI-Assisted Workflow' }] : []),
		{
			id: 'lessons',
			label: project.aiWorkflow ? '06 Challenges & Lessons' : '05 Challenges & Lessons'
		},
		{
			id: 'status',
			label: project.aiWorkflow ? '07 Implementation Status' : '06 Implementation Status'
		}
	]);
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={project.summary} />
	<meta name="robots" content="index,follow" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={project.summary} />
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content={profile.name} />
	<meta property="og:url" content={canonicalUrl} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={project.summary} />
	<link rel="canonical" href={canonicalUrl} />
	<!-- eslint-disable svelte/no-at-html-tags -- Static developer-authored JSON-LD structured data -->
	{@html `<script type="application/ld+json">${JSON.stringify(creativeWorkSchema)}</` + `script>`}
	<!-- eslint-enable svelte/no-at-html-tags -->
</svelte:head>

<Header />

<main id="main-content" tabindex="-1">
	<!-- Editorial Case Study Hero -->
	<section
		aria-labelledby="case-study-title"
		class="border-b border-[var(--color-hairline-light)] bg-[var(--color-paper)] py-12 text-[var(--color-ink)] sm:py-16"
	>
		<div class="mx-auto max-w-6xl px-5 sm:px-8">
			<a
				href="/#projects"
				class="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
			>
				<Icon icon="lucide:arrow-left" width="16" aria-hidden="true" />
				<span>Back to selected work</span>
			</a>

			<div class="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
				<div class="lg:col-span-7">
					<div class="flex flex-wrap items-center gap-3 text-xs">
						<span
							class="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent-light)]/25 bg-[var(--color-paper-tint)] px-3 py-1 font-semibold text-[var(--color-accent-light)]"
						>
							<Icon icon="lucide:activity" width="13" aria-hidden="true" />
							<span>{project.statusLabel}</span>
						</span>
						<span class="text-[var(--color-ink-muted)]">
							{formatPeriod(project.startPeriod, project.endPeriod)}
						</span>
					</div>

					<h1
						id="case-study-title"
						class="font-display mt-4 text-4xl leading-[1.06] font-bold tracking-[-0.025em] sm:text-5xl"
					>
						{project.title}
					</h1>

					<p
						class="font-editorial mt-3 text-2xl leading-snug text-[var(--color-accent-light)] italic sm:text-3xl"
					>
						{project.tagline}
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
							<dd class="mt-1 font-medium text-[var(--color-ink)]">{project.role}</dd>
						</div>
						<div>
							<dt
								class="text-xs font-medium tracking-wider text-[var(--color-ink-subtle)] uppercase"
							>
								Platform
							</dt>
							<dd class="mt-1 font-medium text-[var(--color-ink)]">{project.platform}</dd>
						</div>
					</dl>

					<div class="mt-6 flex flex-wrap gap-3">
						{#if project.liveUrl}
							<a
								href={project.liveUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-2.5 text-sm font-semibold text-[var(--color-paper)] transition-transform hover:-translate-y-0.5 hover:bg-[var(--color-accent-light)]"
							>
								<span>Visit Live Site</span>
								<Icon icon="lucide:arrow-up-right" width="15" aria-hidden="true" />
							</a>
						{/if}
						{#if project.githubUrl}
							<a
								href={project.githubUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--color-ink)]/25 px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] hover:bg-[var(--color-paper-tint)]"
							>
								<Icon icon="mdi:github" width="17" aria-hidden="true" />
								<span>View Source on GitHub</span>
							</a>
						{/if}
					</div>
				</div>

				<div class="space-y-3 lg:col-span-5">
					<ProjectDiagram type={project.diagramType} title={project.title} theme="light" />
					<div class="flex flex-wrap gap-1.5">
						{#each project.tags as tag (tag)}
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

	<!-- Case Study Body -->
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
						Product summary
					</h2>
					<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)] sm:text-lg">
						{project.overview}
					</p>
				</section>

				<section
					id="origin-problem"
					aria-labelledby="origin-heading"
					class="space-y-6 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						02 · Origin &amp; Problem Identification
					</p>
					<h2
						id="origin-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						Why it exists &amp; what failed without it
					</h2>
					<blockquote
						class="max-w-[62ch] border-l-2 border-[var(--color-accent-light)] pl-5 text-base leading-relaxed text-[var(--color-ink)] italic sm:text-lg"
					>
						{project.originStory}
					</blockquote>
					<div class="space-y-2">
						<h3 class="font-display text-lg font-semibold text-[var(--color-ink)]">
							Problem analysis
						</h3>
						<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)]">
							{project.problemIdentification}
						</p>
					</div>
				</section>

				<section
					id="decisions"
					aria-labelledby="decisions-heading"
					class="space-y-6 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						03 · Product Evolution &amp; Decisions
					</p>
					<h2
						id="decisions-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						How the product evolved &amp; key trade-offs
					</h2>
					<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)]">
						{project.productEvolution}
					</p>

					<div class="space-y-5 pt-2">
						{#each project.decisionsAndTradeoffs as record (record.title)}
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
					id="architecture"
					aria-labelledby="architecture-heading"
					class="space-y-5 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						04 · Engineering &amp; Process
					</p>
					<h2
						id="architecture-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						Architecture &amp; development workflow
					</h2>
					<ul
						class="max-w-[65ch] space-y-3 text-base leading-relaxed text-[var(--color-ink-muted)]"
					>
						{#each project.architectureHighlights as item (item)}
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
					<div class="pt-2">
						<h3 class="font-display text-lg font-semibold text-[var(--color-ink)]">
							Development &amp; validation process
						</h3>
						<p class="mt-2 max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)]">
							{project.developmentProcess}
						</p>
					</div>
				</section>

				{#if project.aiWorkflow}
					<section
						id="ai-workflow"
						aria-labelledby="ai-workflow-heading"
						class="space-y-4 border-t border-[var(--color-hairline-light)] pt-10"
					>
						<p
							class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
						>
							05 · AI-Assisted Workflow
						</p>
						<h2
							id="ai-workflow-heading"
							class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
						>
							Where AI tools helped &amp; where human judgment governed
						</h2>
						<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)]">
							{project.aiWorkflow}
						</p>
					</section>
				{/if}

				<section
					id="lessons"
					aria-labelledby="lessons-heading"
					class="space-y-5 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						{project.aiWorkflow ? '06' : '05'} · Challenges &amp; Lessons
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
						{#each project.challengesAndLessons as lesson (lesson)}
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
					id="status"
					aria-labelledby="status-heading"
					class="space-y-6 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						{project.aiWorkflow ? '07' : '06'} · Implementation Status
					</p>
					<h2
						id="status-heading"
						class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
					>
						Implemented vs. historical vs. planned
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
								<span>Implemented Today</span>
							</h3>
							<ul
								class="mt-3 space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
							>
								{#each project.statusBreakdown.implemented as item (item)}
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

						{#if project.statusBreakdown.historical && project.statusBreakdown.historical.length > 0}
							<div
								class="rounded-xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)] p-5"
							>
								<h3
									class="flex items-center gap-2 text-sm font-bold tracking-wide text-[var(--color-ink)] uppercase"
								>
									<Icon
										icon="lucide:archive"
										width="16"
										class="text-[var(--color-ink-subtle)]"
										aria-hidden="true"
									/>
									<span>Historical / Superseded</span>
								</h3>
								<ul
									class="mt-3 space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
								>
									{#each project.statusBreakdown.historical as item (item)}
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

						{#if project.statusBreakdown.planned && project.statusBreakdown.planned.length > 0}
							<div
								class="rounded-xl border border-dashed border-[var(--color-ink-subtle)]/40 bg-[var(--color-paper)] p-5"
							>
								<h3
									class="flex items-center gap-2 text-sm font-bold tracking-wide text-[var(--color-ink)] uppercase"
								>
									<Icon
										icon="lucide:clock"
										width="16"
										class="text-[var(--color-accent-light)]"
										aria-hidden="true"
									/>
									<span>In Progress / Planned (Not Yet Shipped)</span>
								</h3>
								<ul
									class="mt-3 space-y-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
								>
									{#each project.statusBreakdown.planned as item (item)}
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
						{/if}
					</div>
				</section>

				<!-- Next / Previous Project Navigation -->
				<nav
					aria-label="Project navigation"
					class="flex flex-col justify-between gap-4 border-t border-[var(--color-hairline-light)] pt-8 sm:flex-row sm:items-center"
				>
					<div>
						{#if previousProject}
							<a
								href={`/projects/${previousProject.slug}`}
								class="inline-flex min-h-[44px] flex-col justify-center text-left transition-opacity hover:opacity-75"
							>
								<span
									class="text-xs font-medium tracking-wider text-[var(--color-ink-subtle)] uppercase"
								>
									← Previous Case Study
								</span>
								<span class="font-display text-lg font-bold text-[var(--color-ink)]">
									{previousProject.title}
								</span>
							</a>
						{/if}
					</div>

					<div class="sm:text-right">
						{#if nextProject}
							<a
								href={`/projects/${nextProject.slug}`}
								class="inline-flex min-h-[44px] flex-col justify-center transition-opacity hover:opacity-75"
							>
								<span
									class="text-xs font-medium tracking-wider text-[var(--color-ink-subtle)] uppercase"
								>
									Next Case Study →
								</span>
								<span class="font-display text-lg font-bold text-[var(--color-ink)]">
									{nextProject.title}
								</span>
							</a>
						{/if}
					</div>
				</nav>
			</article>
		</div>
	</div>
</main>

<UpButton />
<Footer />
