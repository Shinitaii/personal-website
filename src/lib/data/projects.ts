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

export type ProjectDiagramType =
	| 'utilitool'
	| 'farmrpg'
	| 'daymark'
	| 'moldify'
	| 'deck'
	| 'woods'
	| 'listajuan';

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
	productEvolution: string;
	decisionsAndTradeoffs: DecisionRecord[];
	architectureHighlights: string[];
	developmentProcess: string;
	aiWorkflow?: string;
	challengesAndLessons: string[];
	statusBreakdown: StatusBreakdown;
};

const rawProjects: Project[] = [
	{
		slug: 'utilitool',
		title: 'Utilitool',
		tagline:
			'Utility meter-to-bill workflow engine built for financial reliability and operational clarity',
		startPeriod: '2026-05-01',
		statusLabel: 'Active · Staging Migration',
		role: 'Solo Product & Systems Engineer',
		platform: 'Web · Android · API',
		featured: true,
		diagramType: 'utilitool',
		tags: ['SvelteKit 5', 'TypeScript', 'Capacitor', 'Express', 'Go', 'PostgreSQL', 'Firestore'],
		githubUrl: 'https://github.com/Shinitaii/utilitool',
		sortYear: 2026,
		sortRank: 6,
		summary:
			'Replaces manual utility meter calculations for Meralco electricity and Manila Water submeters with validated billing cycles, web and mobile capture, OCR suggestions, and payment tracking.',
		whyBuilt:
			'Built for my father’s rental operations—with historical billing records dating back to 2023—to prevent arithmetic errors across monthly meter checks.',
		definingFeatures: [
			'Financial validation enforcing a 3% cycle consumption tolerance, 5x anomaly detection, and meter rollback protection.',
			'SvelteKit web dashboard paired with a Capacitor Android companion app for field reading capture and billing review.',
			'Optional Groq / Ollama Cloud vision OCR with server-side EXIF stripping, human-reviewed suggestions, and rate-EMA cost estimation.'
		],
		overview:
			'Utilitool manages the operational loop for sub-metered electricity and water across rental properties: capturing meter readings in the field, validating aggregate consumption against official utility statements, generating per-property bills, and tracking collections across monthly cycles.',
		originStory:
			'My father previously calculated Meralco and Manila Water charges by hand every month—cross-checking current readings against prior logs where one transposed digit meant an inaccurate tenant bill. Utilitool turned that recurring operational risk into a verifiable system he relies on.',
		problemIdentification:
			'Submeter billing fails in subtle places: meter replacements break naive delta math, utility rates vary per meter group and billing period, historical data integrity must survive schema changes, and OCR outputs cannot be trusted blindly onto financial records.',
		productEvolution:
			'What began as an Express, Firebase Cloud Functions, and Firestore backend supporting a SvelteKit web dashboard and Android companion app has matured through real monthly billing cycles. After identifying scaling limits in full-history EMA recomputation and Firestore fan-out reads, I introduced bounded queries, a web workflow overhaul, and an incremental Go and PostgreSQL backend migration now rehearsed in staging.',
		decisionsAndTradeoffs: [
			{
				title: 'Per-property meter version tracking over group-wide resets',
				context:
					'Initially, meter version tracking lived on the shared MeterGroup entity, which caused replacing one damaged submeter to affect unrelated properties.',
				decision:
					'Moved version tracking onto individual property-meter-group links (Property.meter_groups) and deprecated the group-level reset endpoints.',
				tradeoff:
					'Requires compatibility mapping for legacy clients during migration, but isolates submeter replacements cleanly per unit.'
			},
			{
				title: 'Human-reviewed OCR suggestions with privacy stripping',
				context:
					'Sending raw smartphone meter or utility-bill photos to third-party vision models risks leaking GPS EXIF data and committing misread digits directly to ledger state.',
				decision:
					'Re-encode uploaded images server-side via sharp to strip EXIF metadata while preserving orientation, encrypt user-supplied provider keys with AES-256-GCM, and return OCR values purely as pre-filled form suggestions.',
				tradeoff:
					'Requires staff confirmation before persistence, ensuring every OCR value still passes the 5x anomaly and 3%/5% cycle tolerance checks.'
			},
			{
				title: 'Rate-EMA cost estimation before official utility rates arrive',
				context:
					'Tenants want an early cost expectation once readings are captured, before the utility company’s cycle rate is finalized. Backtesting on staging data showed per-meter-group linear estimation works once consumption is known, whereas forecasting without readings had high error.',
				decision:
					'Maintain a causal exponential moving average (rate_ema) per meter group using a bounded seed-and-suffix query and parallelized cache writes.',
				tradeoff:
					'Avoided heavy ML infrastructure and fixed a 9.1s full-history create bottleneck, while keeping pending estimates clearly separated from finalized bills.'
			}
		],
		architectureHighlights: [
			'Production Express + Firebase Cloud Functions REST API with Firestore, Redis caching, Zod validation, and Swagger/OpenAPI specs.',
			'Staging Go backend (chi, pgx, sqlc, goose) on Cloud Run + Neon PostgreSQL enforcing transaction-scoped Row Level Security (NOBYPASSRLS + app_rw role).',
			'Single-tenant staff model (admin, landlord, assistant) with role-gated insight chatbot (admin only) and server-side audit/ADR records.'
		],
		developmentProcess:
			'Driven by written architecture decision records (decisions/), contract ADRs before backend migration, rehearsal dry-runs with reconciliation gates for Firestore-to-PostgreSQL data sync, and Playwright + Go integration verification.',
		aiWorkflow:
			'AI agents assist with scoped migration slices, contract verification, and UI refactoring under explicit repository instructions (CLAUDE.md, decisions/, and contract specs). Every schema rule, privacy boundary, data migration dry-run, and production readiness gate remains human-directed and verified.',
		challengesAndLessons: [
			'Tracing a 9.1s POST /billing-cycles request uncovered a linear O(n) full-history Firestore scan and sequential Redis writes; switching to a causal bounded query and parallelized cache batches solved root latency.',
			'Backtesting historical staging exports exposed two orphaned seed-duplicate billings, proving why reconciliation checks matter before migrating databases.'
		],
		statusBreakdown: {
			implemented: [
				'Full-stack Express + Firebase Functions + Firestore API, SvelteKit 5 web app, and Svelte + Capacitor Android app.',
				'3% cycle tolerance validation, 5x anomaly guard, rollback prevention, and per-property meter version tracking.',
				'Groq / Ollama Cloud vision OCR with server-side EXIF stripping, AES-256-GCM key encryption, admin-only insight chatbot, and rate-EMA pending cost estimates.'
			],
			historical: [
				'Meter-group-wide current_version and POST /:id/reset model (deprecated and superseded by per-property version tracking).',
				'Legacy in-repo rag.ts retrieval helper (removed in favor of standalone RAG indexing).'
			],
			planned: [
				'Production cutover to the Go and Neon PostgreSQL backend following staging readiness sign-off.',
				'Legacy Firebase/Firestore retirement and post-cutover product refinements.'
			]
		}
	},
	{
		slug: 'farmrpg-quest-tracker',
		title: 'FarmRPG Quest Tracker',
		tagline:
			'Independent FarmRPG quest tracker connecting progression, shared inventory, and crafting',
		startPeriod: '2026-07-01',
		statusLabel: 'Live · Active Development',
		role: 'Creator & Maintainer',
		platform: 'Web · Cloudflare Pages',
		featured: true,
		diagramType: 'farmrpg',
		tags: ['SvelteKit 5', 'TypeScript', 'Tailwind CSS', 'Cloudflare Pages', 'Vitest', 'Playwright'],
		liveUrl: 'https://farm-rpg-quest-tracker.pages.dev',
		githubUrl: 'https://github.com/ffrpg-tech/quest-wall',
		sortYear: 2026,
		sortRank: 5,
		summary:
			'An independent FarmRPG quest tracker that connects quest progression, shared inventory, crafting requirements, and resource planning into a unified workflow.',
		whyBuilt:
			'Built from my own experience managing long questlines, where community spreadsheets required manual synchronization and could not adequately account for shared inventory, crafting requirements, and competing resource demands.',
		definingFeatures: [
			'Sequential queue simulation with transitive upstream quest prerequisite tracking and shared inventory accounting.',
			'Recursive crafting dependency analysis, Live Acquisition Summary, Resource Saver perk calculations, and Craftworks branch-and-bound slot recommendations.',
			'Hard Cap vs. Soft Cap shortfall indicators, offline-first localStorage persistence, paste/file imports, and 250-char chunked in-game trade request exports.'
		],
		overview:
			'FarmRPG Quest Tracker is an unofficial, free, non-commercial web application for FarmRPG players. Rather than juggling separate community spreadsheets and wiki tabs, players import their in-game data once, queue multiple questlines in priority order, and inspect quest progression, crafting dependencies, drop sources, and shortfalls in one unified workspace.',
		originStory:
			'While working through long multi-stage questlines alongside competing requests, single-chain spreadsheets kept breaking down: items consumed by an earlier quest quietly starved later ones, and intermediate craft chains had to be tracked by hand. I built the tracker I wished existed and published it openly for other players.',
		problemIdentification:
			'Existing spreadsheets lacked cross-questline inventory threading, transitive prerequisite expansion, accurate deduction of intermediate craft ingredients used earlier in a queue, mobile-safe import for large inventories, and gating for skills, tower level, NPC friendships, mining floors, and seasonal date windows.',
		productEvolution:
			'Started as a paste parser and sequential wall-point detector, the tracker evolved into a unified workspace combining Results List, Shortfall Summary, Live Acquisition Summary, and a branch-and-bound Craftworks recommendation panel. Subsequent updates added transitive upstream prerequisite tracking, Resource Saver perk support, acronym-ranked search, text-file imports to bypass mobile clipboard limits, Mining Floors tracking, and an in-app changelog and development blog.',
		decisionsAndTradeoffs: [
			{
				title: 'Zero-backend client-side persistence over user accounts',
				context:
					'A free fan utility should not require account creation or server storage overhead just to track quest inventory.',
				decision:
					'Run all simulation, parsing, and persistence locally in the browser (localStorage) with full JSON export/import backups.',
				tradeoff:
					'Delivers zero-cost hosting, privacy, and offline reliability, trading automatic cross-device sync for manual JSON backups.'
			},
			{
				title: 'Edge-cached static JSON catalogs after upstream API closure',
				context:
					'FarmRPG’s upstream GraphQL endpoint became private, breaking automated bulk data fetching.',
				decision:
					'Maintain local source-of-truth JSON catalogs updated incrementally via maintainer paste-parser CLI scripts, served as fetchable static files edge-cached via Cloudflare _headers rules.',
				tradeoff:
					'Keeps initial JS bundles small and resilient to upstream API changes, while requiring manual incremental updates when new quests release.'
			},
			{
				title: 'Bounded branch-and-bound search for Craftworks recommendations',
				context:
					'Exhaustive recipe slot selection can grow quickly on large queues and must stay responsive inside the browser.',
				decision:
					'Use branch-and-bound search with deadline and node-cap overrides that preserve the best evaluated setup on interruption while keeping Craftworks recommendations separated from the live Acquisition view.',
				tradeoff:
					'Guarantees responsive browser execution and clear separation between live deficits and automation suggestions, while deferring Web Worker offloading.'
			}
		],
		architectureHighlights: [
			'Pure TypeScript calculation engines under src/lib/quest/calc/ (queue diffing, prerequisite expansion, eligibility gating, recursive craft trees, and branch-and-bound Craftworks search) decoupled from Svelte 5 UI components.',
			'Unified auto-detecting text and .txt/.log file parser handling inventory, player stats, bank silver, mining floors, perks, and completed quests.',
			'Hard Cap vs. Soft Cap classification and greedy 250-character chat export chunker (LF ((Item)) xCount) respecting in-game chat limits.'
		],
		developmentProcess:
			'Built with strict TDD across Vitest unit suites (diffing, parsers, craft trees, Craftworks search, persistence), Playwright browser component tests, production-gate E2E suites, and written decision records.',
		aiWorkflow:
			'Guided AI agents using structured AGENTS.md architecture maps, strict TDD workflows, and explicit decision records (docs/decision-*.md)—separating automated calculation verification from visual acceptance, which remains human-reviewed.',
		challengesAndLessons: [
			'Early versions counted shared craft ingredients optimistically across multiple quests; fixing sequential ingredient consumption surfaced true downstream deficits.',
			'Mobile browsers truncated large inventory clipboards, prompting direct .txt and .log file upload support.'
		],
		statusBreakdown: {
			implemented: [
				'Unified Resource Viewer (Results List, Shortfall Summary, Live Acquisition Summary) with sequential queue simulation and transitive upstream prerequisite tracking.',
				'Recursive craft tree, Resource Saver perk calculations, Craftworks branch-and-bound recommendations, and Hard Cap vs. Soft Cap shortfall indicators.',
				'Universal paste and file importer, Mining Floors dashboard, eligibility engine, Buddy.farm links, 250-char chunked trade list export, acronym-ranked search, /blog, and /changelog.'
			],
			historical: [
				'Automated bulk GraphQL questline fetcher (fetch-questlines.mjs), retired after the upstream API closed and replaced by incremental paste-parsing tools.'
			],
			planned: [
				'Web Worker offloading for larger exhaustive Craftworks searches (explicitly deferred).'
			]
		}
	},
	{
		slug: 'daymark',
		title: 'Daymark',
		tagline:
			'Intentional desktop task and planning application built around predictable scheduling',
		startPeriod: '2026-12-01',
		statusLabel: 'Active · In Development',
		role: 'Creator & Systems Engineer',
		platform: 'Desktop',
		featured: true,
		hasCaseStudy: false,
		diagramType: 'daymark',
		tags: ['Rust', 'SQLite', 'Svelte 5', 'TypeScript', 'Tauri'],
		sortYear: 2026,
		sortRank: 4,
		summary:
			'An intentional task and planning application designed around structured relationships, predictable scheduling behavior, and clear distinctions between projects, tasks, and notes.',
		whyBuilt:
			'Originated from practical productivity friction and the desire to build a local-first planning system whose scheduling, recurrence, and navigation behavior stay deliberate and understandable.',
		definingFeatures: [
			'Explicit first-class Projects, Tasks, and Notes where deleting a project or task never deletes shared notes, paired with strict 1-level View-first inline previews.',
			'Date-based occurrences and recurring task completion anchored to the current period occurrence, with Task Overview cards, Groups, and default launch schedule filters.',
			'Local-first SQLite persistence (rusqlite) in a Rust/Tauri 2 desktop architecture with Svelte 5, TipTap rich-text editing, system tray notifications, and automated state-transition tests.'
		],
		overview:
			'Daymark is a proprietary, closed-source local-first desktop workspace currently in active development. Combining the immediate visibility of a physical whiteboard (Universal Capture, Task Overview, Pinned panel, and a session-only Recent rail) with structured projects, tasks, scheduling, recurrence, and relational notes, it runs entirely locally without cloud accounts or remote sync.',
		originStory:
			'Built out of recurring friction with productivity tools whose recurring tasks, completion states, and navigation behave inconsistently. Daymark is designed from first principles around deliberate, documented product rules rather than ad-hoc feature accumulation.',
		problemIdentification:
			'Task managers frequently blur projects, tasks, and notes, leave recurring-task completion semantics ambiguous across dates, allow circular inline nesting, and lose user context when switching filters or overlays.',
		productEvolution:
			'Built in Rust, Tauri 2, bundled SQLite, Svelte 5, TypeScript, and TipTap 3, Daymark evolved through documented ADRs and alignment specs covering schema migrations, View-first 1-level inline embedding, layered Escape capture-phase dismissal, Groups, Difficulty/Priority metadata, and desktop tray notifications—while keeping subtasks explicitly deferred from active scope.',
		decisionsAndTradeoffs: [
			{
				title: 'First-class entities with strict 1-level contextual inline embedding',
				context:
					'Overloading one generic item model blurs scheduling rules, while unbounded inline previews invite recursive or circular UI nesting.',
				decision:
					'Keep Projects, Tasks, and Notes as distinct entities (deleting a project or task never deletes shared notes) and cap inline previews at strictly 1 level deep in View-first mode with an Open action for standalone navigation.',
				tradeoff:
					'Requires disciplined UI state management and layered Escape handling, while keeping navigation predictable and eliminating circular nesting.'
			},
			{
				title: 'Local-first SQLite persistence with a Rust desktop backend',
				context:
					'Personal planning tools benefit from immediate responsiveness, structured relational queries, and full local data ownership without external accounts.',
				decision:
					'Pair a Svelte 5 and TypeScript frontend with a Tauri 2 and Rust backend backed by bundled SQLite (rusqlite) and explicit schema migrations.',
				tradeoff:
					'Prioritizes desktop speed, offline reliability, and transactional integrity over cloud sync or mobile targets.'
			},
			{
				title: 'Deferring subtasks from active implementation scope',
				context:
					'Introducing nested subtasks early compounds scheduling, recurrence, and completion-state complexity.',
				decision:
					'Explicitly defer subtasks from active implementation scope until core project, task, note, and recurrence semantics are proven.',
				tradeoff:
					'Keeps the core behavioral model coherent and testable rather than shipping half-specified hierarchy rules.'
			}
		],
		architectureHighlights: [
			'Rust and Tauri 2 desktop core (rusqlite bundled SQLite, chrono/chrono-tz, tray-icon, autostart, single-instance) managing migrations, scheduling, and recurring-task occurrences.',
			'Svelte 5, TypeScript, and TipTap 3 workspace featuring Universal Capture, Pinned and session-only Recent panels, persistent selection and filtering, and View-first 1-level inline previews.',
			'Written architecture and alignment docs paired with Vitest, Testing Library, and Rust tests verifying complex state transitions.'
		],
		developmentProcess:
			'Guided by written architecture docs, ADRs, explicit non-goals (no cloud sync, no autonomous AI features, subtasks deferred), and automated frontend and Rust test suites.',
		challengesAndLessons: [
			'Anchoring recurring task checkboxes to the current period occurrence and enforcing capture-phase layered Escape handling required explicit behavioral contracts before implementation.'
		],
		statusBreakdown: {
			implemented: [
				'Whiteboard-clarity desktop workspace (Universal Capture, Task Overview, Pinned panel, session-only Recent rail) with first-class Projects, Tasks, and Notes.',
				'Local-first bundled SQLite persistence in Rust/Tauri 2, date-based scheduling and recurrence anchored to current period occurrences, Groups, Difficulty/Priority, and system tray notifications.',
				'Strict 1-level View-first contextual inline embedding, layered Escape dismissal, persistent selection/filtering, and automated frontend and Rust test suites.'
			],
			planned: [
				'Continued active development toward a stable desktop release (no public release timeline announced).',
				'Subtasks remain explicitly deferred from active implementation scope.'
			]
		}
	},
	{
		slug: 'moldify',
		title: 'Moldify',
		tagline: 'Multi-platform mold identification and crop monitoring platform',
		startPeriod: '2025-08-01',
		endPeriod: '2026-05-01',
		statusLabel: 'Completed · Academic Capstone',
		role: 'Lead Developer',
		platform: 'Web · Mobile · API',
		featured: false,
		diagramType: 'moldify',
		tags: [
			'PyTorch',
			'Flask',
			'Node.js',
			'Express',
			'Next.js',
			'Flutter',
			'AWS Lambda',
			'Firebase'
		],
		githubUrl: 'https://github.com/fortran-thesis',
		sortYear: 2025,
		sortRank: 3,
		summary:
			'Image-and-metadata mold classification paired with serverless backend integration and Next.js web and Flutter mobile applications.',
		whyBuilt:
			'Started as a teammate’s initiative alongside mycologists to help farmers recognize mold genus patterns earlier across crop samples.',
		definingFeatures: [
			'Multi-platform REST orchestration across Firebase Functions, AWS Lambda, Next.js web, and Flutter mobile.',
			'Multimodal CNN-ANN inference layer combining microscopic image features with sample metadata.',
			'Client and server caching layers (Redis, SWR, Dio) with GitHub Actions CI/CD.'
		],
		overview:
			'Moldify is a multi-platform thesis application pairing a Next.js web client and Flutter mobile app with serverless APIs and a PyTorch inference service for analyzing crop mold samples and recording monitoring history.',
		originStory:
			'A teammate brought the domain idea from conversations around agricultural crop spoilage and collaboration with mycologists. I stepped in as lead developer to design and connect the backend API, ML inference bridge, and frontend proxy layers.',
		problemIdentification:
			'Running deep learning image inference reliably from mobile devices with intermittent connectivity requires separating lightweight API orchestration from compute-heavy Python inference and caching repeated lookups.',
		productEvolution:
			'Built across multiple repositories under the fortran-thesis organization: an Express/Firebase core API, a Flask + PyTorch classification service on AWS, a Next.js web interface, and a Flutter mobile app unified via CI/CD workflows.',
		decisionsAndTradeoffs: [
			{
				title: 'Separate Node.js orchestration API from Python ML service',
				context:
					'Bundling PyTorch inference directly inside standard CRUD endpoints would inflate cold starts and couple application auth/data to ML dependencies.',
				decision:
					'Keep CRUD, auth, and caching in Express/Firebase Functions while isolating PyTorch inference behind a dedicated Flask endpoint.',
				tradeoff:
					'Adds an internal service boundary and deployment target, while allowing independent scaling and caching.'
			},
			{
				title: 'Honest qualification of controlled-dataset evaluation',
				context:
					'The CNN-ANN model was trained and evaluated on 571 labeled microscopic images across 6 genus categories.',
				decision:
					'Present model evaluation strictly within the context of that limited, controlled dataset rather than claiming generalized field accuracy.',
				tradeoff:
					'Highlights real-world data collection as a prerequisite before agricultural production reliance.'
			}
		],
		architectureHighlights: [
			'Serverless REST API on Firebase Functions and AWS Lambda connected through GitHub Actions CI/CD.',
			'Multimodal CNN-ANN model trained on 571 labeled microscopic images across 6 genus categories (the reported 91.7% evaluation result reflects this limited thesis dataset rather than broad field conditions).',
			'Layered caching with Redis on the backend, SWR on Next.js web, and Dio interceptors on Flutter mobile.'
		],
		developmentProcess:
			'Coordinated multi-repo development across web, mobile, backend, and ML teammates with automated CI pipelines.',
		challengesAndLessons: [
			'Carrying too much of the cross-stack implementation solo led to burnout; the project taught me to delegate earlier and invite teammates into shared ownership.'
		],
		statusBreakdown: {
			implemented: [
				'Express/Firebase Functions API, Flask + PyTorch inference endpoint, AWS Lambda integration, Next.js web client, and Flutter mobile app.',
				'Redis, SWR, and Dio caching plus GitHub Actions CI/CD pipelines.'
			],
			historical: [
				'Thesis validation reported a 91.7% evaluation result on a limited dataset of 571 labeled microscopic images across 6 genus categories (not validated on large-scale field imagery).'
			],
			planned: [
				'Broader multi-environment field dataset collection would be required before any production agricultural rollout.'
			]
		}
	},
	{
		slug: 'deck',
		title: 'Deck',
		tagline: 'AI-assisted flashcard and student task management ecosystem',
		startPeriod: '2024-08-01',
		endPeriod: '2025-08-01',
		statusLabel: 'Completed · Academic Build',
		role: 'Lead Developer',
		platform: 'Web · Mobile · API',
		featured: false,
		diagramType: 'deck',
		tags: ['Express', 'TypeScript', 'CodeIgniter', 'Flutter', 'Dart', 'Firebase', 'PHP'],
		githubUrl: 'https://github.com/majiinB/Deck-V2',
		sortYear: 2024,
		sortRank: 2,
		summary:
			'AI-assisted flashcard generation, task tracking, admin moderation, and multi-platform study workflows across Express, CodeIgniter, and Flutter.',
		whyBuilt:
			'Created as a collaborative academic system when existing student flashcard tools lacked integrated task planning and AI-assisted deck generation.',
		definingFeatures: [
			'Express REST API with JWT authentication, session management, and task/deck endpoints.',
			'CodeIgniter web frontend and moderation dashboard for user and deck administration.',
			'Flutter mobile client supporting mobile study workflows.'
		],
		overview:
			'Deck brings together study planning and flashcard review in one system spanning a PHP CodeIgniter web portal, a Flutter mobile client, and a shared TypeScript/Express REST backend.',
		originStory:
			'Although initiated as an academic project, Deck became my first real testing ground for leading an engineering team across three distinct stacks (Express, PHP/CodeIgniter, and Flutter).',
		problemIdentification:
			'Students frequently split deadlines in one app and flashcards in another, while manual deck creation slows down study preparation.',
		productEvolution:
			'Evolved from initial API scaffolding into Deck V2 with unified JWT auth, an administrative moderation portal, and mobile client synchronization.',
		decisionsAndTradeoffs: [
			{
				title: 'Shared Express REST API decoupling CodeIgniter web and Flutter mobile',
				context:
					'The team needed both a web portal with moderation tools and a native-feeling mobile app without duplicating business logic.',
				decision:
					'Centralize authentication, task workflows, and AI flashcard endpoints in a dedicated Express API consumed by both clients.',
				tradeoff:
					'Required maintaining clear API contracts across TypeScript, PHP, and Dart teams, which strengthened interface discipline.'
			}
		],
		architectureHighlights: [
			'Express + TypeScript backend enforcing JWT auth and session validation.',
			'CodeIgniter admin and user web interface paired with Firebase-backed services.',
			'Flutter + Dart mobile study client.'
		],
		developmentProcess:
			'Team-based academic sprint workflow with coordinated API contracts between backend, web, and mobile contributors.',
		challengesAndLessons: [
			'Leading a multi-stack student team taught me that proactive delegation and unblocking teammates early matter more than writing every endpoint myself.'
		],
		statusBreakdown: {
			implemented: [
				'Express REST API with JWT authentication, task management, and flashcard endpoints.',
				'CodeIgniter web portal with admin moderation dashboard and Flutter mobile study client.'
			],
			historical: ['Academic course release completed in August 2025.']
		}
	},
	{
		slug: 'through-the-woods',
		title: 'Through The Woods',
		tagline: '2D narrative adventure-puzzle game built in Unity around core state systems',
		startPeriod: '2024-01-01',
		endPeriod: '2024-05-01',
		statusLabel: 'Completed · Academic Build',
		role: 'Lead Developer',
		platform: 'Mobile · Unity',
		featured: false,
		diagramType: 'woods',
		tags: ['Unity', 'C#', 'Game Systems'],
		githubUrl: 'https://github.com/Shinitaii/through-the-woods',
		sortYear: 2024,
		sortRank: 1,
		summary:
			'A 2D adventure-puzzle game engineered around reusable C# game systems for audio, dialogue, save/load persistence, and level-state management.',
		whyBuilt:
			'Fulfilled a longtime goal of shipping a playable game while focusing on clean underlying state systems and delegating art and level design to teammates.',
		definingFeatures: [
			'Five cohesive C# core systems: audio, menu navigation, save/load persistence, cutscene/dialogue flow, and inventory state.',
			'Puzzle and item-collection progression across forest levels.',
			'Clear boundary between engine architecture and team art/level contributions.'
		],
		overview:
			'Through The Woods is a 2D story-driven puzzle game about siblings navigating an enchanted forest, built in Unity and C#.',
		originStory:
			'Although built for a university project, the theme of holding onto family made it deeply personal—and gave me an opportunity to focus on systems engineering inside a real-time game loop.',
		problemIdentification:
			'Student Unity projects often break down when scene transitions, audio cues, dialogues, and puzzle states mutate global objects unpredictably.',
		productEvolution:
			'Structured early around centralized system managers so teammates could build scenes, sprites, and narrative beats without breaking persistence or cutscene timing.',
		decisionsAndTradeoffs: [
			{
				title: 'Centralized C# system managers for team parallelization',
				context:
					'Multiple contributors needed to author levels and cutscenes simultaneously without causing merge conflicts in core logic.',
				decision:
					'Isolate audio, save/load, menu navigation, and dialogue state behind reusable manager interfaces.',
				tradeoff:
					'Small upfront engineering overhead that kept level integration predictable across the semester.'
			}
		],
		architectureHighlights: [
			'Five modular Unity C# game systems: audio, menu navigation, save/load persistence, and cutscene/dialogue sequencing.',
			'Level progression and item collection mechanics decoupled from level scenes via explicit state management.'
		],
		developmentProcess:
			'Iterative Unity milestones pairing systems programming with art and level-design collaboration.',
		challengesAndLessons: [
			'Trusting teammates with creative ownership while keeping core engine state clean made shipping on schedule possible.'
		],
		statusBreakdown: {
			implemented: [
				'Five core Unity C# game systems (audio, menu navigation, save/load, cutscene/dialogue, and item/level state).'
			],
			historical: ['Academic release completed in May 2024.']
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
