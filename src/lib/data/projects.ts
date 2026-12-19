export type DecisionRecord = {
	title: string;
	context: string;
	decision: string;
	tradeoff: string;
};

export type StatusBreakdown = {
	implemented: string[];
	historical?: string[];
	planned?: string[];
};

export type ContributionScope = {
	independent: string[];
	collaborative?: string[];
	teamHandled?: string[];
};

export type ProjectVisual = {
	src: string;
	alt: string;
	caption: string;
	layout?: 'wide' | 'portrait';
};

export type ProjectDiagramType =
	| 'utilitool'
	| 'farmrpg'
	| 'daymark'
	| 'moldify'
	| 'deck'
	| 'woods'
	| 'listajuan';

export type ProblemSubsection = {
	heading: string;
	body: string;
};

export type Project = {
	slug: string;
	title: string;
	tagline: string;
	startPeriod: string;
	endPeriod?: string;
	statusLabel: string;
	role: string;
	platform: string;
	featured: boolean;
	visible?: boolean;
	hasCaseStudy?: boolean;
	noindex?: boolean;
	diagramType: ProjectDiagramType;
	tags: string[];
	liveUrl?: string;
	githubUrl?: string;
	sortYear: number;
	sortRank: number;
	summary: string;
	whyBuilt: string;
	definingFeatures: string[];
	overview: string;
	originStory: string;
	problemIdentification: string;
	problemSubsections?: ProblemSubsection[];
	contributions?: ContributionScope;
	productEvolution: string;
	decisionsAndTradeoffs: DecisionRecord[];
	architectureHighlights: string[];
	developmentProcess: string;
	aiWorkflow?: string;
	challengesAndLessons: string[];
	resultsAndLimitations?: string[];
	visuals?: ProjectVisual[];
	statusBreakdown: StatusBreakdown;
};

const rawProjects: Project[] = [
	{
		slug: 'utilitool',
		title: 'Utilitool',
		tagline:
			'Utility meter-to-bill workflow engine built for financial reliability and data integrity',
		startPeriod: '2026-05-01',
		statusLabel: 'Live · Private Production',
		role: 'Solo Product & Systems Engineer',
		platform: 'Web · Android · API',
		featured: true,
		hasCaseStudy: true,
		diagramType: 'utilitool',
		tags: ['SvelteKit 5', 'TypeScript', 'Capacitor 8', 'Express', 'Go', 'PostgreSQL', 'Firestore'],
		sortYear: 2026,
		sortRank: 6,
		summary:
			'Replaces manual utility meter calculations for Meralco electricity and Manila Water submeters with validated billing cycles, web and Android capture, human-reviewed OCR suggestions, and payment tracking. Privately deployed and actively maintained for personal use.',
		whyBuilt:
			'Built for my father’s rental operations—with historical billing records dating back to 2023—to improve calculation consistency and eliminate manual arithmetic errors across monthly meter checks.',
		definingFeatures: [
			'Financial validation enforcing a 3% cycle consumption tolerance, 5x anomaly detection, meter rollback protection, and per-property meter version isolation.',
			'Privately deployed SvelteKit 5 web dashboard and Capacitor 8 Android app (with camera and ML Kit text recognition) backed by a Go API on Cloud Run and Neon PostgreSQL with transaction-scoped Row Level Security.',
			'Server-side Sharp EXIF stripping for Groq / Ollama Cloud vision OCR suggestions, AES-256-GCM encrypted provider keys, and bounded rate-EMA cost estimation.'
		],
		overview:
			'Utilitool is an independent meter-to-bill workflow system for Meralco electricity and Manila Water submeters, privately deployed and actively maintained for personal use. It handles the full monthly billing loop—capturing readings on desktop or Android, validating consumption against official utility statements, generating per-property bills, and tracking collections—operating as a live private production system on Go and PostgreSQL following its migration from Express and Firestore.',
		originStory:
			'My father previously calculated Meralco and Manila Water charges by hand every month, cross-checking current readings against prior sheets where a single transposed digit caused an inaccurate tenant bill. Utilitool replaced that manual ledger with structured validation and traceable billing records.',
		problemIdentification:
			'Submeter billing breaks down on real operational edge cases: meter replacements invalidate naive delta math, utility rates vary by meter group and billing period, OCR output cannot be written straight to financial records without human review, and evolving a live billing database requires strict data reconciliation.',
		contributions: {
			independent: [
				'Designed and implemented the full-stack system—originally built with an Express REST API on Firebase Functions, Firestore, and Redis—alongside the SvelteKit 5 web dashboard and Svelte 5 + Capacitor 8 Android companion app.',
				'Built the billing validation engine (3% cycle tolerance, 5x anomaly detection, rollback protection), per-property meter version tracking, Sharp EXIF-stripping OCR endpoints, AES-256-GCM key encryption, rate-EMA estimation, and admin-only function-calling chatbot.',
				'Architected and implemented the Go backend (Chi, pgx, sqlc, Goose migrations, shopspring/decimal) on Cloud Run and Neon PostgreSQL with transaction-scoped Row Level Security and ETL reconciliation, now operating as the application’s private production environment.'
			]
		},
		productEvolution:
			'Originally built on Express, Firebase Functions, Firestore, and Redis to serve a SvelteKit 5 web client and Capacitor 8 Android app, the system evolved as real billing history grew. Tracing a 9.1-second create bottleneck exposed full-history Firestore scans and sequential Redis cache writes, leading to bounded queries and parallel cache updates. To gain stronger relational guarantees and transactional billing integrity, I migrated the backend to Go and Neon PostgreSQL—dropping Redis—and designated that deployment as the live private production environment without maintaining a separate staging tier.',
		decisionsAndTradeoffs: [
			{
				title: 'Per-property meter version tracking instead of group-wide resets',
				context:
					'Early versions stored meter versions on the shared MeterGroup record, so replacing one damaged submeter disrupted unrelated properties on the same utility group.',
				decision:
					'Moved meter version tracking onto individual property-meter-group links and deprecated the shared group-level reset endpoints.',
				tradeoff:
					'Required compatibility mapping for existing clients during transition, but isolates submeter replacements cleanly per property.'
			},
			{
				title: 'Human-reviewed OCR suggestions with server-side EXIF stripping',
				context:
					'Smartphone photos of meters and utility bills can embed GPS EXIF metadata, and vision models can misread digits.',
				decision:
					'Re-encode uploaded images on the server with Sharp to strip EXIF metadata while preserving orientation, encrypt user-supplied provider API keys with AES-256-GCM, and return OCR output only as editable form suggestions.',
				tradeoff:
					'Adds a manual confirmation step, ensuring every submitted value still passes the 5x anomaly and 3% cycle tolerance guards.'
			},
			{
				title: 'Causal bounded-range rate-EMA estimation and parallel cache writes',
				context:
					'Tenants benefit from an early cost estimate once consumption is recorded, before the official utility rate arrives. Full-history EMA recalculation caused an approximately 9.1-second O(n) latency spike on billing cycle creation.',
				decision:
					'Compute per-meter-group exponential moving averages using a bounded seed-and-affected-suffix query paired with parallelized batch cache writes.',
				tradeoff:
					'Eliminated full-history scans without introducing separate ML infrastructure, while keeping pending estimates clearly separated from finalized bills.'
			},
			{
				title: 'Go and PostgreSQL backend migration without Redis',
				context:
					'Firestore lacked native relational constraints and transactional locking across readings, billings, and cycles.',
				decision:
					'Built a contract-verified Go API (Chi, pgx, sqlc, Goose) backed by Neon PostgreSQL with transaction-scoped Row Level Security on Cloud Run, dropping Redis and promoting the deployment directly to private production without maintaining a separate staging environment.',
				tradeoff:
					'Temporarily required maintaining two backend implementations during migration and reconciliation, reducing transition risk to live billing data while simplifying ongoing private operation to a single production environment.'
			}
		],
		architectureHighlights: [
			'Private production backend: Go API (Chi, pgx, sqlc, Goose, shopspring/decimal) on Cloud Run + Neon PostgreSQL with transaction-scoped Row Level Security, soft-delete/restore/purge cascades, keyset pagination, and no Redis dependency.',
			'Clients and prior stack: SvelteKit 5 web client on Vercel and Svelte 5 + Capacitor 8 Android app, migrated from an earlier Express REST API on Firebase Functions with Firestore, Redis caching, decimal.js, Zod validation, Sharp image processing, and Swagger docs.',
			'Role-scoped single-tenant staff model with an admin-only function-calling insight chatbot and AES-256-GCM encrypted third-party LLM/vision keys.'
		],
		developmentProcess:
			'Guided by written architecture decision records, explicit API behavioral contracts for the Go migration, Jest + Supertest suites for the Express API, 33 Go test files covering domain logic and RLS/ETL behavior, and Playwright E2E checks on the web client.',
		aiWorkflow:
			'AI coding agents assist with scoped feature and migration slices, contract checks, and UI refactoring under explicit module guides and written decision records. Schema constraints, privacy boundaries, ETL reconciliation checks, and production operational decisions remain strictly human-directed.',
		challengesAndLessons: [
			'Tracing the 9.1-second billing-cycle creation delay revealed two compounding bottlenecks: an O(n) full-history Firestore scan and sequential per-item Redis round-trips.',
			'Backtesting historical staging exports uncovered two orphaned seed-duplicate billings, demonstrating why automated reconciliation checks are essential before migrating financial records.'
		],
		resultsAndLimitations: [
			'Privately deployed and actively maintained for personal use in real monthly billing operations for my father’s rental properties (historical records dating back to 2023).',
			'Automated verification spans Jest/Supertest (legacy Express API), 33 Go test files (Go API and ETL), and Playwright E2E web suites.',
			'Scope & availability: Operated exclusively as a private single-tenant production system for personal use with no separate staging environment and no plans for public launch or external distribution.'
		],
		visuals: [
			{
				src: '/images/projects/utilitool/dashboard-overview.webp',
				alt: 'Utilitool web dashboard displaying overdue billing attention cards, remaining monthly readings, financial summary, and recent billing cycles with property names redacted',
				caption:
					'Web dashboard (Go/PostgreSQL production build) summarizing overdue balances, reading readiness, occupancy, and recent billing cycles.',
				layout: 'wide'
			},
			{
				src: '/images/projects/utilitool/billings-collections.webp',
				alt: 'Utilitool Billings and Collections screen showing billed, collected, and outstanding totals alongside cycle cards with print slips, collections, edit, and reopen actions',
				caption:
					'Billings and Collections workspace supporting cycle-level tracking, slip printing, edits, and reopen-and-correct workflows.',
				layout: 'wide'
			},
			{
				src: '/images/projects/utilitool/meter-readings.webp',
				alt: 'Utilitool Meter Readings interface showing monthly submeter readiness, batch and single recording tabs, and versioned reading history rows with unit names redacted',
				caption:
					'Meter Readings workflow pairing batch submeter entry with per-property versioned reading history.',
				layout: 'wide'
			}
		],
		statusBreakdown: {
			implemented: [
				'Privately deployed production Go + Neon PostgreSQL API on Cloud Run, SvelteKit 5 web dashboard, and Capacitor 8 Android app (operated for personal use with no separate staging environment).',
				'3% cycle tolerance validation, 5x anomaly detection, rollback protection, per-property meter version tracking, Sharp EXIF stripping, AES-256-GCM key encryption, rate-EMA pending estimates, and admin-only function-calling chatbot.'
			],
			historical: [
				'Initial Express + Firebase Functions + Firestore + Redis backend (superseded by the Go and Neon PostgreSQL production deployment).',
				'Shared MeterGroup version tracking and group-wide reset endpoints (deprecated and replaced by per-property version tracking).',
				'Separate staging environment and Redis caching layer (no longer maintained in the Go/PostgreSQL production setup).'
			]
		}
	},
	{
		slug: 'farmrpg-quest-tracker',
		title: 'FarmRPG Quest Tracker',
		tagline:
			'Community questline planner and resource simulator modeling 600+ questlines and crafting dependencies',
		startPeriod: '2026-07-01',
		statusLabel: 'Live · Active Development',
		role: 'Solo Developer & Maintainer',
		platform: 'Web · Cloudflare Pages',
		featured: true,
		hasCaseStudy: true,
		noindex: true,
		diagramType: 'farmrpg',
		tags: ['SvelteKit 5', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages', 'Vitest', 'Playwright'],
		liveUrl: 'https://farm-rpg-quest-tracker.pages.dev',
		sortYear: 2026,
		sortRank: 5,
		summary:
			'An independent FarmRPG quest tracker that connects quest progression, shared inventory simulation, recursive crafting dependencies, and Craftworks optimization into a unified browser workspace.',
		whyBuilt:
			'Built from my own experience managing long questlines, where community spreadsheets required manual synchronization and could not account for shared inventory, recursive crafting requirements, and competing resource demands.',
		definingFeatures: [
			'Sequential multi-chain inventory simulation across 603 questlines and 2,610 quests with transitive upstream prerequisite tracking and shared stock deduction.',
			'Unified Resource Viewer (Results List, Shortfall Summary, Live Acquisition Summary), recursive craft planning, Resource Saver perk support, and branch-and-bound Craftworks optimization.',
			'Edge-cached static JSON catalogs on Cloudflare Pages, offline-first localStorage persistence with JSON backups, unmatched-quest import diagnostics, and 250-char trade list export.'
		],
		overview:
			'FarmRPG Quest Tracker is an independently developed, unofficial, free, non-commercial web application built for the FarmRPG player community. The project is independently maintained and listed on the game’s Community Guides wiki. It is not affiliated with, endorsed by, or maintained by the FarmRPG development team. Across 603 questlines, 2,610 quests, 1,589 items, and 328 crafting recipes, players import their in-game data once, queue questlines in priority order, and inspect exact resource wall points, recursive crafting chains, drop sources, and optimization suggestions.',
		originStory:
			'While progressing through long multi-stage questlines alongside competing requests, single-chain spreadsheets kept breaking down: materials consumed by an earlier quest quietly starved later ones, and nested crafting chains had to be reconciled by hand. I built the tracker I wanted to use and released it openly for the player community.',
		problemIdentification:
			'Accurate FarmRPG planning is a stateful dependency problem: queued questlines compete for the same inventory, intermediate crafts consume raw ingredients needed downstream, bag capacity creates hard blockers on unmailable items, and live game updates cause catalog drift when new quests release before static data is updated.',
		contributions: {
			independent: [
				'Designed, implemented, deployed, and maintain the entire SvelteKit 5 + TypeScript application on Cloudflare Pages across 31 versioned releases.',
				'Built the pure TypeScript simulation engines: sequential queue diffing, transitive prerequisite expansion, real-time eligibility gating, recursive craft dependency solver, Resource Saver calculations, and branch-and-bound Craftworks recommendation algorithm.',
				'Built the static JSON catalog workflow, incremental maintainer paste-parser CLI tools, universal paste/file importer with unmatched-quest diagnostics, and 145 automated Vitest and Playwright test files.'
			]
		},
		productEvolution:
			'Launched as a paste parser and sequential wall-point detector, the tracker expanded across 31 releases into a unified planning workspace. Major milestones included adopting edge-cached static JSON catalogs, adding transitive upstream prerequisite tracking, Resource Saver perk calculations, a branch-and-bound Craftworks optimizer, Mining Floors tracking, acronym-ranked search, .txt/.log file imports for mobile clipboard limits, and an in-app changelog and development blog.',
		decisionsAndTradeoffs: [
			{
				title: 'Static edge-cached JSON catalogs as the runtime data source',
				context:
					'Relying on external runtime data fetching adds latency, availability risk, and unnecessary coupling.',
				decision:
					'Maintain locally curated JSON catalogs as the application’s runtime data source (questlines, items, recipes, sources), updated incrementally via paste-parser CLI scripts and served as edge-cached static files on Cloudflare Pages.',
				tradeoff:
					'Keeps initial JS bundles small and eliminates runtime external dependencies, at the cost of manual incremental catalog updates when new in-game quests release.'
			},
			{
				title: 'Client-side localStorage persistence with JSON backups',
				context:
					'A free community utility should not force account signups or store player data on a backend server.',
				decision:
					'Run all parsing, simulation, and persistence locally in browser localStorage with full JSON export/import backups.',
				tradeoff:
					'Provides zero-cost hosting, privacy, and offline usability, trading automatic multi-device sync for manual JSON backups.'
			},
			{
				title: 'Bounded branch-and-bound search for Craftworks optimization',
				context:
					'Evaluating Craftworks slot combinations across large quest queues can expand rapidly and must never freeze the browser tab.',
				decision:
					'Use branch-and-bound search with deadline and node-cap overrides that preserve the best evaluated configuration on interruption, keeping optimization recommendations separate from the live Acquisition view.',
				tradeoff:
					'Maintains predictable browser responsiveness and clear distinction between live shortfalls and automation suggestions, while deferring Web Worker offloading.'
			}
		],
		architectureHighlights: [
			'SvelteKit 5 + TypeScript + Tailwind CSS v4 static web app deployed to Cloudflare Pages with edge caching.',
			'Pure TypeScript domain engines decoupled from UI components: sequential queue diffing, transitive prerequisite tracking, skill/NPC/seasonal eligibility gating, recursive craft trees, Resource Saver perks, and branch-and-bound Craftworks search.',
			'Client-side localStorage persistence, unified smart text and file importer with unmatched-quest diagnostics for catalog drift, Hard Cap vs. Soft Cap shortfall flags, and 250-character chunked in-game trade request export.'
		],
		developmentProcess:
			'Maintained with TDD and written decision records across 145 Vitest unit, browser component, and Playwright E2E test files covering queue diffing, recursive craft trees, Craftworks search bounds, persistence, and import edge cases.',
		aiWorkflow:
			'AI agents assist with scoped feature slices and regression tests under strict repository guides (AGENTS.md) and written decision records. Algorithm contracts, search bounds, catalog updates, and visual acceptance remain human-reviewed.',
		challengesAndLessons: [
			'Early versions counted shared craft ingredients optimistically across multiple quests; fixing sequential ingredient deduction surfaced true downstream shortages.',
			'Real player feedback exposed catalog data drift when new in-game quests launched before catalog updates; completed-quest import diagnostics now surface unmatched quest names clearly instead of silently miscounting progress.',
			'Mobile browsers truncated large clipboard pastes, prompting direct .txt and .log file import support.'
		],
		resultsAndLimitations: [
			'Live on Cloudflare Pages, listed on FarmRPG’s Community Guides wiki, modeling 603 questlines, 2,610 quests, 1,589 items, and 328 recipes across 31 versioned releases.',
			'Verified by 145 automated Vitest and Playwright test files.',
			'Limitations: Catalog updates require manual incremental maintenance after game updates; Web Worker offloading for larger exhaustive Craftworks searches is not yet implemented and remains deferred.'
		],
		visuals: [
			{
				src: '/images/projects/farmrpg-quest-tracker/workspace-wall-points.webp',
				alt: 'Live FarmRPG Quest Tracker workspace showing imported player stats, queued questlines, and an expanded questline wall point with craft tree and unmailable indicators',
				caption:
					'Live workspace showing imported player stats, priority-ordered questline queue, and exact wall-point detection with inline craft tree links.',
				layout: 'wide'
			},
			{
				src: '/images/projects/farmrpg-quest-tracker/shortfall-summary.webp',
				alt: 'FarmRPG Quest Tracker By Item shortfall summary aggregating deficits across queued questlines with Hard Cap indicators',
				caption:
					'Combined Shortfall Summary rolling up missing items across queued questlines and flagging unmailable Hard Cap bottlenecks.',
				layout: 'wide'
			},
			{
				src: '/images/projects/farmrpg-quest-tracker/acquisition-crafting.webp',
				alt: 'FarmRPG Quest Tracker Live Acquisition Summary showing searchable remaining crafting and gathering items with drop locations and Can Not Mail badges',
				caption:
					'Live Acquisition Summary surfacing remaining crafting and gathering requirements alongside inline drop locations.',
				layout: 'wide'
			}
		],
		statusBreakdown: {
			implemented: [
				'Unified Resource Viewer (Results List, Shortfall Summary, Live Acquisition Summary) with sequential queue simulation and transitive upstream prerequisite tracking.',
				'Recursive craft dependency analysis, Resource Saver perk support, and shipped Craftworks branch-and-bound recommendations with deadline/node limits.',
				'Offline-first localStorage persistence, JSON backups, universal paste/file importer with unmatched-quest diagnostics, Hard/Soft Cap flags, Mining Floors, acronym search, 250-char trade export, /blog, and /changelog.'
			],
			planned: [
				'Web Worker offloading for larger exhaustive Craftworks searches (explicitly deferred; not currently implemented).'
			]
		}
	},
	{
		slug: 'daymark',
		title: 'Daymark',
		tagline: 'Local-first desktop workspace for organizing work, tasks, notes, and schedules.',
		startPeriod: '2026-12-01',
		statusLabel: 'Active · In Development',
		role: 'Creator & Systems Engineer',
		platform: 'Desktop',
		featured: true,
		hasCaseStudy: true,
		diagramType: 'daymark',
		tags: ['Rust', 'Tauri 2', 'SQLite', 'Svelte 5', 'TypeScript', 'TipTap 3'],
		sortYear: 2026,
		sortRank: 4,
		summary:
			'A local-first desktop workspace that brings groups, tasks, notes, and schedules into one connected environment—keeping personal information on the device while making daily work easier to navigate.',
		whyBuilt:
			'I wanted a more deliberate workspace where information has a clear place, relationships remain understandable, and the interface helps regain direction rather than demand more organization.',
		definingFeatures: [
			'Distinct roles for groups, tasks, and notes so relationships remain clear and changes to one item do not unexpectedly affect another.',
			'Predictable recurring schedules where overdue work remains visible without preventing new work from appearing, while respecting completed history.',
			'Local-first desktop storage with search, rich-text shared notes, customizable appearance, and manual backup with validated restoration.'
		],
		overview:
			'Daymark is a personal productivity workspace built to make organizing and navigating daily work feel more manageable. Rather than treating everything as a collection of disconnected tasks or flexible content blocks, it brings groups, tasks, notes, and schedules into one connected environment. Designed to work locally, Daymark keeps personal information on the user\'s device while providing a consistent space to plan, organize, and follow through on everyday responsibilities.',
		originStory:
			'I wanted a workspace that made it easier to understand what needed attention without constantly reorganizing information or rebuilding context. Daymark started as an attempt to solve that problem through something I could use every day.',
		problemIdentification:
			'Many productivity tools offer extensive customization, but that flexibility can introduce its own overhead. Others separate tasks, notes, and schedules in ways that make related information harder to navigate. I wanted something more deliberate: a workspace where information has a clear place, relationships remain understandable, and the interface helps me regain direction rather than demand more organization.',
		productEvolution:
			'Daymark evolved through repeated use, experimentation, and reassessment of how its features should work together. What began as a straightforward task and note organizer gradually developed into a more structured workspace. Its interface, information model, and scheduling behavior changed as I encountered situations that the original design did not handle well.',
		decisionsAndTradeoffs: [
			{
				title: 'Clear relationships over unrestricted flexibility',
				context:
					'Treating everything as interchangeable content makes it harder to reason about how items relate to one another.',
				decision:
					'Give groups, tasks, and notes distinct roles rather than treating everything as interchangeable content.',
				tradeoff:
					'Less unrestricted flexibility, but relationships are easier to understand and changes to one item do not unexpectedly affect another.'
			},
			{
				title: 'Planning that respects the passage of time',
				context:
					'Recurring tasks needed to behave predictably even when previous work remained unfinished, and edits to current plans needed to respect completed history.',
				decision:
					'Refine the scheduling model so overdue work remains visible without preventing new work from appearing, while preserving the history of completed work.',
				tradeoff:
					'Requires more deliberate scheduling semantics, but keeps both current execution and past records reliable.'
			},
			{
				title: 'Simplicity over feature accumulation',
				context:
					'Not every useful idea needed to become part of the product immediately.',
				decision:
					'Deliberately postpone features such as subtasks and alternative workspace modes while focusing on making the existing experience more cohesive.',
				tradeoff:
					'Leaves broader capabilities for later in exchange for a more cohesive everyday foundation.'
			},
			{
				title: 'Local ownership over cloud dependency',
				context:
					'Personal productivity data should not require remote accounts or third-party synchronization services to stay usable.',
				decision:
					'Design Daymark around local data storage on the user\'s device.',
				tradeoff:
					'No built-in cloud sync, but keeps the experience independent of remote accounts while giving the application direct control over how personal information is stored and managed.'
			}
		],
		architectureHighlights: [
			'Desktop application combining modern web technologies alongside a native application backend.',
			'Locally stored workspace supporting structured information, recurring schedules, search, filtering, and contextual navigation.',
			'Rich-text note editing with shared notes, manual data backup, and validated restoration.',
			'Compact orientation panel supporting quick capture, daily and upcoming work, pinned items, and recently accessed information alongside focused viewing and editing.'
		],
		developmentProcess:
			'Beyond implementing individual features, much of the work involved making sure the different parts of the application behaved consistently. My development process emphasized understanding the problem before implementation, maintaining clear boundaries across information, application behavior, and interface responsibilities, validating behavior with automated tests and practical scenarios, and iterative refinement when actual usage revealed limitations or inconsistencies.',
		aiWorkflow:
			'I also used AI-assisted development as part of my workflow, particularly for exploring implementation options, reviewing decisions, and accelerating development. Final architectural and product decisions remained grounded in my understanding of the system.',
		challengesAndLessons: [
			'Product behavior matters as much as individual features. A feature can work in isolation but still create problems when combined with other parts of an application, so defining how interactions behave together became central to development.',
			'Good structure reduces future complexity. Clear relationships between information make the application easier to understand, maintain, and extend without sacrificing predictable behavior.',
			'Historical information deserves careful treatment. Scheduling introduced situations where current plans and past activity needed different rules, shaping a more reliable approach to recurring work.',
			'Knowing what not to build is part of product development. Prioritizing a cohesive experience over a growing feature list has been essential to keeping development focused.'
		],
		visuals: [
			{
				src: '/images/projects/daymark/main-workspace.webp',
				alt: 'Daymark main desktop workspace with quick capture, task overview, pinned items, recent activity, and contextual details',
				caption:
					'Main Workspace — The expanded workspace brings together quick capture, task overviews, pinned items, recent activity, and contextual details.',
				layout: 'wide'
			},
			{
				src: '/images/projects/daymark/focus-note.webp',
				alt: 'Daymark focused workspace layout with compact orientation and shared note view',
				caption:
					'Focused Workspace — A more compact layout reduces surrounding interface elements while keeping relevant information accessible.',
				layout: 'wide'
			},
			{
				src: '/images/projects/daymark/recurrence-temporal.webp',
				alt: 'Daymark recurring task detail view separating current schedule from overdue work',
				caption:
					'Recurring Work — Scheduling and overdue items are presented separately so unfinished work does not obscure what comes next.',
				layout: 'wide'
			},
			{
				src: '/images/projects/daymark/dark-appearance.webp',
				alt: 'Daymark dark mode interface with appearance customization drawer open',
				caption:
					'Appearance & Customization — Light, dark, and system themes provide flexibility without changing the underlying workspace structure.',
				layout: 'wide'
			}
		],
		statusBreakdown: {
			implemented: [
				'Local desktop workspace with persistent data storage.',
				'Groups, tasks, notes, and connected information.',
				'Task organization through optional difficulty and priority.',
				'Recurring schedules with independent handling of overdue work.',
				'Search, filtering, and contextual navigation.',
				'Rich-text note editing and shared notes.',
				'Manual data backup and validated restoration.',
				'Customizable appearance and desktop notifications.'
			],
			historical: [
				'The original project-based terminology and early interface layout have been replaced by the current group-based organization and consolidated workspace.'
			],
			planned: [
				'First-class subtasks.',
				'Work and Prepare workspace modes.',
				'Automated scheduled backups.',
				'Further refinement of notification behavior.'
			]
		}
	},
	{
		slug: 'moldify',
		title: 'Moldify',
		tagline: 'AI-assisted mold investigation system for the Bureau of Plant Industry',
		startPeriod: '2025-08-01',
		endPeriod: '2026-04-01',
		statusLabel: 'Completed & Deployed · Apr 2026',
		role: 'Algorithm Developer & Backend Programmer',
		platform: 'Android · Web · Cloud API',
		featured: false,
		hasCaseStudy: true,
		diagramType: 'moldify',
		tags: [
			'Node.js',
			'Express',
			'TypeScript',
			'Python',
			'Flask',
			'TensorFlow',
			'AWS Lambda',
			'Firebase'
		],
		githubUrl: 'https://github.com/fortran-thesis',
		sortYear: 2025,
		sortRank: 3,
		summary:
			'BSCS thesis system digitizing the Bureau of Plant Industry’s Crop Pest Management Division mold investigation workflow across Client, Mycologist, Administrator, and Community modules.',
		whyBuilt:
			'Built to digitize manual mold sample intake, microscopic image classification, and mycologist verification workflows for the Bureau of Plant Industry.',
		definingFeatures: [
			'Multi-cloud backend: Node.js/Express/TypeScript API on Firebase Functions paired with a CPU-only Python Flask ML service on AWS Lambda (ECR, S3, API Gateway, CloudFront).',
			'Microscopic image InceptionV3 CNN, MLP ANN, multimodal fusion, and Grad-CAM explainability behind an 85% human-in-the-loop confidence threshold.',
			'Four-module workflow (Client, Mycologist, Administrator, Community) across Flutter Android and Next.js web clients.'
		],
		overview:
			'MOLDIFY (AI-Assisted Mold Investigation System Using CNN and ANN for the Bureau of Plant Industry) is a deployed BSCS thesis platform spanning Flutter Android apps, a Next.js web portal on Vercel, a Firebase Functions API, and a CPU-only AWS Lambda inference service supporting Client, Mycologist, Administrator, and Community workflows.',
		originStory:
			'Mold contamination causes significant crop losses and food-safety risks in the Philippines, yet traditional mycological diagnosis is bottlenecked by scarce trained personnel and slow, error-prone manual microscopy—while molecular methods like DNA sequencing remain too costly for routine diagnostics. At the Bureau of Plant Industry’s Crop Pest Management Division, cases were also tracked through handwritten notes and fragmented channels (such as Viber) without a centralized digital system or structured image database.',
		problemIdentification:
			'Turning that research into a deployed multi-user system under a student budget introduced a separate set of constraints: isolating heavy Python ML dependencies from core CRUD APIs, avoiding continuous idle GPU hosting costs, and keeping mycologists in control of uncertain predictions.',
		problemSubsections: [
			{
				heading: 'Thesis & research problem',
				body: 'As a BSCS thesis, Moldify investigated whether a mobile and web-based platform combining InceptionV3 CNN classification (six targets across five key agricultural genera: Alternaria spp., A. flavus, A. niger, Fusarium spp., Penicillium spp., and Rhizopus spp.), an optional MLP ANN for structured morphological metadata, and Grad-CAM explainability could serve as a transparent, human-in-the-loop alternative tool supporting BPI’s Koch’s Postulates investigation workflow without bypassing mycologist oversight.'
			},
			{
				heading: 'Engineering & deployment problem',
				body: 'Turning that research into a deployed multi-user system under a student budget introduced a separate set of constraints: isolating heavy Python ML dependencies from core CRUD APIs, avoiding continuous idle GPU hosting costs, and keeping mycologists in control of uncertain predictions.'
			}
		],
		contributions: {
			independent: [
				'Main Node.js, Express, and TypeScript REST API on Firebase Functions and Firebase integration (Auth, Firestore, Cloud Storage, FCM).',
				'Python Flask ML inference service, KDD and ML pipeline, InceptionV3 CNN, MLP ANN, multimodal fusion, and Grad-CAM explainability implementation.',
				'AWS deployment infrastructure (ECR, S3, CPU-only Lambda, API Gateway, CloudFront).'
			],
			collaborative: [
				'Co-implemented the Next.js web application, Flutter Android application, and system diagrams (ERD, Data Dictionary, DFD).',
				'Co-tested functional test cases, Apache JMeter non-functional load tests, and thesis evaluation.'
			]
		},
		productEvolution:
			'Moved from initial thesis design through model comparison, multi-cloud deployment, and formal load and usability testing. While early conceptual GPU server-hosting designs were considered, the implemented deployment used containerized CPU-only AWS Lambda with S3 model storage, ECR, API Gateway, and CloudFront to eliminate idle GPU cost, with GPU-enabled AWS ECS or EC2 noted as a future-work recommendation.',
		decisionsAndTradeoffs: [
			{
				title: 'InceptionV3 selection for CPU-only AWS Lambda inference',
				context:
					'Dedicated GPU instances incurred continuous idle costs unsuitable for a thesis deployment, while heavier backbone architectures carry higher parameter counts for CPU execution.',
				decision:
					'Selected InceptionV3 over heavier backbone alternatives based on literature-backed architectural comparisons, parameter efficiency, and suitability for CPU-based inference, deploying the Flask inference container on CPU-only AWS Lambda with model weights stored in S3 and managed via ECR.',
				tradeoff:
					'Eliminated idle GPU costs and kept deployment serverless, at the cost of CPU concurrency and cold-start latency limits observed during Mycologist load testing.'
			},
			{
				title: 'Human-in-the-loop 85% confidence threshold and review workflow',
				context:
					'Automated mold classification on microscopic samples carries real risk if low-confidence predictions bypass expert review.',
				decision:
					'Enforced an 85% confidence threshold that routes lower-confidence predictions for manual mycologist confirmation, allowed mycologists to flag predictions for review, enabled administrators to review and reject cases, and surfaced Grad-CAM visual explanations.',
				tradeoff:
					'Adds manual review effort for administrators and mycologists, preserving scientific accountability over automated convenience.'
			}
		],
		architectureHighlights: [
			'Node.js, Express, and TypeScript main API on Firebase Functions integrated with Firebase Auth, Firestore, Cloud Storage, and Cloud Messaging.',
			'Python Flask inference service (TensorFlow/Keras, scikit-learn) running on CPU-only AWS Lambda with S3, ECR, API Gateway, and CloudFront.',
			'Next.js + Tailwind CSS web portal on Vercel and Flutter Android applications connected to the Firebase Functions API and AWS inference endpoints.'
		],
		developmentProcess:
			'Thesis engineering lifecycle spanning KDD data preparation, model evaluation on held-out microscopic imagery, multi-cloud deployment, functional testing, Apache JMeter load testing, and ISO/IEC 25010 and SUS evaluation (4-point Likert scale).',
		challengesAndLessons: [
			'Synthetic-data overfitting produced 100% metrics on the ANN-only and multimodal fusion experiments; documenting that honestly rather than reporting it as real-world accuracy was critical to scientific integrity.',
			'Apache JMeter load testing on the Mycologist workflow exposed CPU Lambda concurrency and latency bottlenecks under simultaneous inference requests.',
			'Taking on too much cross-stack load solo risked burnout and reinforced the value of clearer team delegation.'
		],
		resultsAndLimitations: [
			'Thesis verdict: Moldify validated centralized BPI case management and CNN-only microscopic screening on real imagery, while leaving multimodal superiority unproven on real field metadata and CPU-only Lambda constrained under concurrent Mycologist load. System usability scored 58.98 on SUS (Fair), confirming functional viability with clear room for UI refinement.',
			'CNN-only InceptionV3 achieved 93.33% overall accuracy and 87.88% macro F1 on the held-out OpenFungi microscopic image test set.',
			'ANN-only and multimodal fusion reached 100% metrics solely due to synthetic-data overfitting and do not represent real-world accuracy.',
			'Team-level ISO/IEC 25010 and SUS evaluations were conducted on a 4-point Likert scale.',
			'CPU-only Lambda deployment exhibits concurrency and latency limits under sustained parallel Mycologist inference load.'
		],
		visuals: [
			{
				src: '/images/projects/moldify/gradcam-aspergillus-fusarium.webp',
				alt: 'Original microscopic mold samples paired with Grad-CAM attention heatmaps for Aspergillus section Nigri and Fusarium spp',
				caption:
					'Grad-CAM explainability overlays highlighting model focus regions on microscopic Aspergillus section Nigri and Fusarium spp samples.',
				layout: 'wide'
			},
			{
				src: '/images/projects/moldify/gradcam-alternaria-flavi.webp',
				alt: 'Original microscopic mold samples paired with Grad-CAM attention heatmaps for Alternaria spp and Aspergillus section Flavi',
				caption:
					'Additional held-out microscopic comparisons with Grad-CAM heatmaps for Alternaria spp and Aspergillus section Flavi.',
				layout: 'wide'
			},
			{
				src: '/images/projects/moldify/mycologist-dashboard.webp',
				alt: 'Moldify Mycologist web dashboard displaying mold genus count, case status breakdown, and monthly case trend chart',
				caption:
					'Mycologist web dashboard summarizing tracked genera, case status distribution, and monthly investigation activity.',
				layout: 'wide'
			},
			{
				src: '/images/projects/moldify/mold-scanner.webp',
				alt: 'Moldify mobile Mold Scanner screen with sample capture instructions and camera trigger',
				caption:
					'Mobile-only Mold Scanner entry screen guiding standardized single-species microscopic sample capture.',
				layout: 'portrait'
			},
			{
				src: '/images/projects/moldify/input-characteristics.webp',
				alt: 'Moldify mobile Input Characteristics form collecting conidiophore spore type, shape, color, and surface metadata',
				caption:
					'Structured Input Characteristics workflow capturing spore and conidiophore metadata alongside sample imagery.',
				layout: 'portrait'
			}
		],
		statusBreakdown: {
			implemented: [
				'Deployed Flutter Android apps, Next.js web portal on Vercel, Node.js/Express/TypeScript API on Firebase Functions, and CPU-only Flask ML inference service on AWS Lambda (ECR, S3, API Gateway, CloudFront).',
				'InceptionV3 microscopic image classification, Grad-CAM visualizations, 85% confidence threshold for manual mycologist confirmation, prediction flagging, and administrator case review/rejection.'
			],
			historical: [
				'Completed and deployed as a BSCS thesis in April 2026; early conceptual GPU server-hosting designs were not used in the implemented deployment.'
			]
		}
	},
	{
		slug: 'deck',
		title: 'Deck — Study Smarter, Plan Better',
		tagline: 'Dual-platform study, flashcard, and task management system for medical students',
		startPeriod: '2024-08-01',
		endPeriod: '2025-05-01',
		statusLabel: 'Completed · May 2025',
		role: 'Project Manager, Frontend & Backend Programmer',
		platform: 'Android · Admin Web',
		featured: false,
		hasCaseStudy: true,
		diagramType: 'deck',
		tags: ['Flutter', 'Dart', 'CodeIgniter', 'Tailwind CSS', 'Firebase', 'Gemini AI API'],
		githubUrl: 'https://github.com/majiinB/Deck-V2',
		sortYear: 2025,
		sortRank: 2,
		summary:
			'Dual-platform academic study and task-management system for University of Makati medical students, combining a Flutter Android app with a CodeIgniter admin portal and Gemini AI-assisted content generation.',
		whyBuilt:
			'Built to help medical students manage tasks, flashcards, and quiz sessions in one workflow while giving moderators an administrative web portal.',
		definingFeatures: [
			'Flutter Android app supporting task management, flashcards, study/quiz modes (Fisher-Yates Shuffle), KNN deck recommendations/search ranking, and Gemini AI content generation.',
			'CodeIgniter and Tailwind CSS admin/moderator portal connected to backend services through a dedicated proxy and integration layer.',
			'Firebase Authentication, Realtime Database, Cloud Storage, and Cloud Messaging across three QA iteration batches.'
		],
		overview:
			'Deck — Study Smarter, Plan Better is a completed dual-platform academic system built for University of Makati medical students. It pairs a Flutter Android application for daily task planning, flashcards, quiz sessions, and AI-assisted deck generation with a CodeIgniter web portal for administrative and moderation workflows.',
		originStory:
			'Built as a team academic software project where I served as project manager and contributed across backend architecture, admin web proxy integration, and core mobile task and account workflows.',
		problemIdentification:
			'Medical students manage heavy memorization alongside tight academic schedules, often splitting deadlines and flashcards across disconnected apps without structured moderation or search ranking.',
		contributions: {
			independent: [
				'Implemented the main backend services.',
				'Built the proxy and integration layer connecting the backend to the CodeIgniter admin web frontend.'
			],
			collaborative: [
				'Co-implemented the CodeIgniter admin web portal and Flutter Android application—specifically mobile task management, account functionality, and profile/account settings.',
				'Shared backend responsibilities with another member of the team and frontend responsibilities across the development team.',
				'Handled project management: planning, milestone tracking, schedule coordination, task monitoring, and team coordination.'
			]
		},
		productEvolution:
			'Iterated across three formal QA batches addressing calendar synchronization, stale notifications, authentication edge cases, restart routing, and AI prompt validation prior to academic completion in May 2025.',
		decisionsAndTradeoffs: [
			{
				title: 'Dedicated proxy and integration layer between backend and CodeIgniter admin portal',
				context:
					'The Flutter mobile app and PHP CodeIgniter web portal needed consistent access to shared backend logic and Firebase services without duplicating business rules.',
				decision:
					'Centralize core logic in the main backend and expose a clean proxy/integration layer for the CodeIgniter admin frontend.',
				tradeoff:
					'Added an integration layer to maintain across Dart and PHP codebases, keeping authentication and moderation behavior aligned.'
			},
			{
				title: 'Deterministic shuffling and lightweight KNN ranking alongside Gemini AI generation',
				context:
					'Study sessions required fair card randomization and relevant deck discovery without heavy recommendation infrastructure.',
				decision:
					'Used Fisher-Yates Shuffle for study/quiz randomization, K-Nearest Neighbors for deck recommendations and search ranking, and the Gemini AI API with prompt validation for content generation.',
				tradeoff:
					'Simple, explainable study mechanics paired with guarded AI generation rather than opaque black-box ranking.'
			}
		],
		architectureHighlights: [
			'Flutter/Dart Android client and CodeIgniter + Tailwind CSS admin web application.',
			'Firebase Authentication, Realtime Database, Cloud Storage, and Cloud Messaging (FCM) paired with main backend and web proxy layer.',
			'Gemini AI API content generation, Fisher-Yates Shuffle for quiz randomization, and K-Nearest Neighbors for deck recommendations and search ranking.'
		],
		developmentProcess:
			'Coordinated multi-developer sprints across backend, mobile, and web teammates through three structured QA batches and formal ISO/IEC 25010 user acceptance testing.',
		challengesAndLessons: [
			'Three QA batches exposed real-world mobile edge cases—including calendar sync drift, stale push notifications, authentication edge cases, restart routing, and AI prompt validation.',
			'Managing schedules and coordinating shared backend/frontend ownership taught me how to unblock teammates early rather than attempting to own every component alone.'
		],
		resultsAndLimitations: [
			'Documented team-level ISO/IEC 25010 UAT score of 3.66/4.00 (Acceptable) across 10 respondents and 27 evaluation items.',
			'Three QA batches resolved key calendar synchronization, stale notification, authentication, restart-routing, and AI prompt-validation defects.',
			'Academic scope: built and evaluated for a student cohort without ongoing production operation.'
		],
		visuals: [
			{
				src: '/images/projects/deck/task-manager-calendar.webp',
				alt: 'Deck Android task folder screen showing monthly calendar view and pending task deadline card',
				caption:
					'Mobile task manager calendar view tracking pending, in-progress, and completed academic deadlines.',
				layout: 'portrait'
			},
			{
				src: '/images/projects/deck/deck-library.webp',
				alt: 'Deck Android library screen with recent quiz review score, search bar, and flashcard deck cards',
				caption:
					'Deck Library combining recent quiz progress, search, and organized flashcard collections.',
				layout: 'portrait'
			},
			{
				src: '/images/projects/deck/quiz-mode.webp',
				alt: 'Deck Android Quiz Mode screen showing a multiple-choice Boolean algebra question with four answer options',
				caption:
					'Quiz Mode using Fisher-Yates randomization for study questions and multiple-choice recall.',
				layout: 'portrait'
			},
			{
				src: '/images/projects/deck/moderator-dashboard.webp',
				alt: 'Deck web moderator dashboard showing total users, published decks, feedback submissions, pending reports, and top saved decks',
				caption:
					'CodeIgniter moderator dashboard connected to backend services through the dedicated proxy layer.',
				layout: 'wide'
			},
			{
				src: '/images/projects/deck/publishing-requests.webp',
				alt: 'Deck moderator publishing requests screen listing approved and rejected flashcard decks with monthly publication metrics',
				caption: 'Publishing queue tracking deck approval statuses and monthly publication volume.',
				layout: 'wide'
			},
			{
				src: '/images/projects/deck/publishing-request-review.webp',
				alt: 'Deck publishing request detail view showing approval status and AI-assisted flagging reasons panel',
				caption:
					'Individual publishing request review with automated content-flagging notes for moderators.',
				layout: 'wide'
			}
		],
		statusBreakdown: {
			implemented: [
				'Flutter Android app (task management, flashcards, study/quiz modes, progress tracking, Gemini AI-assisted generation, Fisher-Yates Shuffle, KNN recommendations).',
				'Main backend, CodeIgniter + Tailwind CSS admin/moderator portal, backend-to-web proxy layer, and Firebase Auth/RTDB/Storage/FCM integration.'
			],
			historical: ['Completed as an academic team project in May 2025.']
		}
	},
	{
		slug: 'through-the-woods',
		title: 'Through the Woods',
		tagline: '2D pixelated narrative puzzle-platformer for Android built in Unity 2D and C#',
		startPeriod: '2024-08-01',
		endPeriod: '2024-12-01',
		statusLabel: 'Completed · Dec 2024',
		role: 'Project Leader & Programmer',
		platform: 'Android · Unity 2D',
		featured: false,
		hasCaseStudy: true,
		diagramType: 'woods',
		tags: ['Unity 2D', 'C#', 'Android'],
		githubUrl: 'https://github.com/Shinitaii/through-the-woods',
		sortYear: 2024,
		sortRank: 1,
		summary:
			'A 2D pixelated narrative puzzle-platformer for Android inspired by Hansel and Gretel, where I led team coordination and implemented gameplay systems, Unity UI/HUD behavior, and stage integration.',
		whyBuilt:
			'Built as an academic team game project combining C# gameplay and UI programming with structured schedule coordination.',
		definingFeatures: [
			'Gameplay scripts, system logic, and later refinements to core player mechanics in Unity 2D and C#.',
			'Unity UI functionality, HUD behavior, animation configuration, stage tile sprite setup, and sound library integration.',
			'Project leadership across scheduling, task monitoring, and cross-discipline team alignment.'
		],
		overview:
			'Through the Woods is a 2D pixelated narrative puzzle-platformer for Android inspired by Hansel and Gretel, built in Unity 2D and C# as a collaborative academic project.',
		originStory:
			'As project leader and co-programmer alongside another member of the team, I coordinated milestones and implemented gameplay systems, UI/HUD logic, and asset integration while teammates owned art, UI/UX design, level design, research, and testing.',
		problemIdentification:
			'Keeping a student Unity game buildable across separate programming, art, UI/UX, and level-design contributors required clear system boundaries, consistent UI/HUD wiring, and steady task coordination.',
		contributions: {
			independent: [
				'Project scheduling, task monitoring, team coordination, and goal alignment.',
				'Implemented gameplay scripts and systems outside the initial player movement, jumping, sliding, and coin-collision scripts, and refined the existing player mechanics later.',
				'Implemented Unity UI functionality and HUD behavior; configured animations, selected and configured stage tile sprites, and selected sound libraries.'
			],
			collaborative: ['Co-programmed the Unity C# codebase alongside another member of the team.'],
			teamHandled: [
				'Initial player movement, jumping, sliding, and coin-collision scripts.',
				'Visual UI/UX design, level stage design, art assets, research, and formal test execution.'
			]
		},
		productEvolution:
			'Progressed from initial movement prototypes into a complete playable Android build with integrated HUD controls, animations, tile-mapped stages, and audio cues.',
		decisionsAndTradeoffs: [
			{
				title: 'Separating UI/HUD wiring and gameplay systems from level and visual design',
				context:
					'Programmers, artists, and designers worked in parallel under a single semester deadline.',
				decision:
					'Keep gameplay scripts, HUD behavior, and animation/audio configuration cleanly separated from level layout and visual design ownership.',
				tradeoff:
					'Required active coordination across disciplines, preventing integration bottlenecks near submission.'
			}
		],
		architectureHighlights: [
			'Unity 2D and C# gameplay systems, UI/HUD behavior scripts, and refined player mechanics for Android.',
			'Configured character animations, stage tile sprites, and sound libraries integrated across game stages.'
		],
		developmentProcess:
			'Semester-long team production coordinated through milestone scheduling, task tracking, and team-executed functional, GUI, non-functional, and usability testing.',
		challengesAndLessons: [
			'Leading a mixed-discipline student team taught me to scope my programming ownership clearly and rely on teammates for visual and level design.'
		],
		resultsAndLimitations: [
			'Team-level academic evaluation documented 25/25 functional tests, 62/62 GUI tests, 6/6 non-functional benchmarks, and a usability score of 93.75 (team-level results, not individual metrics).'
		],
		visuals: [
			{
				src: '/images/projects/through-the-woods/main-menu.webp',
				alt: 'Through the Woods pixelated main menu screen with New Game, Load Game, Settings, and Exit buttons',
				caption:
					'Title screen and Unity UI menu navigation supporting new sessions, save loading, and audio settings.',
				layout: 'wide'
			},
			{
				src: '/images/projects/through-the-woods/load-game-saves.webp',
				alt: 'Through the Woods Load Game screen listing timestamped save slots with stage names and delete controls',
				caption:
					'Save/load slot management displaying stage checkpoints, timestamps, and slot deletion controls.',
				layout: 'wide'
			},
			{
				src: '/images/projects/through-the-woods/cave-environment-hud.webp',
				alt: 'Through the Woods cave level gameplay showing character sprite, health and stamina HUD, touch controls, and environmental props',
				caption:
					'Cave stage showcasing the HUD (health, stamina, collectible count), touch controls, and configured tile/prop sprites.',
				layout: 'wide'
			},
			{
				src: '/images/projects/through-the-woods/autumn-forest-hud.webp',
				alt: 'Through the Woods autumn forest stage with character beside an interactive double-jump tutorial sign and collectible item',
				caption:
					'Autumn forest stage demonstrating interactive tutorial prompts, collectible tracking, and refined jump mechanics.',
				layout: 'wide'
			},
			{
				src: '/images/projects/through-the-woods/forest-log-puzzle.webp',
				alt: 'Through the Woods green forest stage showing the character pushing a fallen log toward a water gap',
				caption:
					'Forest puzzle interaction using pushable environmental objects to traverse terrain hazards.',
				layout: 'wide'
			},
			{
				src: '/images/projects/through-the-woods/cave-push-mechanic.webp',
				alt: 'Through the Woods cave puzzle scene showing an object-pushing prompt next to a movable stone block',
				caption:
					'Contextual interaction prompt and block-pushing puzzle mechanic inside the cave environment.',
				layout: 'wide'
			}
		],
		statusBreakdown: {
			implemented: [
				'Playable Unity 2D Android puzzle-platformer with gameplay systems, UI/HUD functionality, refined player mechanics, animations, stage tiles, and sound integration.'
			],
			historical: ['Completed as an academic team project in December 2024.']
		}
	},
	{
		slug: 'listajuan',
		title: 'ListaJuan',
		tagline:
			'Filipino grocery price-journal tracking spend and item price history across market trips',
		startPeriod: '2026-06-01',
		statusLabel: 'Private · In Progress',
		role: 'Solo Developer',
		platform: 'Mobile',
		featured: false,
		visible: false,
		hasCaseStudy: false,
		diagramType: 'listajuan',
		tags: ['Svelte', 'Firebase', 'Firestore', 'Capacitor'],
		githubUrl: 'https://github.com/Shinitaii/listajuan',
		sortYear: 2026,
		sortRank: 2,
		summary:
			'A Filipino grocery price-journal app tracking spend and price history across trips to reduce forgotten items and guesswork at the market.',
		whyBuilt:
			'Built for my mom to replace disposable market lists with durable item price memory across stalls and stores.',
		definingFeatures: [
			'Core market loop: log trip, build item price history, check last price, review monthly spend.',
			'Context-rich transaction records preserving market, unit type, and quantity instead of lossy per-unit normalization.'
		],
		overview:
			'ListaJuan is a personal grocery price-journal app built around real wet-market and supermarket shopping habits.',
		originStory:
			'My mom kept rewriting disposable grocery lists and guessing whether an item’s price had spiked since her last market trip. ListaJuan preserves that context with minimal entry friction.',
		problemIdentification:
			'Cross-variant unit normalization creates misleading averages across local market bundles and packaged goods.',
		productEvolution:
			'Focused v1 around fast manual trip entry before exploring health-oriented insights.',
		decisionsAndTradeoffs: [
			{
				title: 'Skip cross-variant price normalization in v1',
				context:
					'Converting bundles, pieces, and weight units into a single metric often misleads shoppers at local markets.',
				decision:
					'Store each transaction with explicit item, market, quantity, unit type, and price context.',
				tradeoff: 'Slightly richer UI display in exchange for trustworthy historical comparisons.'
			}
		],
		architectureHighlights: ['Svelte + Capacitor mobile frontend backed by Firebase Firestore.'],
		developmentProcess:
			'Iterative personal build validated directly through real family grocery trips.',
		challengesAndLessons: [
			'Minimizing entry friction determines whether a household habit tool actually gets opened at the market.'
		],
		statusBreakdown: {
			implemented: ['Core trip logging, historical item price lookup, and monthly spend review.']
		}
	}
];

export const projects: Project[] = [...rawProjects].sort((left, right) => {
	if (left.sortYear !== right.sortYear) {
		return right.sortYear - left.sortYear;
	}
	return right.sortRank - left.sortRank;
});

export function getVisibleProjects(): Project[] {
	return projects.filter((project) => project.visible !== false);
}

export function getFeaturedProjects(): Project[] {
	return getVisibleProjects().filter((project) => project.featured);
}

export function getSecondaryProjects(): Project[] {
	return getVisibleProjects().filter((project) => !project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}
