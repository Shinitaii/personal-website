<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { reveal } from '$lib/actions/reveal';
</script>

<section
	aria-labelledby="intro-heading"
	class="bg-[var(--color-paper-tint)] py-20 text-[var(--color-ink)] sm:py-24"
>
	<div class="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
		<div class="lg:col-span-5" use:reveal>
			<p class="mb-3 text-xs font-medium tracking-[0.16em] text-[var(--color-ink-muted)] uppercase">
				{profile.intro.eyebrow}
			</p>
			<h2
				id="intro-heading"
				class="font-display text-3xl leading-[1.12] font-bold tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl"
			>
				AI fluency,
				<span class="font-editorial font-normal text-[var(--color-accent-light)] italic">
					not AI dependency.
				</span>
			</h2>
		</div>

		<div class="space-y-5 lg:col-span-7" use:reveal={{ delay: 80 }}>
			{#each profile.intro.paragraphs as paragraph, index (index)}
				<p class="max-w-[62ch] text-base leading-[1.75] text-[var(--color-ink-muted)] sm:text-lg">
					{paragraph}
				</p>
			{/each}
		</div>
	</div>
</section>
