import { describe, expect, it } from 'vitest';
import { experiences, getExperienceBySlug, getVisibleExperiences } from './experience';
import { profile } from './profile';

describe('professional experience record model and ORTADEL baseline', () => {
	it('exposes GameOps Inc. as an incoming homepage-only entry ahead of ORTADEL', () => {
		const visible = getVisibleExperiences();
		expect(visible.map((entry) => entry.slug)).toEqual(['gameops-inc', 'ortadel-technologies']);

		const gameops = getExperienceBySlug('gameops-inc');
		expect(gameops).toBeDefined();
		expect(gameops?.organization).toBe('GameOps Inc.');
		expect(gameops?.role).toBe('Quality Assurance & LiveOps Specialist');
		expect(gameops?.statusLabel).toBe('Selected · Pending Onboarding');
		expect(gameops?.periodLabel).toBe('Incoming / Pending Start');
		expect(gameops?.startDate).toBeUndefined();
		expect(gameops?.summary).toBeUndefined();
		expect(gameops?.hasDetailRecord).toBe(false);
		expect(gameops?.implementations).toEqual([]);

		const ortadel = getExperienceBySlug('ortadel-technologies');
		expect(ortadel).toBeDefined();
		expect(ortadel?.organization).toBe('ORTADEL Technologies Corporation');
		expect(ortadel?.role).toBe('Software Developer Intern');
		expect(ortadel?.periodLabel).toBe('Feb – May 2026');
		expect(ortadel?.renderedHours).toBe(490);
		expect(ortadel?.teamContext).toBe('Seven-intern cohort');
		expect(ortadel?.hasDetailRecord).toBe(true);

		expect(getExperienceBySlug('nonexistent-company')).toBeUndefined();
	});

	it('groups individual implementations into broad areas and separates collaborative and team work', () => {
		const ortadel = getExperienceBySlug('ortadel-technologies');
		expect(ortadel).toBeDefined();
		if (!ortadel) return;

		expect(ortadel.overview.length).toBeGreaterThan(40);
		expect(ortadel.implementations.length).toBe(4);
		expect(ortadel.implementations.map((group) => group.area)).toEqual([
			'Backend Development',
			'Authentication & Access Control',
			'Frontend Development',
			'Development & Integration'
		]);
		for (const group of ortadel.implementations) {
			expect(group.items.length).toBeGreaterThanOrEqual(2);
		}
		expect(ortadel.collaborativeWork.length).toBeGreaterThanOrEqual(1);
		expect(ortadel.teamDevelopment.length).toBeGreaterThanOrEqual(1);
	});

	it('excludes proprietary implementation details, unverified claims, and markdown delimiters', () => {
		const serializedExperience = JSON.stringify(experiences);
		const serializedProfile = JSON.stringify(profile);

		expect(serializedExperience).not.toMatch(/mongodb|nosql/i);
		expect(serializedExperience).not.toMatch(
			/AsyncLocalStorage|Base Repository|repository pattern|activeCompanyId|AuthContext|payslip|forced company|company switching/i
		);
		expect(serializedExperience).not.toMatch(/three concurrent clients/i);
		expect(serializedProfile).not.toMatch(/three concurrent clients/i);
		expect(serializedExperience).not.toMatch(/security breach|prevented a breach/i);
		expect(serializedExperience).not.toMatch(/cross-request leakage|data exposure/i);
		expect(serializedExperience).not.toMatch(/`|\$/);
		expect(serializedProfile).not.toMatch(/`|\$/);

		expect(profile.about.experience.summary).toMatch(/attendance/i);
		expect(profile.about.experience.summary).toMatch(/multi-tenant HRIS/i);
	});
});
