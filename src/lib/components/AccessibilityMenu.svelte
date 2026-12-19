<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from '@iconify/svelte';

	type PrefKey = 'motion' | 'contrast' | 'reel';

	interface ToggleItem {
		key: PrefKey;
		label: string;
		description: string;
		storageKey: string;
		activeValue: string;
		parentKey?: PrefKey;
	}

	const toggles: ToggleItem[] = [
		{
			key: 'motion',
			label: 'Reduce motion',
			description: 'Pause marquee and disable animations',
			storageKey: 'a11y-motion',
			activeValue: 'reduced'
		},
		{
			key: 'reel',
			label: 'Pause hero reel',
			description: 'Stop the scrolling background strip on home',
			storageKey: 'a11y-reel',
			activeValue: 'paused',
			parentKey: 'motion'
		},
		{
			key: 'contrast',
			label: 'High contrast',
			description: 'Strengthen ink, surface, and border contrast',
			storageKey: 'a11y-contrast',
			activeValue: 'high'
		}
	];

	let open = $state(false);
	let prefs = $state<Record<PrefKey, boolean>>({
		motion: false,
		contrast: false,
		reel: false
	});

	let triggerEl = $state<HTMLButtonElement | null>(null);
	let containerEl = $state<HTMLDivElement | null>(null);

	function applyPreference(item: ToggleItem, enabled: boolean, persist = true) {
		if (enabled) {
			document.documentElement.dataset[item.key] = item.activeValue;
		} else {
			delete document.documentElement.dataset[item.key];
		}

		if (persist) {
			try {
				localStorage.setItem(item.storageKey, enabled ? item.activeValue : 'default');
			} catch {
				// Ignore storage errors (private browsing, quota, etc.)
			}
		}
	}

	function togglePreference(item: ToggleItem) {
		const next = !prefs[item.key];
		prefs[item.key] = next;
		applyPreference(item, next, true);
	}

	function closeMenu(restoreFocus = false) {
		open = false;
		if (restoreFocus) {
			triggerEl?.focus();
		}
	}

	onMount(() => {
		try {
			const savedMotion = localStorage.getItem('a11y-motion');
			if (savedMotion === 'reduced') {
				prefs.motion = true;
			} else if (savedMotion === null) {
				prefs.motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			} else {
				prefs.motion = false;
			}
			prefs.contrast = localStorage.getItem('a11y-contrast') === 'high';
			prefs.reel = localStorage.getItem('a11y-reel') === 'paused';
		} catch {
			prefs.motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && open) {
				event.preventDefault();
				closeMenu(true);
			}
		};

		const handlePointerDown = (event: PointerEvent) => {
			if (!open || !containerEl) return;
			const target = event.target;
			if (target instanceof Node && !containerEl.contains(target)) {
				closeMenu(false);
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		document.addEventListener('pointerdown', handlePointerDown);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
			document.removeEventListener('pointerdown', handlePointerDown);
		};
	});
</script>

<div
	bind:this={containerEl}
	class="fixed right-5 bottom-5 z-40 sm:right-7 sm:bottom-7"
>
	{#if open}
		<div
			id="accessibility-popover"
			role="dialog"
			aria-label="Accessibility options"
			class="mb-3 w-[min(calc(100vw-2.5rem),18rem)] rounded-2xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)] p-4 text-[var(--color-ink)] shadow-xl"
		>
			<p
				class="mb-3 text-xs font-semibold tracking-[0.12em] text-[var(--color-ink-subtle)] uppercase"
			>
				Accessibility
			</p>

			<div class="space-y-3">
				{#each toggles as item (item.key)}
					{@const disabled = item.parentKey ? prefs[item.parentKey] : false}
					{@const checked = disabled ? true : prefs[item.key]}
					<div
						class={`flex items-start justify-between gap-3 ${
							item.parentKey ? 'border-l border-[var(--color-hairline-light)] pl-3' : ''
						} ${disabled ? 'opacity-50' : ''}`}
					>
						<div class="min-w-0">
							<span class="block text-sm font-semibold text-[var(--color-ink)]">
								{item.label}
							</span>
							<span class="block text-xs leading-snug text-[var(--color-ink-muted)]">
								{disabled ? 'Paused while Reduce motion is on' : item.description}
							</span>
						</div>

						<button
							type="button"
							role="switch"
							aria-checked={checked}
							aria-label={item.label}
							{disabled}
							onclick={() => togglePreference(item)}
							class={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors duration-200 ${
								disabled ? 'cursor-not-allowed' : 'cursor-pointer'
							} ${
								checked
									? 'border-[var(--color-accent-light)] bg-[var(--color-accent-light)]'
									: 'border-[var(--color-hairline-light)] bg-[var(--color-paper-tint)]'
							}`}
						>
							<span
								aria-hidden="true"
								class={`inline-block h-5 w-5 rounded-full transition-transform duration-200 ${
									checked
										? 'translate-x-6 bg-[var(--color-paper)]'
										: 'translate-x-1 bg-[var(--color-ink)]'
								}`}
							></span>
						</button>
					</div>
				{/each}
			</div>
		</div>
	{/if}

	<div class="flex justify-end">
		<button
			bind:this={triggerEl}
			type="button"
			onclick={() => (open = !open)}
			aria-expanded={open}
			aria-controls="accessibility-popover"
			aria-label="Accessibility options"
			title="Accessibility options"
			class="inline-flex h-12 min-h-[44px] w-12 min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[var(--color-hairline-light)]/30 bg-[var(--color-ink)] text-[var(--color-paper)] shadow-lg transition-colors duration-200 hover:bg-[var(--color-accent-light)]"
		>
			<Icon icon="lucide:accessibility" width="20" aria-hidden="true" />
		</button>
	</div>
</div>
