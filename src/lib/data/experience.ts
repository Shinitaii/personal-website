export type ImplementationGroup = {
	area: string;
	items: string[];
};

export type ExperienceVisual = {
	src: string;
	alt: string;
	caption: string;
};

export type ExperienceEntry = {
	slug: string;
	organization: string;
	role: string;
	startDate?: string;
	endDate?: string;
	periodLabel: string;
	renderedHours?: number;
	teamContext?: string;
	statusLabel: string;
	visible?: boolean;
	hasDetailRecord?: boolean;
	sortYear: number;
	sortRank: number;
	summary?: string;
	overview: string;
	implementations: ImplementationGroup[];
	collaborativeWork: string[];
	teamDevelopment: string[];
	visuals?: ExperienceVisual[];
};

const rawExperiences: ExperienceEntry[] = [
	{
		slug: 'ortadel-technologies',
		organization: 'ORTADEL Technologies Corporation',
		role: 'Software Developer Intern',
		startDate: '2026-02-18',
		endDate: '2026-05-08',
		periodLabel: 'Feb – May 2026',
		renderedHours: 490,
		teamContext: 'Seven-intern cohort',
		statusLabel: 'Internship · Completed',
		visible: true,
		hasDetailRecord: true,
		sortYear: 2026,
		sortRank: 1,
		summary:
			'Contributed to extending an existing attendance-tracking prototype into a multi-tenant Human Resource Information System (HRIS), focusing on backend infrastructure, access control, and frontend integration.',
		overview:
			'Completed a 490-hour software development internship at ORTADEL Technologies Corporation as part of a seven-intern cohort. The team worked on extending an existing attendance-tracking prototype into a multi-tenant Human Resource Information System (HRIS), where my individual work focused on shared backend infrastructure, authentication and access control, and frontend integration.',
		implementations: [
			{
				area: 'Backend Development',
				items: [
					'Developed backend components and data-management functionality for the HRIS.',
					'Contributed to shared backend infrastructure supporting multiple organizations.'
				]
			},
			{
				area: 'Authentication & Access Control',
				items: [
					'Implemented authentication and organization-aware access handling.',
					'Developed role and permission management functionality.'
				]
			},
			{
				area: 'Frontend Development',
				items: [
					'Developed administrative interfaces and frontend functionality.',
					'Integrated authentication and access-control features into the React application.'
				]
			},
			{
				area: 'Development & Integration',
				items: [
					'Configured Docker-based development tooling.',
					'Contributed to debugging and integration activities.',
					'Collaborated with teammates to integrate newly developed HRIS functionality.'
				]
			}
		],
		collaborativeWork: [
			'Collaborated with teammates to integrate newly developed HRIS modules into the shared application.'
		],
		teamDevelopment: ['Broader HRIS features were developed across the seven-intern cohort.'],
		visuals: [
			{
				src: '/images/experience/ortadel-certificate.webp',
				alt: 'Certificate of Completion for Richmond Glenn M. Viloria at ORTADEL Technologies Corporation, with the company seal and supervisor signature redacted.',
				caption:
					'Certificate of Completion issued May 14, 2026 for 490 training hours (February 18 to May 8, 2026). The company seal and supervisor signature are covered for privacy.'
			}
		]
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
