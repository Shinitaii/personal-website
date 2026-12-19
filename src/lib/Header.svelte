<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import Icon from '@iconify/svelte';

	const navLinks = [
		{ id: 'projects', label: 'Projects', href: '/#projects' },
		{ id: 'approach', label: 'Approach', href: '/#approach' },
		{ id: 'capabilities', label: 'Capabilities', href: '/#capabilities' },
		{ id: 'about', label: 'About', href: '/#about' },
		{ id: 'contact', label: 'Contact', href: '/#contact' }
	];

	let activeSection = $state<string>('');
	let mobileOpen = $state(false);
	let menuToggleEl = $state<HTMLButtonElement | null>(null);

	const isHome = $derived(page.url.pathname === '/');
	const isProjectRoute = $derived(page.url.pathname.startsWith('/projects'));
	const isExperienceRoute = $derived(page.url.pathname.startsWith('/experience'));

	onMount(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && mobileOpen) {
				mobileOpen = false;
				menuToggleEl?.focus();
			}
		};
		window.addEventListener('keydown', handleKeyDown);

		const sections = navLinks
			.map((item) => document.getElementById(item.id))
			.filter((el): el is HTMLElement => el !== null);

		if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
			return () => window.removeEventListener('keydown', handleKeyDown);
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeSection = entry.target.id;
					}
				}
			},
			{
				rootMargin: '-35% 0px -55% 0px',
				threshold: 0
			}
		);

		for (const section of sections) {
			observer.observe(section);
		}

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
			observer.disconnect();
		};
	});

	function closeMenu() {
		mobileOpen = false;
	}

	function isLinkActive(id: string): boolean {
		if (isProjectRoute && id === 'projects') return true;
		if (isExperienceRoute && id === 'about') return true;
		if (isHome && activeSection === id) return true;
		return false;
	}
</script>

<header class="pointer-events-none sticky top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
	<div
		class="pointer-events-auto mx-auto flex max-w-fit items-center justify-between gap-2 rounded-full border border-[var(--color-hairline-light)] bg-[var(--color-paper)]/92 px-3 py-1.5 text-[var(--color-ink)] shadow-sm backdrop-blur-sm sm:gap-4 sm:px-4 md:gap-6"
	>
		<a
			href="/"
			onclick={closeMenu}
			class="font-display inline-flex min-h-[44px] items-center rounded-full px-2 text-sm font-semibold tracking-tight whitespace-nowrap text-[var(--color-ink)] transition-opacity hover:opacity-75 sm:text-base"
		>
			R. G. Viloria
		</a>

		<nav aria-label="Primary" class="hidden items-center gap-0.5 md:flex">
			{#each navLinks as link (link.id)}
				{@const active = isLinkActive(link.id)}
				<a
					href={link.href}
					aria-current={active ? 'location' : undefined}
					class={`inline-flex min-h-[44px] items-center rounded-full px-3 text-sm font-medium whitespace-nowrap transition-colors ${
						active
							? 'bg-[var(--color-paper-tint)] text-[var(--color-ink)]'
							: 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
					}`}
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<button
			bind:this={menuToggleEl}
			type="button"
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-expanded={mobileOpen}
			aria-controls="mobile-nav"
			aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
			class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--color-hairline-light)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-paper-tint)] md:hidden"
		>
			<Icon icon={mobileOpen ? 'lucide:x' : 'lucide:menu'} width="20" aria-hidden="true" />
		</button>
	</div>

	{#if mobileOpen}
		<nav
			id="mobile-nav"
			aria-label="Mobile primary"
			class="pointer-events-auto mx-auto mt-2 max-w-sm rounded-2xl border border-[var(--color-hairline-light)] bg-[var(--color-paper)] px-4 py-3 shadow-md md:hidden"
		>
			<ul class="flex flex-col gap-1">
				{#each navLinks as link (link.id)}
					{@const active = isLinkActive(link.id)}
					<li>
						<a
							href={link.href}
							onclick={closeMenu}
							aria-current={active ? 'location' : undefined}
							class={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-base font-medium transition-colors ${
								active
									? 'bg-[var(--color-paper-tint)] font-semibold text-[var(--color-ink)]'
									: 'text-[var(--color-ink-muted)] hover:bg-[var(--color-paper-tint)] hover:text-[var(--color-ink)]'
							}`}
						>
							<span>{link.label}</span>
							{#if active}
								<span class="text-xs tracking-wider uppercase">Current</span>
							{/if}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}
</header>
