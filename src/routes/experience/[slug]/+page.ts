import { error } from '@sveltejs/kit';
import { experiences, getExperienceBySlug } from '$lib/data/experience';
import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	experiences
		.filter((entry) => entry.hasDetailRecord === true)
		.map((entry) => ({ slug: entry.slug }));

export function load({ params }) {
	const experience = getExperienceBySlug(params.slug);

	if (!experience || experience.hasDetailRecord !== true) {
		error(404, 'Experience record not found');
	}

	return {
		experience
	};
}
