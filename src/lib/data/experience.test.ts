import { describe, expect, it } from 'vitest';
import { experiences, getExperienceBySlug, getVisibleExperiences } from './experience';
import { profile } from './profile';

describe('professional experience data model and ORTADEL baseline', () => {
	it('exposes ORTADEL Technologies Corporation as a visible case study by slug', () => {
		const visible = getVisibleExperiences();
		expect(visible.map((entry) => entry.slug)).toEqual(['ortadel-technologies']);

		const ortadel = getExperienceBySlug('ortadel-technologies');
		expect(ortadel).toBeDefined();
		expect(ortadel?.organization).toBe('ORTADEL Technologies Corporation');
		expect(ortadel?.role).toBe('Software Developer Intern');
		expect(ortadel?.periodLabel).toBe('Feb 18 – May 8, 2026');
		expect(ortadel?.renderedHours).toBe(490);
		expect(ortadel?.hasCaseStudy).toBe(true);
		expect(ortadel?.diagramType).toBe('ortadel-multitenant');

		expect(getExperienceBySlug('nonexistent-company')).toBeUndefined();
	});

	it('populates all eight case-study sections and separates ownership clearly', () => {
		const ortadel = getExperienceBySlug('ortadel-technologies');
		expect(ortadel).toBeDefined();
		if (!ortadel) return;

		expect(ortadel.overview.length).toBeGreaterThan(40);
		expect(ortadel.organizationAndProblem.length).toBeGreaterThan(40);
		expect(ortadel.roleAndResponsibilities.length).toBeGreaterThan(40);
		expect(ortadel.contributions.independent.length).toBeGreaterThanOrEqual(4);
		expect(ortadel.contributions.collaborative?.length).toBeGreaterThanOrEqual(1);
		expect(ortadel.contributions.teamDeliverables?.length).toBeGreaterThanOrEqual(1);
		expect(ortadel.architectureHighlights.length).toBeGreaterThanOrEqual(3);
		expect(ortadel.decisionsAndTradeoffs.length).toBeGreaterThanOrEqual(3);
		expect(ortadel.collaborationAndDelivery.length).toBeGreaterThan(40);
		expect(ortadel.challengesAndLessons.length).toBeGreaterThanOrEqual(2);
		expect(ortadel.outcomesAndEvidence.verifiedOutcomes.length).toBeGreaterThanOrEqual(2);
		expect(ortadel.outcomesAndEvidence.scopeBoundaries.length).toBeGreaterThanOrEqual(2);
	});

	it('enforces evidence boundaries, confidentiality, and accurate phrasing', () => {
		const serializedExperience = JSON.stringify(experiences);
		const serializedProfile = JSON.stringify(profile);

		// Exclude unverified claims and unparsed markdown delimiters
		expect(serializedExperience).not.toMatch(/mongodb/i);
		expect(serializedExperience).not.toMatch(/three concurrent clients/i);
		expect(serializedProfile).not.toMatch(/three concurrent clients/i);
		expect(serializedExperience).not.toMatch(/security breach|prevented a breach/i);
		expect(serializedExperience).not.toMatch(/`|\$/);
		expect(serializedProfile).not.toMatch(/`|\$/);

		// Profile summary reflects extending an attendance-tracking prototype into a multi-tenant HRIS
		expect(profile.about.experience.summary).toMatch(/attendance/i);
		expect(profile.about.experience.summary).toMatch(/multi-tenant HRIS/i);

		// Verified stack excludes unverified MongoDB
		const ortadel = getExperienceBySlug('ortadel-technologies');
		expect(ortadel?.tags).toEqual(
			expect.arrayContaining(['Node.js', 'Express', 'React', 'TypeScript', 'Docker', 'JWT'])
		);
		expect(ortadel?.tags.join(' ')).not.toMatch(/mongodb/i);
	});
});
