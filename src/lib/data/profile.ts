export const profile = {
	name: 'Richmond Glenn Viloria',
	shortName: 'R. G. Viloria',
	handle: 'Shinitaii',
	roleTitle: 'AI-Native Product Engineer',
	siteUrl: 'https://rgviloria.vercel.app',
	location: 'Metro Manila, Philippines',
	headline: {
		lead: 'Product engineering with',
		emphasis: 'deliberate judgment',
		tail: '— built for systems that have to hold up.'
	},
	heroLead:
		'I design, architect, and ship end-to-end software products across web, mobile, desktop, and backend infrastructure—using AI tools as leverage while owning requirements, trade-offs, and verification.',
	intro: {
		eyebrow: 'Positioning',
		title: 'AI fluency, not AI dependency.',
		paragraphs: [
			'AI coding tools and agent workflows compress implementation time, which raises the value of engineering judgment. My job is not to accept generated output at face value, but to define requirements clearly, set architectural constraints, and verify that every part of the system holds up under real use.',
			'Across Utilitool, FarmRPG Quest Tracker, and Daymark, I take full ownership of product direction, system boundaries, and reliability—from monthly utility billing and multi-chain resource simulation to structured desktop task architecture.'
		]
	},
	approach: [
		{
			index: '01',
			title: 'Product Ownership & Problem Framing',
			description:
				'Start from concrete operational or workflow friction. Define requirements, explicit scope boundaries, and what belongs in the current release versus what should be deferred.'
		},
		{
			index: '02',
			title: 'Systems Architecture & Trade-offs',
			description:
				'Design data models, API boundaries, isolation rules, and failure handling intentionally. Record consequential choices in architecture decision records so systems stay coherent as they evolve.'
		},
		{
			index: '03',
			title: 'Deliberate AI Orchestration',
			description:
				'Direct agent harnesses, subagents, and project-specific instructions and skills within clear review boundaries, keeping consequential product and technical decisions human-owned.'
		},
		{
			index: '04',
			title: 'Verification & Engineering Discipline',
			description:
				'Treat TDD, contract tests, E2E suites, accessibility checks, and production-readiness rehearsals as core engineering work rather than a post-hoc cleanup step.'
		}
	],
	capabilities: [
		{
			domain: 'Product & Full-Stack Systems',
			summary:
				'End-to-end delivery from API and desktop backend design to accessible web and mobile interfaces.',
			contexts:
				'SvelteKit, Svelte 5, TypeScript, Next.js, Node.js, Express, Go, Rust, Tauri, Capacitor, Flutter'
		},
		{
			domain: 'AI-Native Workflows & Orchestration',
			summary:
				'Structured agent guidance, skill authoring, multi-agent task decomposition, vision OCR integration with privacy guardrails, and review gates.',
			contexts:
				'Agent harnesses, Claude Code, custom skills, Groq / Ollama Cloud vision APIs, privacy-conscious boundaries'
		},
		{
			domain: 'Cloud Infrastructure & DevOps',
			summary:
				'Serverless and containerized deployments, environment separation, CI/CD pipelines, edge caching, and staged backend migrations.',
			contexts:
				'Vercel, Cloudflare Pages, Cloud Run, Firebase Functions, AWS Lambda, Docker, GitHub Actions'
		},
		{
			domain: 'Data Modeling & Persistence',
			summary:
				'Schema design, Row Level Security, tenant isolation, query optimization, caching layers, and safe migrations with reconciliation checks.',
			contexts: 'PostgreSQL, SQLite, Firestore, Redis, sqlc, local-first storage'
		},
		{
			domain: 'Quality, Testing & Accessibility',
			summary:
				'Test-driven development, cross-browser E2E flows, accessibility audits targeting WCAG 2.2 AA, and performance profiling.',
			contexts:
				'Vitest, Playwright, Go integration suites, semantic HTML, WCAG 2.2 AA & reduced-motion QA'
		}
	],
	about: {
		experience: {
			company: 'ORTADEL Technologies Corporation',
			role: 'Software Developer Intern',
			period: 'Feb 18 – May 8, 2026',
			summary:
				'Extended an existing attendance-tracking prototype into a multi-tenant HRIS with automatic tenant-scoped persistence and dynamic role-based access control.',
			highlights: [
				'Architected JWT-derived tenant identity and AsyncLocalStorage request-context middleware enforcing automatic tenant-scoped queries in a base repository layer.',
				'Implemented dynamic RBAC infrastructure, multi-tenant superadmin workflows, and React AuthContext synchronization across a seven-intern cohort.'
			]
		},
		education: {
			institution: 'University of Makati',
			degree: 'B.S. in Computer Science — Application Development Elective Track',
			period: 'Class of 2026'
		},
		certification: {
			title: 'IT Specialist — Databases',
			issuer: 'Certiport, a Pearson VUE business',
			period: 'Dec 2025 – Dec 2030',
			proofUrl: 'https://www.credly.com/badges/e4ed66d1-86ac-4bfe-a85d-5826ba121da9/public_url'
		}
	},
	contact: {
		eyebrow: 'Contact',
		heading: 'Let’s build something deliberate.',
		lead: 'Open to software and product engineering roles, technical collaborations, and thoughtful product work. Email is the fastest way to reach me.',
		email: 'rg.viloria@proton.me',
		github: {
			label: 'GitHub',
			handle: '@Shinitaii',
			url: 'https://github.com/Shinitaii'
		},
		linkedin: {
			label: 'LinkedIn',
			handle: 'in/rgviloria',
			url: 'https://linkedin.com/in/rgviloria'
		},
		sourceUrl: 'https://github.com/Shinitaii/personal-website'
	}
};
