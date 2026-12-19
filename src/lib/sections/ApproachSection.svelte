<script lang="ts">
	import { profile } from '$lib/data/profile';
</script>

<section
	id="approach"
	aria-labelledby="approach-heading"
	class="border-t border-[var(--color-hairline-dark)]/60 bg-[var(--color-band-approach)] py-20 text-[var(--color-dark-ink)] sm:py-28"
>
	<div class="mx-auto max-w-6xl px-5 sm:px-8">
		<div class="mb-12 max-w-2xl sm:mb-16">
			<h2
				id="approach-heading"
				class="font-display text-3xl leading-[1.12] font-bold tracking-[-0.02em] sm:text-4xl"
			>
				How I direct systems—and AI tools—toward
				<span class="font-editorial font-normal text-[var(--color-accent-dark)]">
					reliable software
				</span>
			</h2>
		</div>

		<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
			{#each profile.approach as item (item.index)}
				<article class="border-t border-[var(--color-hairline-dark)] pt-6">
					<div class="mb-3 flex items-baseline gap-3">
						<span class="font-editorial text-2xl text-[var(--color-accent-dark)]">
							{item.index}
						</span>
						<h3 class="font-display text-xl font-semibold text-[var(--color-dark-ink)]">
							{item.title}
						</h3>
					</div>
					<p class="max-w-[56ch] text-sm leading-[1.7] text-[var(--color-dark-muted)] sm:text-base">
						{item.description}
					</p>
				</article>
			{/each}
		</div>
	</div>
</section>
