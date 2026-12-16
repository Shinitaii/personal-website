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

	const isHome = $derived(page.url.pathname === '/');
	const isProjectRoute = $derived(page.url.pathname.startsWith('/projects'));
	const isExperienceRoute = $derived(page.url.pathname.startsWith('/experience'));

	onMount(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && mobileOpen) {
				mobileOpen = false;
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

<header
	class="sticky top-0 z-40 border-b border-[var(--color-hairline-light)] bg-[#faf9f6]/92 text-[var(--color-ink)] backdrop-blur-sm"
>
	<div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
		<a
			href="/"
			onclick={closeMenu}
			class="font-display inline-flex min-h-[44px] items-center text-sm font-semibold tracking-tight text-[var(--color-ink)] transition-opacity hover:opacity-75 sm:text-base"
		>
			R. G. Viloria
		</a>

		<nav aria-label="Primary" class="hidden items-center gap-1 md:flex">
			{#each navLinks as link (link.id)}
				{@const active = isLinkActive(link.id)}
				<a
					href={link.href}
					aria-current={active ? 'location' : undefined}
					class={`inline-flex min-h-[44px] items-center rounded-md px-3.5 text-sm font-medium transition-colors ${
						active
							? 'text-[var(--color-ink)] underline decoration-2 underline-offset-8'
							: 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
					}`}
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<button
			type="button"
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-expanded={mobileOpen}
			aria-controls="mobile-nav"
			aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
			class="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--color-hairline-light)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-paper-tint)] md:hidden"
		>
			<Icon icon={mobileOpen ? 'lucide:x' : 'lucide:menu'} width="20" aria-hidden="true" />
		</button>
	</div>

	{#if mobileOpen}
		<nav
			id="mobile-nav"
			aria-label="Mobile primary"
			class="border-t border-[var(--color-hairline-light)] bg-[var(--color-paper)] px-5 py-4 md:hidden"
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
