<script lang="ts">
	import Icon from '@iconify/svelte';
	import { profile } from '$lib/data/profile';
	import { getVisibleExperiences } from '$lib/data/experience';
	import { reveal } from '$lib/actions/reveal';

	const visibleExperiences = getVisibleExperiences();
</script>

<section
	id="about"
	aria-labelledby="about-heading"
	class="border-t border-[var(--color-hairline-dark)]/60 bg-[var(--color-band-about)] py-20 text-[var(--color-dark-ink)] sm:py-28"
>
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div
			class="mb-14 flex flex-col justify-between gap-4 border-b border-[var(--color-hairline-dark)] pb-8 sm:mb-16 lg:flex-row lg:items-end"
			use:reveal
		>
			<div>
				<p
					class="mb-3 text-xs font-medium tracking-[0.16em] text-[var(--color-accent-dark)] uppercase"
				>
					Background
				</p>
				<h2
					id="about-heading"
					class="font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em] sm:text-4xl lg:text-5xl"
				>
					Experience, education
					<span class="font-editorial font-normal text-[var(--color-accent-dark)] italic">
						&amp; credentials
					</span>
				</h2>
			</div>
		</div>

		<!-- Editorial Stacked Hierarchy: Professional Experience → Education → Certifications -->
		<div class="divide-y divide-[var(--color-hairline-dark)]/75">
			<!-- Professional Experience -->
			<div class="grid grid-cols-1 gap-6 pb-12 sm:pb-14 lg:grid-cols-12 lg:gap-10" use:reveal>
				<div class="lg:col-span-4">
					<p
						class="text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-dark)] uppercase"
					>
						Professional Experience
					</p>
				</div>

				<div class="space-y-8 lg:col-span-8">
					{#each visibleExperiences as entry (entry.slug)}
						<article class="space-y-2.5">
							<div class="flex flex-wrap items-baseline justify-between gap-2">
								<h3
									class="font-display text-2xl font-bold tracking-tight text-[var(--color-dark-ink)]"
								>
									{#if entry.hasDetailRecord === true}
										<a
											href={`/experience/${entry.slug}`}
											class="transition-colors hover:text-[var(--color-accent-dark)]"
										>
											{entry.role}
										</a>
									{:else}
										{entry.role}
									{/if}
								</h3>
								<span class="text-xs font-medium text-[var(--color-dark-subtle)]">
									{entry.periodLabel}
									{#if entry.renderedHours}
										· {entry.renderedHours} hours
									{/if}
								</span>
							</div>

							<p class="text-sm font-medium text-[var(--color-dark-muted)]">
								{entry.organization}{#if entry.teamContext}
									· {entry.teamContext}
								{/if}
							</p>

							{#if entry.summary}
								<p
									class="max-w-[62ch] pt-0.5 text-sm leading-relaxed text-[var(--color-dark-ink)]/85 sm:text-base"
								>
									{entry.summary}
								</p>
							{:else}
								<p class="text-sm text-[var(--color-dark-subtle)]">
									{entry.statusLabel}
								</p>
							{/if}

							{#if entry.hasDetailRecord === true}
								<div class="pt-1">
									<a
										href={`/experience/${entry.slug}`}
										class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-dark)] underline decoration-[var(--color-accent-dark)]/40 underline-offset-4 transition-colors hover:decoration-[var(--color-accent-dark)]"
									>
										<span>View experience record</span>
										<Icon icon="lucide:arrow-right" width="14" aria-hidden="true" />
									</a>
								</div>
							{/if}
						</article>
					{/each}
				</div>
			</div>

			<!-- Education -->
			<div
				class="grid grid-cols-1 gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:gap-10"
				use:reveal={{ delay: 60 }}
			>
				<div class="lg:col-span-4">
					<p
						class="text-xs font-semibold tracking-[0.16em] text-[var(--color-dark-subtle)] uppercase"
					>
						Education
					</p>
				</div>

				<article class="space-y-1.5 lg:col-span-8">
					<div class="flex flex-wrap items-baseline justify-between gap-2">
						<h3 class="font-display text-xl font-bold tracking-tight text-[var(--color-dark-ink)]">
							{profile.about.education.institution}
						</h3>
						<span class="text-xs font-medium text-[var(--color-dark-subtle)]">
							{profile.about.education.period}
						</span>
					</div>
					<p class="text-sm leading-relaxed text-[var(--color-dark-muted)] sm:text-base">
						{profile.about.education.degree}
					</p>
				</article>
			</div>

			<!-- Certifications -->
			<div
				class="grid grid-cols-1 gap-6 pt-10 sm:pt-12 lg:grid-cols-12 lg:gap-10"
				use:reveal={{ delay: 100 }}
			>
				<div class="lg:col-span-4">
					<p
						class="text-xs font-semibold tracking-[0.16em] text-[var(--color-dark-subtle)] uppercase"
					>
						Certifications
					</p>
				</div>

				<article class="space-y-1.5 lg:col-span-8">
					<div class="flex flex-wrap items-baseline justify-between gap-2">
						<h3 class="font-display text-xl font-bold tracking-tight text-[var(--color-dark-ink)]">
							{profile.about.certification.title}
						</h3>
						<span class="text-xs font-medium text-[var(--color-dark-subtle)]">
							{profile.about.certification.period}
						</span>
					</div>
					<p class="text-sm text-[var(--color-dark-muted)]">
						{profile.about.certification.issuer}
					</p>
					<div class="pt-1">
						<a
							href={profile.about.certification.proofUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-dark)] underline decoration-[var(--color-accent-dark)]/40 underline-offset-4 transition-colors hover:decoration-[var(--color-accent-dark)]"
						>
							<span>Verify credential on Credly</span>
							<Icon icon="lucide:arrow-up-right" width="14" aria-hidden="true" />
						</a>
					</div>
				</article>
			</div>
		</div>
	</div>
</section>
