<script lang="ts">
	import Icon from '@iconify/svelte';
	import { profile } from '$lib/data/profile';
	import { reveal } from '$lib/actions/reveal';

	let copyState = $state<'idle' | 'copied' | 'error'>('idle');
	let resetTimer: ReturnType<typeof setTimeout> | undefined;

	async function copyEmail() {
		clearTimeout(resetTimer);
		try {
			await navigator.clipboard.writeText(profile.contact.email);
			copyState = 'copied';
		} catch {
			copyState = 'error';
		}
		resetTimer = setTimeout(() => {
			copyState = 'idle';
		}, 2500);
	}
</script>

<section
	id="contact"
	aria-labelledby="contact-heading"
	class="bg-[var(--color-paper)] py-20 text-[var(--color-ink)] sm:py-28"
>
	<div class="mx-auto max-w-6xl px-5 sm:px-8" use:reveal>
		<p class="mb-3 text-xs font-medium tracking-[0.16em] text-[var(--color-ink-muted)] uppercase">
			{profile.contact.eyebrow}
		</p>

		<div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
			<div class="lg:col-span-8">
				<h2
					id="contact-heading"
					class="font-display text-3xl leading-[1.08] font-bold tracking-[-0.025em] sm:text-5xl"
				>
					Let’s build something
					<span class="font-editorial font-normal text-[var(--color-accent-light)] italic">
						deliberate.
					</span>
				</h2>
				<p
					class="mt-5 max-w-[54ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg"
				>
					{profile.contact.lead}
				</p>

				<div class="mt-8 flex flex-wrap items-center gap-3.5">
					<a
						href={`mailto:${profile.contact.email}`}
						class="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-semibold text-[var(--color-paper)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-light)] active:translate-y-0 sm:text-base"
					>
						<Icon icon="lucide:mail" width="18" aria-hidden="true" />
						<span>{profile.contact.email}</span>
					</a>

					<button
						type="button"
						onclick={copyEmail}
						class="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-ink)]/25 bg-transparent px-5 py-3 text-sm font-semibold text-[var(--color-ink)] transition-colors duration-200 hover:border-[var(--color-ink)] hover:bg-[var(--color-paper-tint)]"
					>
						{#if copyState === 'copied'}
							<Icon icon="lucide:check" width="16" aria-hidden="true" />
							<span>Email copied</span>
						{:else if copyState === 'error'}
							<Icon icon="lucide:alert-circle" width="16" aria-hidden="true" />
							<span>Copy failed — use link</span>
						{:else}
							<Icon icon="lucide:copy" width="16" aria-hidden="true" />
							<span>Copy email</span>
						{/if}
					</button>

					<span role="status" aria-live="polite" class="sr-only">
						{#if copyState === 'copied'}
							Email address {profile.contact.email} copied to clipboard.
						{:else if copyState === 'error'}
							Could not copy email automatically. Use the mailto link for {profile.contact.email}.
						{/if}
					</span>
				</div>
			</div>

			<div
				class="flex flex-col gap-3 border-t border-[var(--color-hairline-light)] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
			>
				<p class="text-xs font-medium tracking-[0.14em] text-[var(--color-ink-subtle)] uppercase">
					Profiles
				</p>
				<a
					href={profile.contact.github.url}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex min-h-[44px] items-center justify-between rounded-lg border border-[var(--color-hairline-light)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-paper-tint)]"
				>
					<span class="inline-flex items-center gap-2.5">
						<Icon icon="mdi:github" width="18" aria-hidden="true" />
						<span>{profile.contact.github.label}</span>
					</span>
					<span class="text-xs text-[var(--color-ink-muted)]">{profile.contact.github.handle}</span>
				</a>
				<a
					href={profile.contact.linkedin.url}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex min-h-[44px] items-center justify-between rounded-lg border border-[var(--color-hairline-light)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-paper-tint)]"
				>
					<span class="inline-flex items-center gap-2.5">
						<Icon icon="mdi:linkedin" width="18" aria-hidden="true" />
						<span>{profile.contact.linkedin.label}</span>
					</span>
					<span class="text-xs text-[var(--color-ink-muted)]"
						>{profile.contact.linkedin.handle}</span
					>
				</a>
			</div>
		</div>
	</div>
</section>
