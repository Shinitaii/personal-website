import { error } from '@sveltejs/kit';
import { experiences, getExperienceBySlug } from '$lib/data/experience';
import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	experiences.filter((entry) => entry.hasCaseStudy === true).map((entry) => ({ slug: entry.slug }));

export function load({ params }) {
	const experience = getExperienceBySlug(params.slug);

	if (!experience || experience.hasCaseStudy !== true) {
		error(404, 'Experience case study not found');
	}

	return {
		experience
	};
}
