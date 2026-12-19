<script lang="ts">
	import Icon from '@iconify/svelte';
	import ImagePreviewModal from '$lib/components/ImagePreviewModal.svelte';
	import ProjectDiagram from '$lib/components/ProjectDiagram.svelte';
	import {
		getFeaturedProjects,
		getSecondaryProjects,
		type Project,
		type ProjectVisual
	} from '$lib/data/projects';
	import { formatPeriod } from '$lib/utils/period';
	import { reveal } from '$lib/actions/reveal';
	import { parallax } from '$lib/actions/parallax';

	const featuredProjects = getFeaturedProjects();
	const secondaryProjects = getSecondaryProjects();

	let previewVisual = $state<ProjectVisual | null>(null);
	const previewImages = $derived(previewVisual ? [previewVisual] : []);

	function openPreview(visual: ProjectVisual) {
		previewVisual = visual;
	}

	function closePreview() {
		previewVisual = null;
	}

	function getPrimaryVisual(project: Project) {
		return project.visuals?.find((visual) => visual.layout !== 'portrait') ?? project.visuals?.[0];
	}

	function formatIndex(index: number): string {
		return String(index + 1).padStart(2, '0');
	}
</script>

<section
	id="projects"
	aria-labelledby="projects-heading"
	class="relative overflow-x-clip bg-[var(--color-band-projects)] py-20 text-[var(--color-dark-ink)] sm:py-28"
>
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<!-- Section Header -->
		<div
			class="mb-14 flex flex-col justify-between gap-4 border-b border-[var(--color-hairline-dark)] pb-8 sm:mb-20 lg:flex-row lg:items-end"
		>
			<div>
				<h2
					id="projects-heading"
					class="font-display text-3xl leading-[1.08] font-bold tracking-[-0.025em] sm:text-4xl lg:text-5xl"
				>
					Products built around
					<span class="font-editorial font-normal text-[var(--color-accent-dark)]">
						real constraints
					</span>
				</h2>
			</div>
			<p class="max-w-[46ch] text-sm leading-relaxed text-[var(--color-dark-muted)] sm:text-base">
				Concise summaries here—open any case study for architecture, product trade-offs, AI workflow
				boundaries, and current implementation status.
			</p>
		</div>

		<!-- Slice 2: Large Alternating Project Spotlights (no conventional cards) -->
		<div class="divide-y divide-[var(--color-hairline-dark)]/70">
			{#each featuredProjects as project, index (project.slug)}
				{@const visual = getPrimaryVisual(project)}
				{@const reversed = index % 2 === 1}
				<article class="relative py-16 first:pt-2 last:pb-10 sm:py-24 lg:py-28">
					<div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
						<!-- Narrative Column -->
						<div
							class={`relative z-10 space-y-5 lg:col-span-5 ${
								reversed ? 'lg:order-2' : 'lg:order-1'
							}`}
						>
							<div class="flex flex-wrap items-center gap-3 text-xs">
								<span
									class="font-display text-xs font-semibold tracking-[0.18em] text-[var(--color-accent-dark)]"
								>
									{formatIndex(index)}
								</span>
								<span aria-hidden="true" class="text-[var(--color-dark-subtle)]">/</span>
								<span
									class="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent-dark)]/35 bg-[var(--color-badge-dark)]/80 px-3 py-1 font-medium text-[var(--color-accent-dark)]"
								>
									<Icon icon="lucide:activity" width="12" aria-hidden="true" />
									<span>{project.statusLabel}</span>
								</span>
								<span class="text-[var(--color-dark-muted)]">
									{formatPeriod(project.startPeriod, project.endPeriod)}
								</span>
							</div>

							<div>
								<h3
									class="font-display text-3xl leading-[1.08] font-bold tracking-[-0.02em] text-[var(--color-dark-ink)] sm:text-4xl"
								>
									{#if project.hasCaseStudy === true}
										<a
											href={`/projects/${project.slug}`}
											class="transition-colors hover:text-[var(--color-accent-dark)]"
										>
											{project.title}
										</a>
									{:else}
										{project.title}
									{/if}
								</h3>
								<p
									class="mt-3 text-base leading-relaxed text-[var(--color-dark-ink)]/90 sm:text-lg"
								>
									{project.summary}
								</p>
							</div>

							<p
								class="border-l-2 border-[var(--color-accent-dark)]/55 pl-4 text-sm leading-relaxed text-[var(--color-dark-muted)]"
							>
								<span class="font-semibold text-[var(--color-dark-ink)]">Why it exists:</span>
								{project.whyBuilt}
							</p>

							<ul class="space-y-2 text-sm leading-relaxed text-[var(--color-dark-muted)]">
								{#each project.definingFeatures as feature (feature)}
									<li class="flex items-start gap-2.5">
										<Icon
											icon="lucide:check"
											width="15"
											class="mt-1 shrink-0 text-[var(--color-accent-dark)]"
											aria-hidden="true"
										/>
										<span>{feature}</span>
									</li>
								{/each}
							</ul>

							<div class="flex flex-wrap gap-1.5 pt-1">
								{#each project.tags.slice(0, 6) as tag (tag)}
									<span
										class="border-b border-[var(--color-hairline-dark)] px-1.5 py-0.5 text-xs font-medium text-[var(--color-dark-subtle)]"
									>
										{tag}
									</span>
								{/each}
							</div>

							<div class="flex flex-wrap items-center gap-3 pt-2">
								{#if project.hasCaseStudy === true}
									<a
										href={`/projects/${project.slug}`}
										class="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-dark-ink)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-accent-dark)]"
									>
										<span>Read case study</span>
										<Icon icon="lucide:arrow-right" width="15" aria-hidden="true" />
									</a>
								{/if}
								{#if project.liveUrl}
									<a
										href={project.liveUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--color-hairline-dark)] px-4 py-2 text-sm font-medium text-[var(--color-dark-ink)] transition-colors hover:border-[var(--color-accent-dark)] hover:text-[var(--color-accent-dark)]"
									>
										<span>Live site</span>
										<Icon icon="lucide:arrow-up-right" width="14" aria-hidden="true" />
									</a>
								{/if}
								{#if project.githubUrl}
									<a
										href={project.githubUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--color-hairline-dark)] px-4 py-2 text-sm font-medium text-[var(--color-dark-muted)] transition-colors hover:border-[var(--color-dark-ink)]/50 hover:text-[var(--color-dark-ink)]"
									>
										<Icon icon="lucide:github" width="16" aria-hidden="true" />
										<span>Repository</span>
									</a>
								{/if}
							</div>
						</div>

						<!-- Layered Visual Stage (atmospheric blurred backdrop + sharp parallax foreground) -->
						<div class={`relative lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
							{#if visual}
								<!-- Blurred background atmosphere derived from the project's own preview -->
								<div
									aria-hidden="true"
									use:parallax={{ speed: 0.24, maxOffset: 44 }}
									class="parallax-layer pointer-events-none absolute -inset-6 -z-0 overflow-hidden rounded-3xl sm:-inset-10"
								>
									<img
										src={visual.src}
										alt=""
										loading="lazy"
										decoding="async"
										class="h-full w-full scale-125 object-cover opacity-32 blur-[40px] saturate-[1.5]"
									/>
									<div
										class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,var(--color-band-projects)_82%)]"
									></div>
								</div>

								<!-- Sharp foreground preview + architecture schematic -->
								<div
									use:reveal={{ variant: 'fade-scale', delay: 110 }}
									class="relative z-10 space-y-4"
								>
									<div
										use:parallax={{ speed: -0.1, maxOffset: 20 }}
										class="parallax-layer overflow-hidden rounded-xl shadow-[0_24px_60px_-20px_rgba(4,9,18,0.75)] ring-1 ring-white/12"
									>
										<button
											type="button"
											onclick={() => openPreview(visual)}
											aria-label={`Preview ${project.title} image`}
											class="group/image relative block w-full cursor-zoom-in overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-dark)]"
										>
											<img
												src={visual.src}
												alt={visual.alt}
												loading="lazy"
												decoding="async"
												class="block aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover/image:scale-[1.02]"
											/>
											<span
												aria-hidden="true"
												class="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#0d131d]/85 px-3 py-1.5 text-xs font-medium text-[var(--color-dark-ink)] shadow-sm backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover/image:opacity-100 sm:group-focus-visible/image:opacity-100"
											>
												<Icon icon="lucide:zoom-in" width="14" />
												<span>Preview</span>
											</span>
										</button>
									</div>
									<ProjectDiagram type={project.diagramType} title={project.title} theme="dark" />
								</div>
							{:else}
								<!-- Daymark: no screenshot on disk; use verified architecture schematic -->
								<div class="relative z-10">
									<div
										use:parallax={{ speed: -0.08, maxOffset: 16 }}
										class="parallax-layer shadow-[0_24px_60px_-20px_rgba(4,9,18,0.65)]"
									>
										<ProjectDiagram type={project.diagramType} title={project.title} theme="dark" />
									</div>
								</div>
							{/if}
						</div>
					</div>
				</article>
			{/each}
		</div>

		<!-- Slice 3: Additional Projects — Smaller Alternating Editorial Entries -->
		<div class="mt-20 border-t border-[var(--color-hairline-dark)] pt-16 sm:mt-24 sm:pt-20">
			<div class="mb-10 flex flex-col justify-between gap-3 sm:mb-14 sm:flex-row sm:items-end">
				<div>
					<h3
						class="font-display text-2xl font-bold tracking-tight text-[var(--color-dark-ink)] sm:text-3xl"
					>
						Academic &amp; earlier systems
					</h3>
				</div>
				<p class="max-w-[42ch] text-sm text-[var(--color-dark-muted)]">
					Smaller-scale entries following the same architecture-first approach.
				</p>
			</div>

			<div class="divide-y divide-[var(--color-hairline-dark)]/60">
				{#each secondaryProjects as project, index (project.slug)}
					{@const visual = getPrimaryVisual(project)}
					{@const reversed = index % 2 === 1}
					<article class="py-10 first:pt-0 sm:py-12">
						<div class="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
							<!-- Compact Narrative -->
							<div
								class={`space-y-3 lg:col-span-7 ${
									reversed ? 'lg:order-2 lg:text-right' : 'lg:order-1'
								}`}
							>
								<div
									class={`flex flex-wrap items-center gap-2.5 text-xs text-[var(--color-dark-subtle)] ${
										reversed ? 'lg:justify-end' : ''
									}`}
								>
									<span
										class="font-display font-semibold tracking-[0.16em] text-[var(--color-accent-dark)]"
									>
										{formatIndex(featuredProjects.length + index)}
									</span>
									<span aria-hidden="true">·</span>
									<span class="tracking-wide uppercase">
										{formatPeriod(project.startPeriod, project.endPeriod)}
									</span>
									<span aria-hidden="true">·</span>
									<span>{project.platform}</span>
								</div>

								<h4
									class="font-display text-2xl font-bold tracking-tight text-[var(--color-dark-ink)]"
								>
									{#if project.hasCaseStudy === true}
										<a
											href={`/projects/${project.slug}`}
											class="transition-colors hover:text-[var(--color-accent-dark)]"
										>
											{project.title}
										</a>
									{:else}
										{project.title}
									{/if}
								</h4>

								<p
									class={`max-w-[56ch] text-sm leading-relaxed text-[var(--color-dark-muted)] sm:text-base ${
										reversed ? 'lg:ml-auto' : ''
									}`}
								>
									{project.summary}
								</p>

								<p class="text-xs text-[var(--color-dark-subtle)]">
									{project.role}
								</p>

								<div
									class={`flex flex-wrap items-center gap-4 pt-1 ${
										reversed ? 'lg:justify-end' : ''
									}`}
								>
									{#if project.hasCaseStudy === true}
										<a
											href={`/projects/${project.slug}`}
											class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-dark)] underline decoration-[var(--color-accent-dark)]/40 underline-offset-4 transition-colors hover:decoration-[var(--color-accent-dark)]"
										>
											<span>Read case study</span>
											<Icon icon="lucide:arrow-right" width="14" aria-hidden="true" />
										</a>
									{/if}
									{#if project.githubUrl}
										<a
											href={project.githubUrl}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={`${project.title} source on GitHub`}
											class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--color-hairline-dark)] text-[var(--color-dark-muted)] transition-colors hover:border-[var(--color-dark-ink)]/50 hover:text-[var(--color-dark-ink)]"
										>
											<Icon icon="lucide:github" width="17" aria-hidden="true" />
										</a>
									{/if}
								</div>
							</div>

							<!-- Compact Preview + Architecture Diagram -->
							{#if visual}
								<div
									class={`relative space-y-3 lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
								>
									<div
										aria-hidden="true"
										class="pointer-events-none absolute -inset-3 -z-0 overflow-hidden rounded-2xl"
									>
										<img
											src={visual.src}
											alt=""
											loading="lazy"
											decoding="async"
											class="h-full w-full scale-115 object-cover opacity-22 blur-[26px] saturate-[1.35]"
										/>
									</div>
									<div
										class="relative z-10 overflow-hidden rounded-lg shadow-[0_14px_34px_-16px_rgba(4,9,18,0.7)] ring-1 ring-white/10"
									>
										<button
											type="button"
											onclick={() => openPreview(visual)}
											aria-label={`Preview ${project.title} image`}
											class="group/image relative block w-full cursor-zoom-in overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-dark)]"
										>
											<img
												src={visual.src}
												alt={visual.alt}
												loading="lazy"
												decoding="async"
												class="block aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover/image:scale-[1.025]"
											/>
											<span
												aria-hidden="true"
												class="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#0d131d]/85 px-3 py-1.5 text-xs font-medium text-[var(--color-dark-ink)] shadow-sm backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover/image:opacity-100 sm:group-focus-visible/image:opacity-100"
											>
												<Icon icon="lucide:zoom-in" width="14" />
												<span>Preview</span>
											</span>
										</button>
									</div>
									<div class="relative z-10">
										<ProjectDiagram type={project.diagramType} title={project.title} theme="dark" />
									</div>
								</div>
							{/if}
						</div>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>

<ImagePreviewModal
	images={previewImages}
	currentIndex={0}
	open={previewVisual !== null}
	onClose={closePreview}
	onSelect={() => {}}
/>
