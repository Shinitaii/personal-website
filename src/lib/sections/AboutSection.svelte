<script lang="ts">
	import Icon from '@iconify/svelte';
	import { profile } from '$lib/data/profile';
	import { getVisibleExperiences } from '$lib/data/experience';
	import { reveal } from '$lib/actions/reveal';

	const visibleExperiences = getVisibleExperiences();
	const primaryExperience = visibleExperiences[0];
</script>

<section
	id="about"
	aria-labelledby="about-heading"
	class="border-t border-[var(--color-hairline-dark)]/60 bg-[var(--color-band-about)] py-20 text-[var(--color-dark-ink)] sm:py-24"
>
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div class="mb-12" use:reveal>
			<p
				class="mb-3 text-xs font-medium tracking-[0.16em] text-[var(--color-accent-dark)] uppercase"
			>
				Background
			</p>
			<h2
				id="about-heading"
				class="font-display text-3xl leading-[1.12] font-bold tracking-[-0.02em] sm:text-4xl"
			>
				Experience, education &amp; credentials
			</h2>
		</div>

		<div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
			<!-- Work Experience -->
			{#if primaryExperience}
				<article
					use:reveal
					class="rounded-2xl border border-[var(--color-hairline-dark)] bg-[#182233] p-6 sm:p-8 lg:col-span-7"
				>
					<div class="flex flex-wrap items-baseline justify-between gap-2">
						<p
							class="text-xs font-medium tracking-[0.14em] text-[var(--color-accent-dark)] uppercase"
						>
							Work Experience
						</p>
						<span class="text-xs text-[var(--color-dark-muted)]">
							{primaryExperience.periodLabel}
							{#if primaryExperience.renderedHours}
								· {primaryExperience.renderedHours} hours
							{/if}
						</span>
					</div>
					<h3 class="font-display mt-3 text-xl font-bold text-[var(--color-dark-ink)] sm:text-2xl">
						{#if primaryExperience.hasCaseStudy === true}
							<a
								href={`/experience/${primaryExperience.slug}`}
								class="transition-colors hover:text-[var(--color-accent-dark)]"
							>
								{primaryExperience.organization}
							</a>
						{:else}
							{primaryExperience.organization}
						{/if}
					</h3>
					<p class="mt-1 text-sm font-medium text-[var(--color-dark-muted)]">
						{primaryExperience.role}
					</p>
					<p class="mt-4 text-sm leading-relaxed text-[var(--color-dark-ink)]/90 sm:text-base">
						{primaryExperience.summary}
					</p>
					<ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--color-dark-muted)]">
						{#each primaryExperience.highlights as bullet (bullet)}
							<li class="flex items-start gap-2.5">
								<Icon
									icon="lucide:check"
									width="15"
									class="mt-1 shrink-0 text-[var(--color-accent-dark)]"
									aria-hidden="true"
								/>
								<span>{bullet}</span>
							</li>
						{/each}
					</ul>
					{#if primaryExperience.hasCaseStudy === true}
						<div class="mt-6">
							<a
								href={`/experience/${primaryExperience.slug}`}
								class="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--color-dark-ink)] px-5 py-2.5 text-sm font-semibold text-[#111318] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-dark)]"
							>
								<span>Read experience case study</span>
								<Icon icon="lucide:arrow-right" width="15" aria-hidden="true" />
							</a>
						</div>
					{/if}
				</article>
			{/if}

			<!-- Education + Certification -->
			<div class="flex flex-col gap-6 lg:col-span-5" use:reveal={{ delay: 80 }}>
				<article class="rounded-2xl border border-[var(--color-hairline-dark)] bg-[#182233] p-6">
					<div class="flex flex-wrap items-baseline justify-between gap-2">
						<p
							class="text-xs font-medium tracking-[0.14em] text-[var(--color-accent-dark)] uppercase"
						>
							Education
						</p>
						<span class="text-xs text-[var(--color-dark-muted)]">
							{profile.about.education.period}
						</span>
					</div>
					<h3 class="font-display mt-3 text-lg font-bold text-[var(--color-dark-ink)] sm:text-xl">
						{profile.about.education.institution}
					</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-[var(--color-dark-muted)]">
						{profile.about.education.degree}
					</p>
				</article>

				<article class="rounded-2xl border border-[var(--color-hairline-dark)] bg-[#182233] p-6">
					<div class="flex flex-wrap items-baseline justify-between gap-2">
						<p
							class="text-xs font-medium tracking-[0.14em] text-[var(--color-accent-dark)] uppercase"
						>
							Certification
						</p>
						<span class="text-xs text-[var(--color-dark-muted)]">
							{profile.about.certification.period}
						</span>
					</div>
					<h3 class="font-display mt-3 text-lg font-bold text-[var(--color-dark-ink)] sm:text-xl">
						{profile.about.certification.title}
					</h3>
					<p class="mt-1 text-sm text-[var(--color-dark-muted)]">
						{profile.about.certification.issuer}
					</p>
					<a
						href={profile.about.certification.proofUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-dark)] underline decoration-[var(--color-accent-dark)]/40 underline-offset-4 transition-colors hover:decoration-[var(--color-accent-dark)]"
					>
						<span>Verify credential on Credly</span>
						<Icon icon="lucide:arrow-up-right" width="14" aria-hidden="true" />
					</a>
				</article>
			</div>
		</div>
	</div>
</section>
