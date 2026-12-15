<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { reveal } from '$lib/actions/reveal';
</script>

<section
	id="capabilities"
	aria-labelledby="capabilities-heading"
	class="border-t border-[var(--color-hairline-dark)]/60 bg-[var(--color-band-capabilities)] py-20 text-[var(--color-dark-ink)] sm:py-28"
>
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div
			class="mb-12 flex flex-col justify-between gap-4 sm:mb-14 lg:flex-row lg:items-end"
			use:reveal
		>
			<div>
				<p
					class="mb-3 text-xs font-medium tracking-[0.16em] text-[var(--color-accent-dark)] uppercase"
				>
					Capabilities
				</p>
				<h2
					id="capabilities-heading"
					class="font-display text-3xl leading-[1.12] font-bold tracking-[-0.02em] sm:text-4xl"
				>
					Areas of engineering ownership
				</h2>
			</div>
			<p class="max-w-[44ch] text-sm leading-relaxed text-[var(--color-dark-muted)]">
				Tools serve the architecture. These are the system layers I design, validate, and operate
				across products.
			</p>
		</div>

		<div
			class="divide-y divide-[var(--color-hairline-dark)] border-t border-b border-[var(--color-hairline-dark)]"
		>
			{#each profile.capabilities as cap, index (cap.domain)}
				<div
					use:reveal={{ delay: index * 50 }}
					class="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
				>
					<h3 class="font-display text-lg font-semibold text-[var(--color-dark-ink)] sm:col-span-4">
						{cap.domain}
					</h3>
					<div class="space-y-2 sm:col-span-8">
						<p class="text-sm leading-relaxed text-[var(--color-dark-ink)]/90 sm:text-base">
							{cap.summary}
						</p>
						<p class="text-xs tracking-wide text-[var(--color-dark-subtle)]">
							{cap.contexts}
						</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
