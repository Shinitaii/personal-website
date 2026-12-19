<script lang="ts">
	import Icon from '@iconify/svelte';
	import Header from '$lib/Header.svelte';
	import Footer from '$lib/Footer.svelte';
	import UpButton from '$lib/UpButton.svelte';
	import ProjectDiagram from '$lib/components/ProjectDiagram.svelte';
	import ImagePreviewModal from '$lib/components/ImagePreviewModal.svelte';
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

	const tocItems = $derived.by(() => {
		const items = [
			{ id: 'overview', label: '01 Overview' },
			{ id: 'origin-problem', label: '02 Origin & Problem' },
			{ id: 'decisions', label: '03 Evolution & Trade-offs' },
			{ id: 'architecture', label: '04 Architecture & Process' }
		];
		let num = 5;
		const pad = (n: number) => String(n).padStart(2, '0');
		if (project.visuals && project.visuals.length > 0) {
			items.push({ id: 'visuals', label: `${pad(num++)} Interface & Visuals` });
		}
		if (project.aiWorkflow) {
			items.push({ id: 'ai-workflow', label: `${pad(num++)} AI-Assisted Workflow` });
		}
		items.push({ id: 'lessons', label: `${pad(num++)} Challenges & Lessons` });
		items.push({ id: 'status', label: `${pad(num++)} Implementation Status` });
		return items;
	});

	const allVisuals = $derived(project.visuals ?? []);
	const wideVisuals = $derived(allVisuals.filter((v) => v.layout !== 'portrait'));
	const portraitVisuals = $derived(allVisuals.filter((v) => v.layout === 'portrait'));
	let previewOpen = $state(false);
	let previewIndex = $state(0);

	function openPreview(src: string) {
		const idx = allVisuals.findIndex((v) => v.src === src);
		if (idx !== -1) {
			previewIndex = idx;
			previewOpen = true;
		}
	}

	function closePreview() {
		previewOpen = false;
	}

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
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={project.summary} />
	<meta name="robots" content={project.noindex ? 'noindex, nofollow' : 'index,follow'} />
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
			<div
				class="flex flex-col justify-between gap-3 border-b border-[var(--color-hairline-light)] pb-4 sm:flex-row sm:items-center"
			>
				<a
					href="/#projects"
					class="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
				>
					<Icon icon="lucide:arrow-left" width="16" aria-hidden="true" />
					<span>Back to selected work</span>
				</a>

				<nav aria-label="Project navigation" class="flex flex-wrap items-center gap-5">
					{#if previousProject}
						<a
							href={`/projects/${previousProject.slug}`}
							class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
						>
							<Icon icon="lucide:chevron-left" width="16" aria-hidden="true" />
							<span>
								<span class="sr-only">Previous project: </span>
								{previousProject.title}
							</span>
						</a>
					{/if}
					{#if previousProject && nextProject}
						<span aria-hidden="true" class="text-[var(--color-hairline-light)]">|</span>
					{/if}
					{#if nextProject}
						<a
							href={`/projects/${nextProject.slug}`}
							class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent-light)]"
						>
							<span>
								<span class="sr-only">Next project: </span>
								{nextProject.title}
							</span>
							<Icon icon="lucide:chevron-right" width="16" aria-hidden="true" />
						</a>
					{/if}
				</nav>
			</div>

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
						class="font-editorial mt-3 text-2xl leading-snug text-[var(--color-accent-light)] sm:text-3xl"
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
								class="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-2.5 text-sm font-semibold text-[var(--color-paper)] transition-colors duration-200 hover:bg-[var(--color-accent-light)]"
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
								<Icon icon="lucide:github" width="17" aria-hidden="true" />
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
				<!-- Compact Mobile/Tablet Contents Disclosure -->
				<details
					class="rounded-xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)] px-4 py-3 lg:hidden"
				>
					<summary
						class="flex min-h-[44px] cursor-pointer list-none items-center justify-between text-xs font-semibold tracking-[0.14em] text-[var(--color-ink)] uppercase"
					>
						<span>Contents</span>
						<Icon icon="lucide:chevron-down" width="16" aria-hidden="true" />
					</summary>
					<nav aria-label="Case study sections" class="mt-2 space-y-1 border-t border-[var(--color-hairline-light)] pt-2">
						{#each tocItems as item (item.id)}
							{@const active = activeSection === item.id}
							<a
								href={`#${item.id}`}
								aria-current={active ? 'location' : undefined}
								class={`block rounded-md px-2 py-2 text-sm transition-colors ${
									active
										? 'bg-[var(--color-paper-tint)] font-semibold text-[var(--color-ink)]'
										: 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
								}`}
							>
								{item.label}
							</a>
						{/each}
					</nav>
				</details>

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
					{#if project.problemSubsections && project.problemSubsections.length > 0}
						<div class="space-y-5">
							{#each project.problemSubsections as subsection (subsection.heading)}
								<div class="space-y-2">
									<h3 class="font-display text-lg font-semibold text-[var(--color-ink)]">
										{subsection.heading}
									</h3>
									<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)]">
										{subsection.body}
									</p>
								</div>
							{/each}
						</div>
					{:else}
						<div class="space-y-2">
							<h3 class="font-display text-lg font-semibold text-[var(--color-ink)]">
								Problem analysis
							</h3>
							<p class="max-w-[65ch] text-base leading-[1.75] text-[var(--color-ink-muted)]">
								{project.problemIdentification}
							</p>
						</div>
					{/if}

					{#if project.contributions}
						<div
							class="space-y-4 rounded-xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)] p-5 sm:p-6"
						>
							<h3 class="font-display text-lg font-semibold text-[var(--color-ink)]">
								Role &amp; individual ownership
							</h3>
							<div class="space-y-4 text-sm leading-relaxed sm:text-base">
								<div>
									<p
										class="text-xs font-semibold tracking-wider text-[var(--color-accent-light)] uppercase"
									>
										Independently implemented
									</p>
									<ul class="mt-2 space-y-2 text-[var(--color-ink-muted)]">
										{#each project.contributions.independent as item (item)}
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

								{#if project.contributions.collaborative && project.contributions.collaborative.length > 0}
									<div>
										<p
											class="text-xs font-semibold tracking-wider text-[var(--color-ink-subtle)] uppercase"
										>
											Co-implemented &amp; coordinated
										</p>
										<ul class="mt-2 space-y-2 text-[var(--color-ink-muted)]">
											{#each project.contributions.collaborative as item (item)}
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

								{#if project.contributions.teamHandled && project.contributions.teamHandled.length > 0}
									<div>
										<p
											class="text-xs font-semibold tracking-wider text-[var(--color-ink-subtle)] uppercase"
										>
											Handled by teammates
										</p>
										<ul class="mt-2 space-y-2 text-[var(--color-ink-muted)]">
											{#each project.contributions.teamHandled as item (item)}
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
						</div>
					{/if}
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

				{#if project.visuals && project.visuals.length > 0}
					<section
						id="visuals"
						aria-labelledby="visuals-heading"
						class="space-y-6 border-t border-[var(--color-hairline-light)] pt-10"
					>
						<p
							class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
						>
							{sectionIndex['visuals']} · Interface &amp; Visuals
						</p>
						<h2
							id="visuals-heading"
							class="font-display text-2xl font-bold tracking-tight sm:text-3xl"
						>
							Sanitized screenshots &amp; outputs
						</h2>

						{#if wideVisuals.length > 0}
							<div class="grid grid-cols-1 gap-6">
								{#each wideVisuals as visual (visual.src)}
									<figure
										class="overflow-hidden rounded-xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)]"
									>
										<button
											type="button"
											onclick={() => openPreview(visual.src)}
											aria-label={`Preview image: ${visual.alt}`}
											class="group relative block w-full cursor-zoom-in text-left focus-visible:outline-offset-[-2px]"
										>
											<img
												src={visual.src}
												alt={visual.alt}
												loading="lazy"
												decoding="async"
												class="block h-auto w-full transition-transform duration-200 group-hover:scale-[1.01]"
											/>
											<span
												aria-hidden="true"
												class="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-ink)]/80 px-3 py-1.5 text-xs font-medium text-[var(--color-paper)] backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
											>
												<Icon icon="lucide:zoom-in" width="14" />
												<span>Inspect</span>
											</span>
										</button>
										<figcaption
											class="border-t border-[var(--color-hairline-light)] px-4 py-3 text-sm leading-relaxed text-[var(--color-ink-muted)]"
										>
											{visual.caption}
										</figcaption>
									</figure>
								{/each}
							</div>
						{/if}

						{#if portraitVisuals.length > 0}
							<div
								class={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
									portraitVisuals.length >= 3 ? 'lg:grid-cols-3' : ''
								}`}
							>
								{#each portraitVisuals as visual (visual.src)}
									<figure
										class="flex flex-col overflow-hidden rounded-xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)]"
									>
										<button
											type="button"
											onclick={() => openPreview(visual.src)}
											aria-label={`Preview image: ${visual.alt}`}
											class="group relative flex flex-1 cursor-zoom-in items-center justify-center bg-[var(--color-paper-tint)] p-4 focus-visible:outline-offset-[-2px]"
										>
											<img
												src={visual.src}
												alt={visual.alt}
												loading="lazy"
												decoding="async"
												class="max-h-[420px] w-auto rounded-lg object-contain shadow-sm transition-transform duration-200 group-hover:scale-[1.015]"
											/>
											<span
												aria-hidden="true"
												class="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-ink)]/80 px-3 py-1.5 text-xs font-medium text-[var(--color-paper)] backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
											>
												<Icon icon="lucide:zoom-in" width="14" />
												<span>Inspect</span>
											</span>
										</button>
										<figcaption
											class="border-t border-[var(--color-hairline-light)] px-4 py-3 text-sm leading-relaxed text-[var(--color-ink-muted)]"
										>
											{visual.caption}
										</figcaption>
									</figure>
								{/each}
							</div>
						{/if}
					</section>
				{/if}

				{#if project.aiWorkflow}
					<section
						id="ai-workflow"
						aria-labelledby="ai-workflow-heading"
						class="space-y-4 border-t border-[var(--color-hairline-light)] pt-10"
					>
						<p
							class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
						>
							{sectionIndex['ai-workflow']} · AI-Assisted Workflow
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
						{sectionIndex['lessons']} · Challenges &amp; Lessons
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

					{#if project.resultsAndLimitations && project.resultsAndLimitations.length > 0}
						<div class="space-y-3 pt-2">
							<h3 class="font-display text-lg font-semibold text-[var(--color-ink)]">
								Substantiated results &amp; limitations
							</h3>
							<ul
								class="max-w-[65ch] space-y-2.5 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base"
							>
								{#each project.resultsAndLimitations as item (item)}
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
				</section>

				<section
					id="status"
					aria-labelledby="status-heading"
					class="space-y-6 border-t border-[var(--color-hairline-light)] pt-10"
				>
					<p
						class="text-xs font-semibold tracking-[0.14em] text-[var(--color-accent-light)] uppercase"
					>
						{sectionIndex['status']} · Implementation Status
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

				<!-- Return to Selected Work -->
				<div
					class="flex flex-col justify-between gap-3 border-t border-[var(--color-hairline-light)] pt-8 sm:flex-row sm:items-center"
				>
					<a
						href="/#projects"
						class="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent-light)]"
					>
						<Icon icon="lucide:arrow-left" width="16" aria-hidden="true" />
						<span>Back to selected work</span>
					</a>

					<nav aria-label="Bottom project navigation" class="flex flex-wrap items-center gap-5">
						{#if previousProject}
							<a
								href={`/projects/${previousProject.slug}`}
								class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
							>
								<Icon icon="lucide:chevron-left" width="16" aria-hidden="true" />
								<span>
									<span class="sr-only">Previous project: </span>
									{previousProject.title}
								</span>
							</a>
						{/if}
						{#if previousProject && nextProject}
							<span aria-hidden="true" class="text-[var(--color-hairline-light)]">|</span>
						{/if}
						{#if nextProject}
							<a
								href={`/projects/${nextProject.slug}`}
								class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent-light)]"
							>
								<span>
									<span class="sr-only">Next project: </span>
									{nextProject.title}
								</span>
								<Icon icon="lucide:chevron-right" width="16" aria-hidden="true" />
							</a>
						{/if}
					</nav>
				</div>
			</article>
		</div>
	</div>
</main>

<UpButton />
<Footer />

<ImagePreviewModal
	images={allVisuals}
	currentIndex={previewIndex}
	open={previewOpen}
	onClose={closePreview}
	onSelect={(index) => (previewIndex = index)}
/>
