<script lang="ts">
	import { profile } from '$lib/data/profile';

	const copyrightYears = '2022–2026';
</script>

<footer
	class="border-t border-[var(--color-hairline-light)] bg-[var(--color-paper)] text-[var(--color-ink-muted)]"
>
	<div
		class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center sm:px-8"
	>
		<p>&copy; {copyrightYears} {profile.name}. Built with SvelteKit and deliberate engineering.</p>
		<div class="flex flex-wrap items-center gap-6">
			<a
				href={profile.contact.sourceUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex min-h-[44px] items-center font-medium text-[var(--color-ink)] underline decoration-[var(--color-hairline-light)] underline-offset-4 transition-colors hover:decoration-[var(--color-ink)]"
			>
				Source Code
			</a>
			<a
				href="#top"
				class="inline-flex min-h-[44px] items-center font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
			>
				Top
			</a>
		</div>
	</div>
</footer>
