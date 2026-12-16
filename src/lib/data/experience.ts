export type ExperienceDecisionRecord = {
	title: string;
	context: string;
	decision: string;
	tradeoff: string;
};

export type ExperienceContributionScope = {
	independent: string[];
	collaborative?: string[];
	teamDeliverables?: string[];
};

export type ExperienceOutcomesAndEvidence = {
	verifiedOutcomes: string[];
	scopeBoundaries: string[];
};

export type ExperienceDiagramType = 'ortadel-multitenant';

export type ExperienceEntry = {
	slug: string;
	organization: string;
	role: string;
	tagline: string;
	startDate: string;
	endDate?: string;
	periodLabel: string;
	renderedHours?: number;
	teamContext: string;
	projectScope: string;
	statusLabel: string;
	visible?: boolean;
	hasCaseStudy?: boolean;
	noindex?: boolean;
	diagramType: ExperienceDiagramType;
	tags: string[];
	sortYear: number;
	sortRank: number;
	summary: string;
	highlights: string[];
	overview: string;
	organizationAndProblem: string;
	roleAndResponsibilities: string;
	contributions: ExperienceContributionScope;
	architectureHighlights: string[];
	decisionsAndTradeoffs: ExperienceDecisionRecord[];
	collaborationAndDelivery: string;
	challengesAndLessons: string[];
	outcomesAndEvidence: ExperienceOutcomesAndEvidence;
};

const rawExperiences: ExperienceEntry[] = [
	{
		slug: 'ortadel-technologies',
		organization: 'ORTADEL Technologies Corporation',
		role: 'Software Developer Intern',
		tagline:
			'Extending an attendance-tracking prototype into a multi-tenant HRIS with automatic tenant isolation and dynamic RBAC',
		startDate: '2026-02-18',
		endDate: '2026-05-08',
		periodLabel: 'Feb 18 – May 8, 2026',
		renderedHours: 490,
		teamContext: 'Seven-intern cohort',
		projectScope: 'Attendance Tracker to Multi-Tenant HRIS',
		statusLabel: 'Internship · Completed',
		visible: true,
		hasCaseStudy: true,
		diagramType: 'ortadel-multitenant',
		tags: ['Node.js', 'Express', 'React', 'TypeScript', 'Docker', 'JWT', 'NoSQL'],
		sortYear: 2026,
		sortRank: 1,
		summary:
			'Extended an existing attendance-tracking prototype into a multi-tenant HRIS across a 490-hour internship, focusing on tenant-context propagation, repository-layer query isolation, and dynamic role-based access control.',
		highlights: [
			'Architected JWT-derived tenant identity and AsyncLocalStorage request-context middleware enforcing automatic tenant-scoped queries in a base repository layer.',
			'Implemented dynamic RBAC infrastructure, multi-tenant superadmin administration workflows, and React AuthContext synchronization across a seven-intern cohort.'
		],
		overview:
			'During a 490-hour software development internship at ORTADEL Technologies Corporation, I worked within a seven-intern cohort to extend an existing single-tenant attendance-tracking prototype into a multi-tenant Human Resource Information System (HRIS). My primary engineering focus was designing and implementing the backend multi-tenancy foundation: converting relational data assumptions into a document-oriented NoSQL architecture, enforcing automatic tenant-scoped queries through a base repository and AsyncLocalStorage request context, building dynamic RBAC and superadmin workflows, and synchronizing tenant state with the React frontend.',
		organizationAndProblem:
			'The starting point was an existing attendance-tracking prototype designed without multi-tenant isolation or generalized HRIS access control. Expanding it into a multi-tenant HRIS introduced core architectural risks: manually passing tenant identifiers into every controller and query is error-prone, static role checks do not scale across distinct tenant configurations, and multiple interns building concurrent modules needed a predictable persistence and local-development baseline so feature work would not fragment the codebase.',
		roleAndResponsibilities:
			'As a Software Developer Intern on a seven-intern team, I took primary responsibility for the shared multi-tenant backend infrastructure, data-access abstraction, authentication and authorization plumbing, and frontend auth-context synchronization. I also collaborated with teammates to integrate independently developed HRIS modules into the tenant-scoped architecture and maintained Docker-based backend hot-reload configuration for smoother local iteration.',
		contributions: {
			independent: [
				'Converted relational data models into a document-oriented NoSQL schema suited for multi-tenant HRIS workflows.',
				'Designed and implemented a base repository abstraction and refactored data-access paths to follow the repository pattern.',
				'Built the multi-tenant request-context architecture using JWT-derived active tenant identity and Node.js AsyncLocalStorage middleware.',
				'Enforced automatic tenant-scoped query filtering at the repository layer so domain queries inherit active tenant boundaries by default.',
				'Implemented dynamic Role-Based Access Control (RBAC) infrastructure and multi-tenant superadmin administration workflows.',
				'Integrated tenant-aware authentication state into the React frontend and synchronized AuthContext behavior across session and tenant transitions.',
				'Diagnosed and resolved AsyncLocalStorage tenant-context middleware race conditions to keep per-request tenant propagation deterministic.',
				'Configured Docker backend hot-reload tooling to speed up local development feedback loops.'
			],
			collaborative: [
				'Integrated team-developed payslip functionality into the tenant-scoped repository and middleware architecture so payroll views respected active tenant boundaries.'
			],
			teamDeliverables: [
				'Coordinated within a seven-intern cohort delivering the broader multi-tenant HRIS modules built on top of the shared backend and frontend foundation.'
			]
		},
		architectureHighlights: [
			'Request-scoped tenant propagation: Express middleware extracts the active tenant identity from verified JWT claims and binds it to an AsyncLocalStorage context for the lifetime of each HTTP request.',
			'Repository-layer isolation: A shared Base Repository reads the active AsyncLocalStorage tenant context and automatically applies tenant scoping to document-oriented NoSQL queries rather than relying on manual per-endpoint filtering.',
			'Dynamic RBAC and superadmin governance: Role permissions are evaluated dynamically against tenant-scoped policies, with dedicated superadmin workflows for cross-tenant administration.',
			'Frontend state synchronization: React AuthContext stays aligned with active JWT tenant identity and role permissions across login, refresh, and tenant-context transitions.'
		],
		decisionsAndTradeoffs: [
			{
				title: 'Base repository with automatic AsyncLocalStorage tenant scoping',
				context:
					'Requiring every controller and service method to manually thread a tenant ID into every database call creates repetitive boilerplate and increases the chance of accidental unscoped queries as a seven-person team adds modules.',
				decision:
					'Bind the JWT-derived tenant identity in Express middleware via Node.js AsyncLocalStorage and enforce tenant filtering automatically inside a shared Base Repository.',
				tradeoff:
					'Centralizes tenant isolation and simplifies feature-module code, at the cost of requiring disciplined async context propagation and careful middleware ordering so context is never lost across callbacks.'
			},
			{
				title: 'Relational-to-document NoSQL schema conversion with repository abstraction',
				context:
					'Extending a prototype into a broader HRIS required adapting earlier relational assumptions to a document-oriented NoSQL database while keeping feature modules decoupled from raw persistence details.',
				decision:
					'Convert the data model to document-oriented structures and place all persistence behind repository-pattern classes inheriting from the Base Repository.',
				tradeoff:
					'Added upfront refactoring effort across existing data paths, but gave the cohort a consistent interface for tenant-scoped queries and future schema evolution.'
			},
			{
				title: 'Dynamic RBAC paired with explicit superadmin administration workflows',
				context:
					'Hardcoded role checks could not cleanly accommodate tenant-level administrative boundaries alongside platform-level superadmin operations.',
				decision:
					'Implement dynamic RBAC policy evaluation for tenant users while isolating multi-tenant superadmin administration into explicit, clearly separated workflows.',
				tradeoff:
					'Increased authorization complexity compared to static role checks, while keeping privilege boundaries explicit and maintainable.'
			},
			{
				title: 'Deterministic middleware ordering to fix tenant-context race conditions',
				context:
					'Under overlapping asynchronous operations, subtle middleware ordering and async-boundary issues caused inconsistent tenant-context propagation during request handling.',
				decision:
					'Traced the Express middleware lifecycle and AsyncLocalStorage store boundaries, tightening context initialization and synchronization with React AuthContext.',
				tradeoff:
					'Required auditing middleware execution order across routes, yielding predictable per-request tenant scoping without ad-hoc controller workarounds.'
			}
		],
		collaborationAndDelivery:
			'Work was delivered across a seven-intern cohort over 490 rendered hours from February 18 to May 8, 2026. Because multiple interns developed HRIS modules in parallel, my focus on shared infrastructure—the base repository, tenant-context middleware, dynamic RBAC, and Docker backend hot-reload—directly supported team integration. A concrete example was integrating team-developed payslip functionality into the tenant-scoped architecture so it operated consistently alongside the rest of the HRIS.',
		challengesAndLessons: [
			'Debugging AsyncLocalStorage middleware race conditions reinforced that implicit request context is only reliable when middleware ordering and async handoffs are strictly verified end to end.',
			'Enforcing tenant scoping inside a shared base repository scales far better across a multi-developer team than relying on every route handler to remember manual tenant filters.',
			'Aligning backend JWT tenant state with React AuthContext early prevents subtle UI-to-API desynchronization when switching or refreshing authenticated sessions.'
		],
		outcomesAndEvidence: {
			verifiedOutcomes: [
				'Completed the 490-hour Software Developer Internship at ORTADEL Technologies Corporation (February 18 – May 8, 2026) with formal completion sign-off.',
				'Delivered the multi-tenant backend foundation—NoSQL schema conversion, Base Repository pattern, JWT and AsyncLocalStorage tenant-context middleware, dynamic RBAC, superadmin workflows, React AuthContext sync, and Docker hot-reload—and integrated team-developed payslip functionality into the tenant-scoped architecture.'
			],
			scopeBoundaries: [
				'This case study describes general engineering patterns and sanitized architecture only; proprietary business workflows, internal schemas, source code, and company artifacts are intentionally excluded.',
				'Production deployment, live client rollout, quantitative business impact, formal leadership ratings, and supervisor-scored technical competencies are not claimed here because they are outside independently verified public scope.'
			]
		}
	}
];

export const experiences: ExperienceEntry[] = [...rawExperiences].sort((left, right) => {
	if (left.sortYear !== right.sortYear) {
		return right.sortYear - left.sortYear;
	}
	return right.sortRank - left.sortRank;
});

export function getVisibleExperiences(): ExperienceEntry[] {
	return experiences.filter((entry) => entry.visible !== false);
}

export function getExperienceBySlug(slug: string): ExperienceEntry | undefined {
	return experiences.find((entry) => entry.slug === slug);
}
