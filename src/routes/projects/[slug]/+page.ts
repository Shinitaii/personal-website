import { error } from '@sveltejs/kit';
import { getProjectBySlug, getVisibleProjects } from '$lib/data/projects';

export function load({ params }) {
	const project = getProjectBySlug(params.slug);

	if (!project || project.hasCaseStudy !== true) {
		error(404, 'Project not found');
	}

	const visibleWithCaseStudy = getVisibleProjects().filter((item) => item.hasCaseStudy === true);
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
