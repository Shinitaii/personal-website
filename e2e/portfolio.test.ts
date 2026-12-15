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

	test('navigates cleanly to Utilitool, FarmRPG, and Daymark case studies and preserves browser back navigation', async ({
		page
	}) => {
		await page.goto('/');

		await page.locator('a[href="/projects/utilitool"]').first().click();
		await expect(page).toHaveURL(/\/projects\/utilitool$/);
		await expect(page.locator('h1')).toHaveText('Utilitool');
		await expect(page.locator('#status')).toContainText('Implemented Today');
		await expect(page.locator('#status')).toContainText('In Progress / Planned');

		await page.goBack();
		await expect(page).toHaveURL(/\/$/);

		await page.locator('a[href="/projects/farmrpg-quest-tracker"]').first().click();
		await expect(page).toHaveURL(/\/projects\/farmrpg-quest-tracker$/);
		await expect(page.locator('h1')).toHaveText('FarmRPG Quest Tracker');
		await expect(page.locator('#status')).toContainText('Craftworks');

		await page.goBack();
		await expect(page).toHaveURL(/\/$/);

		// Daymark is featured on the homepage without a public case study route
		await expect(page.locator('#projects')).toContainText('Daymark');
		await expect(page.locator('#projects')).toContainText('Dec 2026 - Present');
		await expect(page.locator('a[href="/projects/daymark"]')).toHaveCount(0);
	});

	test('redirects legacy /projects/quest-wall slug to /projects/farmrpg-quest-tracker', async ({
		page
	}) => {
		await page.goto('/projects/quest-wall');
		await expect(page).toHaveURL(/\/projects\/farmrpg-quest-tracker$/);
		await expect(page.locator('h1')).toHaveText('FarmRPG Quest Tracker');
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

	test('prefers-reduced-motion keeps revealed content visible immediately', async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' });
		await page.goto('/');
		await page.locator('#contact').scrollIntoViewIfNeeded();
		await expect(page.locator('#contact [data-reveal]').first()).toHaveCSS('opacity', '1');
	});
});
