<script lang="ts">
	import Icon from '@iconify/svelte';
	import ProjectDiagram from '$lib/components/ProjectDiagram.svelte';
	import { getFeaturedProjects, getSecondaryProjects } from '$lib/data/projects';
	import { formatPeriod } from '$lib/utils/period';
	import { reveal } from '$lib/actions/reveal';

	const featuredProjects = getFeaturedProjects();
	const secondaryProjects = getSecondaryProjects();
</script>

<section
	id="projects"
	aria-labelledby="projects-heading"
	class="bg-[var(--color-band-projects)] py-20 text-[var(--color-dark-ink)] sm:py-28"
>
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div
			class="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--color-hairline-dark)] pb-8 sm:mb-16 lg:flex-row lg:items-end"
			use:reveal
		>
			<div>
				<p
					class="mb-3 text-xs font-medium tracking-[0.16em] text-[var(--color-accent-dark)] uppercase"
				>
					Selected Work
				</p>
				<h2
					id="projects-heading"
					class="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] sm:text-4xl lg:text-5xl"
				>
					Products built around
					<span class="font-editorial font-normal text-[var(--color-accent-dark)] italic">
						real constraints
					</span>
				</h2>
			</div>
			<p class="max-w-[46ch] text-sm leading-relaxed text-[var(--color-dark-muted)] sm:text-base">
				Concise summaries here—open any case study for architecture, product trade-offs, AI workflow
				boundaries, and current implementation status.
			</p>
		</div>

		<!-- Featured Case Studies -->
		<div class="grid gap-8 lg:gap-10">
			{#each featuredProjects as project, index (project.slug)}
				<article
					use:reveal={{ delay: index * 80 }}
					class="group rounded-2xl border border-[var(--color-hairline-dark)] bg-[var(--color-band-projects-card)] p-6 transition-colors duration-300 hover:border-[#536c93] sm:p-8 lg:p-10"
				>
					<div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
						<div class="space-y-5 lg:col-span-7">
							<div class="flex flex-wrap items-center gap-3 text-xs">
								<span
									class="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent-dark)]/40 bg-[#182436] px-3 py-1 font-medium text-[var(--color-accent-dark)]"
								>
									<Icon icon="lucide:activity" width="13" aria-hidden="true" />
									<span>{project.statusLabel}</span>
								</span>
								<span class="text-[var(--color-dark-muted)]">
									{formatPeriod(project.startPeriod, project.endPeriod)}
								</span>
								<span aria-hidden="true" class="text-[var(--color-dark-subtle)]">·</span>
								<span class="text-[var(--color-dark-muted)]">{project.platform}</span>
							</div>

							<div>
								<h3
									class="font-display text-2xl font-bold tracking-tight text-[var(--color-dark-ink)] sm:text-3xl"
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
									class="mt-2 text-base leading-relaxed text-[var(--color-dark-ink)]/90 sm:text-lg"
								>
									{project.summary}
								</p>
							</div>

							<p
								class="border-l-2 border-[var(--color-accent-dark)]/60 pl-4 text-sm leading-relaxed text-[var(--color-dark-muted)]"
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

							<div class="flex flex-wrap items-center gap-3 pt-2">
								{#if project.hasCaseStudy === true}
									<a
										href={`/projects/${project.slug}`}
										class="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-dark-ink)] px-5 py-2.5 text-sm font-semibold text-[#111318] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-dark)]"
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
										<Icon icon="mdi:github" width="16" aria-hidden="true" />
										<span>Repository</span>
									</a>
								{/if}
							</div>
						</div>

						<div class="space-y-4 lg:col-span-5">
							<ProjectDiagram type={project.diagramType} title={project.title} theme="dark" />
							<div class="flex flex-wrap gap-1.5">
								{#each project.tags.slice(0, 6) as tag (tag)}
									<span
										class="rounded-md border border-[var(--color-hairline-dark)] bg-[#18202e] px-2.5 py-1 text-xs font-medium text-[var(--color-dark-muted)]"
									>
										{tag}
									</span>
								{/each}
							</div>
						</div>
					</div>
				</article>
			{/each}
		</div>

		<!-- Additional Work -->
		<div class="mt-16 sm:mt-20" use:reveal>
			<h3
				class="mb-6 text-xs font-medium tracking-[0.16em] text-[var(--color-dark-muted)] uppercase"
			>
				Additional Projects &amp; Academic Systems
			</h3>
			<div
				class="divide-y divide-[var(--color-hairline-dark)] border-t border-b border-[var(--color-hairline-dark)]"
			>
				{#each secondaryProjects as project (project.slug)}
					<article class="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-center sm:gap-6">
						<div class="sm:col-span-3">
							<p
								class="text-xs font-medium tracking-wide text-[var(--color-dark-subtle)] uppercase"
							>
								{formatPeriod(project.startPeriod, project.endPeriod)}
							</p>
							<h4 class="font-display mt-1 text-xl font-bold text-[var(--color-dark-ink)]">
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
							<p class="mt-0.5 text-xs text-[var(--color-dark-muted)]">
								{project.role} · {project.platform}
							</p>
						</div>

						<p class="text-sm leading-relaxed text-[var(--color-dark-muted)] sm:col-span-6">
							{project.summary}
						</p>

						<div class="flex flex-wrap items-center gap-4 sm:col-span-3 sm:justify-end">
							{#if project.hasCaseStudy === true}
								<a
									href={`/projects/${project.slug}`}
									class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-dark)] underline decoration-[var(--color-accent-dark)]/40 underline-offset-4 transition-colors hover:decoration-[var(--color-accent-dark)]"
								>
									<span>Case study</span>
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
									<Icon icon="mdi:github" width="17" aria-hidden="true" />
								</a>
							{/if}
						</div>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>
