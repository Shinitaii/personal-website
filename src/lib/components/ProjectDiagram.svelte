<script lang="ts">
	import type { ProjectDiagramType } from '$lib/data/projects';

	let {
		type,
		title,
		theme = 'dark'
	}: {
		type: ProjectDiagramType;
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
			case 'utilitool':
				return `${title} architecture flow: Field reading or vision OCR passes EXIF stripping, enters 5x anomaly and 3% cycle validation, updates per-property billing and rate-EMA estimates across Web and Android clients.`;
			case 'farmrpg':
				return `${title} simulator flow: Pasted inventory and stats enter sequential queue threading to locate wall points, compute recursive craft trees, and export 250-character trade lists.`;
			case 'daymark':
				return `${title} desktop architecture: Svelte 5 and TypeScript workspace connects to domain rules for projects, tasks, notes, and recurring schedules, backed by a Rust and Tauri core with local SQLite storage.`;
			case 'moldify':
				return `${title} architecture diagram: Web and Flutter clients communicate through serverless REST APIs with Redis caching to a PyTorch CNN-ANN inference service.`;
			case 'deck':
				return `${title} ecosystem diagram: CodeIgniter web portal and Flutter mobile client connect via JWT authentication to an Express REST API.`;
			case 'woods':
				return `${title} game architecture diagram: Level inputs and puzzle events pass through centralized C# state managers for audio, save/load, and dialogue sequencing.`;
			default:
				return `${title} workflow schematic`;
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
		{#if type === 'utilitool'}
			<!-- Subtle architectural grid -->
			<line
				x1="24"
				y1="100"
				x2="616"
				y2="100"
				{stroke}
				stroke-width="1"
				stroke-dasharray="3 4"
				opacity="0.45"
			/>

			<!-- Node 1: Capture + OCR -->
			<rect
				x="24"
				y="54"
				width="132"
				height="92"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="38"
				y="80"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">01 CAPTURE</text
			>
			<text
				x="38"
				y="102"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Meter + OCR</text
			>
			<text x="38" y="122" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>EXIF stripped · Draft</text
			>

			<!-- Arrow 1 -->
			<path d="M158 100 L188 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M183 95 L190 100 L183 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Node 2: Validation Gate -->
			<rect
				x="192"
				y="44"
				width="150"
				height="112"
				rx="8"
				fill={accentFill}
				stroke={accentStroke}
				stroke-width="1.5"
			/>
			<text
				x="206"
				y="72"
				fill={accentStroke}
				font-size="10"
				font-weight="600"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">02 VALIDATION</text
			>
			<text
				x="206"
				y="96"
				fill={textPrimary}
				font-size="13.5"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">3% Cycle Gate</text
			>
			<text x="206" y="116" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>5x anomaly · Rollback</text
			>
			<text x="206" y="133" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Per-property versions</text
			>

			<!-- Arrow 2 -->
			<path d="M344 100 L374 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M369 95 L376 100 L369 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Node 3: Billing & Rate-EMA -->
			<rect
				x="378"
				y="54"
				width="124"
				height="92"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="392"
				y="80"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">03 BILLING</text
			>
			<text
				x="392"
				y="102"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Ledger &amp; EMA</text
			>
			<text x="392" y="122" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Bounded rate history</text
			>

			<!-- Arrow 3 -->
			<path d="M504 100 L530 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M525 95 L532 100 L525 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Node 4: Clients & Stack -->
			<rect
				x="524"
				y="36"
				width="96"
				height="54"
				rx="7"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="536"
				y="59"
				fill={textPrimary}
				font-size="11.5"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Web UI</text
			>
			<text x="536" y="76" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>SvelteKit 5</text
			>

			<rect
				x="524"
				y="110"
				width="96"
				height="54"
				rx="7"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="536"
				y="133"
				fill={textPrimary}
				font-size="11.5"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Android</text
			>
			<text x="536" y="150" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Capacitor</text
			>
		{:else if type === 'farmrpg'}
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

			<!-- Node 1: Smart Importer -->
			<rect
				x="20"
				y="54"
				width="126"
				height="92"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="34"
				y="80"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">01 IMPORT</text
			>
			<text
				x="34"
				y="102"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Smart Paste</text
			>
			<text x="34" y="122" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Text or .txt · Local</text
			>

			<path d="M148 100 L174 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M169 95 L176 100 L169 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Node 2: Queue Threading -->
			<rect
				x="178"
				y="44"
				width="150"
				height="112"
				rx="8"
				fill={accentFill}
				stroke={accentStroke}
				stroke-width="1.5"
			/>
			<text
				x="192"
				y="72"
				fill={accentStroke}
				font-size="10"
				font-weight="600"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">02 SIMULATOR</text
			>
			<text
				x="192"
				y="96"
				fill={textPrimary}
				font-size="13.5"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Queue Thread</text
			>
			<text x="192" y="116" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Shared stock + crafts</text
			>
			<text x="192" y="133" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Skill &amp; event gates</text
			>

			<path d="M330 100 L356 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M351 95 L358 100 L351 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Node 3: Wall & Caps -->
			<rect
				x="360"
				y="54"
				width="120"
				height="92"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="374"
				y="80"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">03 DIAGNOSIS</text
			>
			<text
				x="374"
				y="102"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Wall Points</text
			>
			<text x="374" y="122" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Hard vs Soft Caps</text
			>

			<path d="M482 100 L508 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M503 95 L510 100 L503 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Node 4: Export -->
			<rect
				x="512"
				y="54"
				width="108"
				height="92"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="524"
				y="80"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">04 OUTPUT</text
			>
			<text
				x="524"
				y="102"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Chat List</text
			>
			<text x="524" y="122" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>250-ch chunks</text
			>
		{:else if type === 'daymark'}
			<!-- Layered desktop architecture (distinct from linear pipelines) -->
			<rect
				x="24"
				y="24"
				width="172"
				height="152"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="40"
				y="52"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">WORKSPACE UI</text
			>
			<text
				x="40"
				y="76"
				fill={textPrimary}
				font-size="13.5"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Svelte 5 + TS</text
			>
			<text x="40" y="102" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Persistent selection</text
			>
			<text x="40" y="120" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Filters &amp; context nav</text
			>
			<text x="40" y="148" fill={accentStroke} font-size="10" font-family="Inter, sans-serif"
				>Desktop · Tauri</text
			>

			<path d="M198 100 L226 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M221 95 L228 100 L221 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Domain Model & Scheduling Semantics -->
			<rect
				x="230"
				y="24"
				width="184"
				height="152"
				rx="8"
				fill={accentFill}
				stroke={accentStroke}
				stroke-width="1.5"
			/>
			<text
				x="246"
				y="52"
				fill={accentStroke}
				font-size="10"
				font-weight="600"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">DOMAIN RULES</text
			>
			<text
				x="246"
				y="76"
				fill={textPrimary}
				font-size="13.5"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Explicit Semantics</text
			>
			<text x="246" y="102" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Projects · Tasks · Notes</text
			>
			<text x="246" y="120" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Date occurrences</text
			>
			<text x="246" y="138" fill={textMuted} font-size="10.5" font-family="Inter, sans-serif"
				>Recurring completion</text
			>

			<path d="M416 100 L444 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M439 95 L446 100 L439 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<!-- Rust Core + SQLite -->
			<rect
				x="448"
				y="24"
				width="168"
				height="68"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="464"
				y="48"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">BACKEND CORE</text
			>
			<text
				x="464"
				y="70"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Rust · Tauri</text
			>

			<rect
				x="448"
				y="108"
				width="168"
				height="68"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="464"
				y="132"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">LOCAL STORAGE</text
			>
			<text
				x="464"
				y="154"
				fill={textPrimary}
				font-size="13"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">SQLite</text
			>
		{:else}
			<rect
				x="36"
				y="48"
				width="160"
				height="104"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="54"
				y="86"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">CLIENT LAYER</text
			>
			<text
				x="54"
				y="110"
				fill={textPrimary}
				font-size="14"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Web &amp; Mobile</text
			>
			<text x="54" y="130" fill={textMuted} font-size="11" font-family="Inter, sans-serif"
				>User Workflows</text
			>

			<path d="M200 100 L236 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M231 95 L238 100 L231 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<rect
				x="240"
				y="48"
				width="160"
				height="104"
				rx="8"
				fill={accentFill}
				stroke={accentStroke}
				stroke-width="1.5"
			/>
			<text
				x="258"
				y="86"
				fill={accentStroke}
				font-size="10"
				font-weight="600"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">CORE SYSTEM</text
			>
			<text
				x="258"
				y="110"
				fill={textPrimary}
				font-size="14"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">API &amp; Logic</text
			>
			<text x="258" y="130" fill={textMuted} font-size="11" font-family="Inter, sans-serif"
				>Auth · State · Cache</text
			>

			<path d="M404 100 L440 100" stroke={accentStroke} stroke-width="1.5" />
			<path d="M435 95 L442 100 L435 105" fill="none" stroke={accentStroke} stroke-width="1.5" />

			<rect
				x="444"
				y="48"
				width="160"
				height="104"
				rx="8"
				fill={boxFill}
				{stroke}
				stroke-width="1.25"
			/>
			<text
				x="462"
				y="86"
				fill={textMuted}
				font-size="10"
				font-family="Inter, sans-serif"
				letter-spacing="0.08em">ENGINE / DATA</text
			>
			<text
				x="462"
				y="110"
				fill={textPrimary}
				font-size="14"
				font-weight="600"
				font-family="Space Grotesk, sans-serif">Domain Store</text
			>
			<text x="462" y="130" fill={textMuted} font-size="11" font-family="Inter, sans-serif"
				>Verified Output</text
			>
		{/if}
	</svg>
</div>
