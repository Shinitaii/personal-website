<script lang="ts">
	import Icon from '@iconify/svelte';
	import { profile } from '$lib/data/profile';
	import { reveal } from '$lib/actions/reveal';
	import { parallax } from '$lib/actions/parallax';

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
	class="relative overflow-hidden border-t border-[var(--color-hairline-light)] bg-[var(--color-paper)] py-24 text-[var(--color-ink)] sm:py-36"
>
	<!-- Subtle atmospheric depth backdrop -->
	<div
		aria-hidden="true"
		use:parallax={{ speed: 0.16, maxOffset: 30 }}
		class="parallax-layer pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(30,58,95,0.09)_0%,transparent_70%)] blur-2xl"
	></div>
	<div
		aria-hidden="true"
		use:parallax={{ speed: -0.12, maxOffset: 24 }}
		class="parallax-layer pointer-events-none absolute -bottom-28 left-[-8%] h-[360px] w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(147,197,253,0.16)_0%,transparent_72%)] blur-2xl"
	></div>

	<div class="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
		<div use:reveal class="max-w-4xl">
			<p
				class="mb-4 text-xs font-medium tracking-[0.18em] text-[var(--color-accent-light)] uppercase"
			>
				{profile.contact.eyebrow} · {profile.location}
			</p>

			<h2
				id="contact-heading"
				class="font-display text-[clamp(2.4rem,5.4vw,4.75rem)] leading-[1.02] font-bold tracking-[-0.03em] text-[var(--color-ink)]"
			>
				Let’s build something
				<span class="font-editorial font-normal text-[var(--color-accent-light)] italic">
					deliberate.
				</span>
			</h2>

			<p
				class="mt-6 max-w-[52ch] text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg"
			>
				{profile.contact.lead}
			</p>
		</div>

		<!-- Primary Email Action & Secondary Editorial Navigation -->
		<div
			use:reveal={{ delay: 90 }}
			class="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--color-hairline-light)] pt-10 lg:mt-16 lg:grid-cols-12 lg:items-end"
		>
			<div class="space-y-5 lg:col-span-7">
				<p class="text-xs font-semibold tracking-[0.14em] text-[var(--color-ink-subtle)] uppercase">
					Direct Email
				</p>

				<div class="flex flex-wrap items-center gap-4">
					<a
						href={`mailto:${profile.contact.email}`}
						class="group font-display inline-flex min-h-[48px] items-center gap-3 text-2xl font-bold tracking-tight text-[var(--color-ink)] underline decoration-[var(--color-accent-light)]/35 decoration-2 underline-offset-8 transition-colors hover:text-[var(--color-accent-light)] hover:decoration-[var(--color-accent-light)] sm:text-3xl"
					>
						<span>{profile.contact.email}</span>
						<Icon
							icon="lucide:arrow-up-right"
							width="22"
							class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
							aria-hidden="true"
						/>
					</a>
				</div>

				<div class="pt-1">
					<button
						type="button"
						onclick={copyEmail}
						class="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-ink)]/25 bg-[var(--color-paper)]/80 px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-ink)] hover:bg-[var(--color-paper-tint)]"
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
				class="space-y-2 lg:col-span-5 lg:border-l lg:border-[var(--color-hairline-light)] lg:pl-10"
			>
				<p
					class="mb-3 text-xs font-semibold tracking-[0.14em] text-[var(--color-ink-subtle)] uppercase"
				>
					Elsewhere
				</p>
				<div
					class="divide-y divide-[var(--color-hairline-light)] border-t border-b border-[var(--color-hairline-light)]"
				>
					<a
						href={profile.contact.github.url}
						target="_blank"
						rel="noopener noreferrer"
						class="group flex min-h-[52px] items-center justify-between py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent-light)]"
					>
						<span class="inline-flex items-center gap-2.5">
							<Icon icon="mdi:github" width="18" aria-hidden="true" />
							<span>{profile.contact.github.label}</span>
						</span>
						<span class="inline-flex items-center gap-2 text-xs text-[var(--color-ink-muted)]">
							<span>{profile.contact.github.handle}</span>
							<Icon
								icon="lucide:arrow-up-right"
								width="14"
								class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
								aria-hidden="true"
							/>
						</span>
					</a>
					<a
						href={profile.contact.linkedin.url}
						target="_blank"
						rel="noopener noreferrer"
						class="group flex min-h-[52px] items-center justify-between py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent-light)]"
					>
						<span class="inline-flex items-center gap-2.5">
							<Icon icon="mdi:linkedin" width="18" aria-hidden="true" />
							<span>{profile.contact.linkedin.label}</span>
						</span>
						<span class="inline-flex items-center gap-2 text-xs text-[var(--color-ink-muted)]">
							<span>{profile.contact.linkedin.handle}</span>
							<Icon
								icon="lucide:arrow-up-right"
								width="14"
								class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
								aria-hidden="true"
							/>
						</span>
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
