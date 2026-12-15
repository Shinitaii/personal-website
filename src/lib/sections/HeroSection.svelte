<script lang="ts">
	import Icon from '@iconify/svelte';
	import { profile } from '$lib/data/profile';
</script>

<section
	aria-labelledby="hero-heading"
	class="relative overflow-hidden border-b border-[var(--color-hairline-light)] bg-[var(--color-paper)] text-[var(--color-ink)]"
>
	<div
		class="mx-auto flex max-w-6xl flex-col justify-center px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:min-h-[calc(100vh-4.75rem)] lg:py-14"
	>
		<div class="max-w-4xl">
			<p
				class="mb-4 text-xs font-medium tracking-[0.16em] text-[var(--color-ink-muted)] uppercase sm:text-sm"
			>
				{profile.name} <span aria-hidden="true">·</span>
				{profile.roleTitle}
			</p>

			<h1
				id="hero-heading"
				class="font-display text-[clamp(2.35rem,5vw,4.5rem)] leading-[1.04] font-bold tracking-[-0.03em] text-[var(--color-ink)]"
			>
				{profile.headline.lead}
				<span
					class="font-editorial font-normal tracking-[-0.01em] text-[var(--color-accent-light)] italic"
				>
					{profile.headline.emphasis}
				</span>
				{profile.headline.tail}
			</h1>

			<p
				class="mt-6 max-w-[58ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:mt-7 sm:text-lg"
			>
				{profile.heroLead}
			</p>

			<div class="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-9">
				<a
					href="#projects"
					class="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-[var(--color-paper)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-light)] active:translate-y-0"
				>
					<span>View selected work</span>
					<Icon icon="lucide:arrow-down-right" width="16" aria-hidden="true" />
				</a>
				<a
					href="#contact"
					class="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--color-ink)]/25 bg-transparent px-6 py-3 text-sm font-semibold text-[var(--color-ink)] transition-colors duration-200 hover:border-[var(--color-ink)] hover:bg-[var(--color-paper-tint)]"
				>
					<span>Get in touch</span>
				</a>
			</div>

			<div
				class="mt-10 hidden items-center gap-2 text-xs tracking-[0.12em] text-[var(--color-ink-subtle)] uppercase lg:mt-14 lg:inline-flex"
			>
				<Icon icon="lucide:arrow-down" width="14" aria-hidden="true" />
				<span>Scroll to explore</span>
			</div>
		</div>
	</div>
</section>
