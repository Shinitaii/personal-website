import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
	getFeaturedProjects,
	getProjectBySlug,
	getSecondaryProjects,
	getVisibleProjects,
	projects
} from './projects';
import { profile } from './profile';

describe('portfolio projects accuracy and completeness', () => {
	it('features Utilitool, FarmRPG Quest Tracker, and Daymark in exact order', () => {
		const featuredSlugs = getFeaturedProjects().map((p) => p.slug);
		expect(featuredSlugs).toEqual(['utilitool', 'farmrpg-quest-tracker', 'daymark']);
	});

	it('publishes exactly the five audited case studies and keeps Daymark homepage-only', () => {
		const publishedCaseStudySlugs = getVisibleProjects()
			.filter((p) => p.hasCaseStudy === true)
			.map((p) => p.slug);
		expect(publishedCaseStudySlugs).toEqual([
			'utilitool',
			'farmrpg-quest-tracker',
			'moldify',
			'deck',
			'through-the-woods'
		]);

		const daymark = getProjectBySlug('daymark');
		expect(daymark).toBeDefined();
		expect(daymark?.startPeriod).toBe('2026-12-01');
		expect(daymark?.hasCaseStudy).toBe(false);
		expect(daymark?.statusLabel).toBe('Active · In Development');
		expect(daymark?.platform).toBe('Desktop');
		expect(daymark?.githubUrl).toBeUndefined();
		expect(daymark?.liveUrl).toBeUndefined();
		expect(daymark?.aiWorkflow).toBeUndefined();
		expect(JSON.stringify(daymark?.statusBreakdown.planned)).toMatch(/subtasks/i);
	});

	it('preserves FarmRPG Quest Tracker exact title and Utilitool staging distinction', () => {
		const farmrpg = getProjectBySlug('farmrpg-quest-tracker');
		expect(farmrpg?.title).toBe('FarmRPG Quest Tracker');
		expect(farmrpg?.statusLabel).toBe('Live · Active Development');

		const utilitool = getProjectBySlug('utilitool');
		expect(utilitool?.statusLabel).toBe('Active · Staging Migration');
	});

	it('keeps hidden projects out of visible listings', () => {
		const visibleSlugs = getVisibleProjects().map((p) => p.slug);
		expect(visibleSlugs).not.toContain('listajuan');
		expect(projects.some((p) => p.slug === 'listajuan' && p.visible === false)).toBe(true);
	});

	it('excludes retracted metrics, internal milestone IDs, and unparsed markdown delimiters', () => {
		const serializedProjects = JSON.stringify(projects);
		const serializedProfile = JSON.stringify(profile);
		expect(serializedProjects).not.toMatch(/80%/i);
		expect(serializedProfile).not.toMatch(/80%/i);
		expect(serializedProjects).not.toMatch(/`|\$/);
		expect(serializedProfile).not.toMatch(/`|\$/);
		expect(serializedProjects).not.toMatch(/\bM9\b|\bM10\b|\bM11\b|v0\.5\.4\.1/);
		expect(serializedProjects).not.toMatch(
			/Arthur|Artugue|Faith Gabrielle|Gamboa|Karl Manuel|Diata/i
		);
		expect(serializedProfile).not.toMatch(
			/Arthur|Artugue|Faith Gabrielle|Gamboa|Karl Manuel|Diata/i
		);
		expect(serializedProjects).not.toMatch(/discrepancy|contradictory|40\/41/i);
		expect(serializedProjects).not.toMatch(/graphql|fetch-questlines/i);

		for (const project of projects) {
			for (const visual of project.visuals ?? []) {
				const diskPath = path.resolve('static', visual.src.replace(/^\//, ''));
				expect(fs.existsSync(diskPath), `Missing visual asset: ${diskPath}`).toBe(true);
				expect(visual.alt.length).toBeGreaterThan(15);
				expect(visual.caption.length).toBeGreaterThan(15);
			}
		}

		const deck = getProjectBySlug('deck');
		expect(deck).toBeDefined();
		expect(JSON.stringify(deck)).not.toMatch(/30%/i);
	});

	it('qualifies Moldify evaluation honestly (CNN metrics vs synthetic overfitting)', () => {
		const moldify = getProjectBySlug('moldify');
		expect(moldify).toBeDefined();
		const text = JSON.stringify(moldify);
		expect(text).toContain('93.33%');
		expect(text.toLowerCase()).toContain('synthetic-data overfitting');
	});

	it('ensures every visible project has progressive-disclosure layers and explicit status separation', () => {
		const visible = getVisibleProjects();
		expect(visible.length).toBe(6);
		expect(getSecondaryProjects().length).toBe(3);

		for (const project of visible) {
			expect(project.summary.length).toBeGreaterThan(20);
			expect(project.whyBuilt.length).toBeGreaterThan(15);
			expect(project.definingFeatures.length).toBeGreaterThanOrEqual(2);
			expect(project.overview.length).toBeGreaterThan(40);
			expect(project.originStory.length).toBeGreaterThan(40);
			expect(project.problemIdentification.length).toBeGreaterThan(40);
			expect(project.productEvolution.length).toBeGreaterThan(40);
			expect(project.decisionsAndTradeoffs.length).toBeGreaterThanOrEqual(1);
			expect(project.architectureHighlights.length).toBeGreaterThanOrEqual(2);
			expect(project.developmentProcess.length).toBeGreaterThan(30);
			expect(project.challengesAndLessons.length).toBeGreaterThanOrEqual(1);
			expect(project.statusBreakdown.implemented.length).toBeGreaterThanOrEqual(1);
		}
	});

	it('preserves verified contact details', () => {
		expect(profile.contact.email).toBe('rg.viloria@proton.me');
		expect(profile.contact.github.url).toBe('https://github.com/Shinitaii');
		expect(profile.contact.linkedin.url).toBe('https://linkedin.com/in/rgviloria');
	});
});
