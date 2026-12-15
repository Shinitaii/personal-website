import { error, redirect } from '@sveltejs/kit';
import { getProjectBySlug, getVisibleProjects, projects } from '$lib/data/projects';
import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => [
	...projects
		.filter((project) => project.hasCaseStudy !== false)
		.map((project) => ({ slug: project.slug })),
	{ slug: 'quest-wall' }
];

export function load({ params }) {
	if (params.slug === 'quest-wall') {
		redirect(301, '/projects/farmrpg-quest-tracker');
	}

	const project = getProjectBySlug(params.slug);

	if (!project || project.hasCaseStudy === false) {
		error(404, 'Project not found');
	}

	const visibleWithCaseStudy = getVisibleProjects().filter((item) => item.hasCaseStudy !== false);
	const visibleIndex = visibleWithCaseStudy.findIndex((item) => item.slug === project.slug);
	const previousProject = visibleIndex > 0 ? visibleWithCaseStudy[visibleIndex - 1] : null;
	const nextProject =
		visibleIndex !== -1 && visibleIndex < visibleWithCaseStudy.length - 1
			? visibleWithCaseStudy[visibleIndex + 1]
			: null;

	return {
		project,
		previousProject,
		nextProject
	};
}
