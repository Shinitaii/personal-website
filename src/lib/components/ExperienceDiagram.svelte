<script lang="ts">
	import type { ExperienceDiagramType } from '$lib/data/experience';

	let {
		type,
		title,
		theme = 'light'
	}: {
		type: ExperienceDiagramType;
		title: string;
		theme?: 'dark' | 'light';
	} = $props();

	const stroke = $derived(theme === 'dark' ? '#64799B' : '#94A3B8');
	const accentStroke = $derived(theme === 'dark' ? '#93C5FD' : '#1E3A5F');
	const boxFill = $derived(theme === 'dark' ? '#141B27' : '#FFFFFF');
	const accentFill = $derived(theme === 'dark' ? '#1E2A3D' : '#EFF4FA');
	const textPrimary = $derived(theme === 'dark' ? '#F4F6FA' : '#111318');
	const textMuted = $derived(theme === 'dark' ? '#A6B5CC' : '#4A5568');

	const diagramLabel = $derived.by(() => {
		switch (type) {
			case 'ortadel-multitenant':
				return `${title} sanitized request lifecycle: React client with AuthContext sends JWT claims to Express middleware, which binds active tenant identity into AsyncLocalStorage so the Base Repository automatically enforces tenant-scoped queries against the document-oriented NoSQL store.`;
			default:
				return `${title} architecture schematic`;
		}
	});
</script>

<div
	class={`group overflow-hidden rounded-xl border transition-colors duration-300 ${
		theme === 'dark'
			? 'border-[var(--color-hairline-dark)] bg-[#141b27] group-hover:border-[#4b6084]'
			: 'border-[var(--color-hairline-light)] bg-[#f4f6f9]'
	}`}
>
	<svg viewBox="0 0 640 200" class="block h-auto w-full" role="img" aria-label={diagramLabel}>
		{#if type === 'ortadel-multitenant'}
			<!-- Subtle architectural axis -->
			<line
				x1="20"
				y1="100"
				x2="620"
				y2="100"
				{stroke}
				stroke-width="1"
				stroke-dasharray="3 4"
				opacity="0.45"
			/>

			<!-- Node 1: React Client & AuthContext -->
			<rect
				x="20"
				y="54"
				width="124"
				height="92"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="32"
				y="80"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">01 CLIENT</text
			>
			<text
				x="32"
				y="102"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">React UI</text
			>
			<text x="32" y="122" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>AuthContext · JWT</text
			>

			<!-- Arrow 1 -->
			<path d="M146 100 L170 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M165 95 L172 100 L165 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Node 2: Tenant Context Middleware -->
			<rect
				x="174"
				y="44"
				width="154"
				height="112"
				rx="8"
				fill={accentFill}
				stroke={accentStroke}
				stroke-width="1.5"
			/>
			<text
				x="188"
				y="72"
				fill={accentStroke}
				font-size="10"
				font-weight="600"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">02 CONTEXT</text
			>
			<text
				x="188"
				y="96"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Tenant Middleware</text
			>
			<text x="188" y="116" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>JWT tenant identity</text
			>
			<text x="188" y="133" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>AsyncLocalStorage</text
			>

			<!-- Arrow 2 -->
			<path d="M330 100 L354 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M349 95 L356 100 L349 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Node 3: Base Repository -->
			<rect
				x="358"
				y="44"
				width="132"
				height="112"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="370"
				y="72"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">03 REPOSITORY</text
			>
			<text
				x="370"
				y="96"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Base Repo</text
			>
			<text x="370" y="116" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Auto tenant filter</text
			>
			<text x="370" y="133" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Dynamic RBAC</text
			>

			<!-- Arrow 3 -->
			<path d="M492 100 L516 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M511 95 L518 100 L511 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Node 4: Document Store -->
			<rect
				x="520"
				y="54"
				width="100"
				height="92"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="532"
				y="80"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">04 DATA</text
			>
			<text
				x="532"
				y="102"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">NoSQL DB</text
			>
			<text x="532" y="122" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Document store</text
			>
		{/if}
	</svg>
</div>
