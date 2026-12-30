import { expect, test } from '@playwright/test';

test.describe('Google Analytics & Consent Mode v2', () => {
	test('initializes Consent Mode v2 denied by default with zero CSP errors and tracks events', async ({
		page
	}) => {
		const cspViolations: string[] = [];
		page.on('console', (msg) => {
			if (msg.type() === 'error' && msg.text().toLowerCase().includes('content security policy')) {
				cspViolations.push(msg.text());
			}
		});

		await page.goto('/');

		const banner = page.locator('#cookie-consent');
		await expect(banner).toBeVisible();

		const initialDataLayer = await page.evaluate(() => {
			const dl = (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? [];
			return dl.map((entry) =>
				entry && typeof entry === 'object' && 'length' in entry
					? Array.from(entry as ArrayLike<unknown>)
					: entry
			);
		});

		expect(initialDataLayer).toContainEqual([
			'consent',
			'default',
			expect.objectContaining({
				ad_storage: 'denied',
				ad_user_data: 'denied',
				ad_personalization: 'denied',
				analytics_storage: 'denied'
			})
		]);

		// Accept analytics cookies
		await banner.getByRole('button', { name: 'Accept' }).click();
		await expect(banner).toBeHidden();

		const savedConsent = await page.evaluate(() =>
			JSON.parse(window.localStorage.getItem('cookie-consent') ?? 'null')
		);
		expect(savedConsent).toMatchObject({ v: 1, analytics: true, ads: false });

		const afterAcceptEvents = await page.evaluate(() => {
			const dl = (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? [];
			return dl.map((entry) =>
				entry && typeof entry === 'object' && 'length' in entry
					? Array.from(entry as ArrayLike<unknown>)
					: entry
			);
		});

		expect(afterAcceptEvents).toContainEqual([
			'consent',
			'update',
			{
				ad_storage: 'denied',
				ad_user_data: 'denied',
				ad_personalization: 'denied',
				analytics_storage: 'granted'
			}
		]);
		expect(afterAcceptEvents).toContainEqual({
			event: 'cookie_consent_update',
			consent_analytics: true,
			consent_ads: false
		});

		// Reloading restores consent immediately and keeps the banner hidden
		await page.reload();
		await expect(banner).toBeHidden();

		const reloadedDataLayer = await page.evaluate(() => {
			const dl = (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? [];
			return dl.map((entry) =>
				entry && typeof entry === 'object' && 'length' in entry
					? Array.from(entry as ArrayLike<unknown>)
					: entry
			);
		});
		expect(reloadedDataLayer).toContainEqual([
			'consent',
			'update',
			expect.objectContaining({ analytics_storage: 'granted' })
		]);

		// Reopen via footer button and close with Escape
		await page.getByRole('button', { name: 'Cookie preferences' }).click();
		await expect(banner).toBeVisible();
		await expect(page.locator('#cookie-consent-options')).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(banner).toBeHidden();

		// Navigate to /projects/ and filter category to verify custom events
		await page.goto('/projects/');
		await page.getByRole('button', { name: 'Game Dev' }).click();

		const projectEvents = await page.evaluate(
			() => (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? []
		);
		expect(projectEvents).toContainEqual(
			expect.objectContaining({
				event: 'filter_projects',
				placement: 'projects_archive',
				project_category: 'Game Dev'
			})
		);

		expect(cspViolations).toEqual([]);
	});
});
