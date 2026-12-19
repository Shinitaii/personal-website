import { expect, test } from '@playwright/test';

test.describe('Portfolio redesign end-to-end verification', () => {
	test('homepage renders editorial hierarchy, progressive sections, and verified contact actions', async ({
		page
	}) => {
		await page.goto('/');

		const h1 = page.locator('h1');
		await expect(h1).toBeVisible();
		await expect(h1).toContainText('deliberate judgment');

		await expect(page.locator('.skip-link')).toHaveAttribute('href', '#main-content');

		await expect(page.locator('#projects')).toBeVisible();
		await expect(page.locator('#approach')).toBeVisible();
		await expect(page.locator('#capabilities')).toBeVisible();
		await expect(page.locator('#about')).toBeVisible();
		await expect(page.locator('#contact')).toBeVisible();

		// Ensure no graduation portrait or retracted claims appear anywhere on the page
		await expect(page.locator('img[src*="pic.jpg"]')).toHaveCount(0);
		const bodyText = await page.locator('body').innerText();
		expect(bodyText).not.toContain('80%');
		expect(bodyText).not.toContain('30%');
		expect(bodyText).not.toContain('ListaJuan');

		// Primary email mailto & secondary links
		await expect(page.locator('a[href="mailto:rg.viloria@proton.me"]')).toBeVisible();
		await expect(page.locator('a[href="https://github.com/Shinitaii"]').first()).toBeVisible();
		await expect(page.locator('a[href="https://linkedin.com/in/rgviloria"]')).toBeVisible();
	});

	test('copy email button announces confirmation and updates UI', async ({ page, context }) => {
		await context.grantPermissions(['clipboard-read', 'clipboard-write']);
		await page.goto('/');

		const copyBtn = page.getByRole('button', { name: /copy email/i });
		await copyBtn.scrollIntoViewIfNeeded();
		await copyBtn.click();

		await expect(page.getByRole('button', { name: /email copied/i })).toBeVisible();
		await expect(page.locator('#contact [role="status"]')).toContainText('rg.viloria@proton.me');
	});

	test('back to top button appears after scroll and returns to top', async ({ page }) => {
		await page.goto('/');

		const upBtn = page.getByRole('button', { name: 'Back to top' });
		await expect(upBtn).toBeHidden();

		await page.evaluate(() => window.scrollTo(0, 900));
		await expect(upBtn).toBeVisible();

		await upBtn.click();
		await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(20);
	});

	test('publishes all five audited case studies and keeps Daymark homepage-only', async ({
		page
	}) => {
		await page.goto('/');

		await expect(page.locator('#projects')).toContainText('Daymark');
		await expect(page.locator('#projects')).toContainText('Dec 2026 - Present');
		await expect(page.locator('a[href="/projects/daymark"]')).toHaveCount(0);

		for (const [slug, expectedHeading] of [
			['utilitool', 'Utilitool'],
			['farmrpg-quest-tracker', 'FarmRPG Quest Tracker'],
			['moldify', 'Moldify'],
			['deck', 'Deck — Study Smarter, Plan Better'],
			['through-the-woods', 'Through the Woods']
		] as const) {
			await page.locator(`a[href="/projects/${slug}"]`).first().click();
			await expect(page).toHaveURL(new RegExp(`/projects/${slug}$`));
			await expect(page.locator('h1')).toHaveText(expectedHeading);
			await expect(page.locator('#status')).toContainText('Implemented Today');
			const images = page.locator('#visuals img');
			const imgCount = await images.count();
			for (let i = 0; i < imgCount; i++) {
				await images.nth(i).scrollIntoViewIfNeeded();
				await expect
					.poll(() => images.nth(i).evaluate((el) => (el as HTMLImageElement).naturalWidth))
					.toBeGreaterThan(0);
			}
			await page.goBack();
			await expect(page).toHaveURL(/\/$/);
		}

		// Legacy quest-wall slug redirects cleanly
		await page.goto('/projects/quest-wall');
		await expect(page).toHaveURL(/\/projects\/farmrpg-quest-tracker$/);
		await expect(page.locator('h1')).toHaveText('FarmRPG Quest Tracker');

		// Top Previous / Next case-study navigation works in project order
		const topProjectNav = page.locator('main nav[aria-label="Project navigation"]').first();
		await expect(topProjectNav).toBeVisible();
		await expect(topProjectNav.locator('a[href="/projects/utilitool"]')).toBeVisible();
		await expect(topProjectNav.locator('a[href="/projects/moldify"]')).toBeVisible();

		// First project (utilitool) has Next only
		await topProjectNav.locator('a[href="/projects/utilitool"]').click();
		await expect(page).toHaveURL(/\/projects\/utilitool$/);
		await expect(page.locator('main nav[aria-label="Project navigation"] a')).toHaveCount(1);
		await expect(
			page.locator(
				'main nav[aria-label="Project navigation"] a[href="/projects/farmrpg-quest-tracker"]'
			)
		).toBeVisible();

		// Daymark route returns 404
		const daymarkResponse = await page.goto('/projects/daymark');
		expect(daymarkResponse?.status()).toBe(404);
	});

	test('navigates from About section to ORTADEL experience record and enforces 404 on unknown slugs', async ({
		page
	}) => {
		await page.goto('/');

		const aboutSection = page.locator('#about');
		await expect(aboutSection.locator('h3').nth(0)).toHaveText(
			'Quality Assurance & LiveOps Specialist'
		);
		await expect(aboutSection).toContainText('GameOps Inc.');
		await expect(aboutSection).toContainText('Selected · Pending Onboarding');
		await expect(aboutSection).toContainText('Incoming / Pending Start');
		await expect(aboutSection.locator('a[href="/experience/gameops-inc"]')).toHaveCount(0);

		await expect(aboutSection.locator('h3').nth(1)).toHaveText('Software Developer Intern');
		await expect(aboutSection).toContainText('ORTADEL Technologies Corporation');
		await expect(aboutSection).not.toContainText('three concurrent clients');

		await aboutSection.locator('a[href="/experience/ortadel-technologies"]').first().click();
		await expect(page).toHaveURL(/\/experience\/ortadel-technologies$/);
		await expect(page.locator('h1')).toHaveText('Software Developer Intern');

		// Primary nav highlights About on /experience/*
		await expect(
			page.locator('header nav[aria-label="Primary"] a[href="/#about"]')
		).toHaveAttribute('aria-current', 'location');

		// Experience record is implementation-focused (no architecture diagram)
		await expect(page.locator('main svg[viewBox="0 0 640 200"]')).toHaveCount(0);

		// Experience detail pages use noindex, follow while preserving canonical URL
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			'href',
			'https://rgviloria.vercel.app/experience/ortadel-technologies'
		);

		// Overview and Implementations sections exist; Completion section removed
		await expect(page.locator('#overview')).toBeVisible();
		await expect(page.locator('#implementations')).toBeVisible();
		await expect(page.locator('#completion')).toHaveCount(0);

		// Sitemap excludes experience detail URLs and FarmRPG, while keeping indexable pages
		const sitemapResponse = await page.request.get('/sitemap.xml');
		expect(sitemapResponse.status()).toBe(200);
		const sitemapXml = await sitemapResponse.text();
		expect(sitemapXml).not.toContain('/experience/');
		expect(sitemapXml).not.toContain('/projects/farmrpg-quest-tracker');
		expect(sitemapXml).toContain('/projects/utilitool');

		// Mobile viewport has zero horizontal overflow on experience record
		await page.setViewportSize({ width: 375, height: 812 });
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		);
		expect(overflow).toBeLessThanOrEqual(0);

		// Homepage-only incoming experience and unknown experience slug both return 404
		const gameopsResponse = await page.goto('/experience/gameops-inc');
		expect(gameopsResponse?.status()).toBe(404);

		const missingResponse = await page.goto('/experience/nonexistent-company');
		expect(missingResponse?.status()).toBe(404);
	});

	test('mobile viewport has zero horizontal overflow and accessible mobile menu', async ({
		page
	}) => {
		await page.setViewportSize({ width: 375, height: 812 });
		await page.goto('/');

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		);
		expect(overflow).toBeLessThanOrEqual(0);

		const toggle = page.locator('button[aria-controls="mobile-nav"]');
		await expect(toggle).toBeVisible();
		await expect(toggle).toHaveAttribute('aria-label', 'Open navigation menu');
		await toggle.click();

		const mobileNav = page.locator('#mobile-nav');
		await expect(mobileNav).toBeVisible();
		await expect(toggle).toHaveAttribute('aria-expanded', 'true');
		await expect(toggle).toHaveAttribute('aria-label', 'Close navigation menu');

		await page.keyboard.press('Escape');
		await expect(mobileNav).toBeHidden();
		await expect(toggle).toHaveAttribute('aria-expanded', 'false');
	});

	test('scroll-triggered reveal animates bidirectionally on scroll down and scroll back up', async ({
		page
	}) => {
		await page.goto('/');
		const approachReveal = page.locator('#approach [data-reveal]').first();

		// Scroll down into #approach -> becomes visible
		await page.locator('#approach').scrollIntoViewIfNeeded();
		await expect(approachReveal).toHaveAttribute('data-reveal', 'visible');

		// Scroll past #approach down to #contact -> exits above viewport (hidden-top)
		await page.locator('#contact').scrollIntoViewIfNeeded();
		await expect(approachReveal).toHaveAttribute('data-reveal', 'hidden-top');

		// Scroll back up to #approach -> re-enters from above and becomes visible again
		await page.locator('#approach').scrollIntoViewIfNeeded();
		await expect(approachReveal).toHaveAttribute('data-reveal', 'visible');
	});

	test('prefers-reduced-motion keeps revealed content visible immediately', async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.goto('/');
		await page.locator('#contact').scrollIntoViewIfNeeded();
		await expect(page.locator('#contact [data-reveal]').first()).toHaveCSS('opacity', '1');
	});
});
