import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
	CONSENT_STORAGE_KEY,
	applyConsentChoice,
	readConsentChoice,
	resetMemoryConsentForTest,
	trackGitHubClick,
	trackLinkedInClick,
	trackProjectFilter,
	trackProjectLiveClick,
	trackProjectSelect,
	trackSectionNavigate
} from './analytics.ts';

function createWindowMock() {
	const store = new Map<string, string>();
	const dataLayer: unknown[] = [];

	const windowMock = {
		dataLayer,
		localStorage: {
			getItem: (key: string) => store.get(key) ?? null,
			setItem: (key: string, value: string) => {
				store.set(key, value);
			},
			removeItem: (key: string) => {
				store.delete(key);
			},
			clear: () => {
				store.clear();
			}
		}
	};

	vi.stubGlobal('window', windowMock);
	return { store, dataLayer };
}

describe('analytics helpers', () => {
	beforeEach(() => {
		resetMemoryConsentForTest();
		vi.unstubAllGlobals();
	});

	it('persists consent choice and emits Google Consent Mode v2 update', () => {
		const { store, dataLayer } = createWindowMock();

		expect(readConsentChoice()).toBeNull();

		applyConsentChoice({ analytics: true });

		expect(readConsentChoice()).toEqual({ analytics: true });
		expect(JSON.parse(store.get(CONSENT_STORAGE_KEY) ?? '{}')).toMatchObject({
			v: 1,
			analytics: true,
			ads: false
		});

		const consentCommand = Array.from(dataLayer[0] as ArrayLike<unknown>);
		expect(consentCommand).toEqual([
			'consent',
			'update',
			{
				ad_storage: 'denied',
				ad_user_data: 'denied',
				ad_personalization: 'denied',
				analytics_storage: 'granted'
			}
		]);

		expect(dataLayer[1]).toEqual({
			event: 'cookie_consent_update',
			consent_analytics: true,
			consent_ads: false
		});
	});

	it('pushes structured portfolio events with explicit cleared parameters', () => {
		const { dataLayer } = createWindowMock();

		trackLinkedInClick('contact', 'https://www.linkedin.com/in/gustavoesromano');
		trackGitHubClick('project_detail', 'https://github.com/romanogus/my-portfolio', 'my-portfolio');
		trackProjectLiveClick('project_detail', 'my-portfolio', 'https://example.com');
		trackProjectSelect('home_featured', 'billy', 'Apps');
		trackProjectFilter('Game Dev');
		trackSectionNavigate('experience', 'sidebar');

		expect(dataLayer).toEqual([
			{
				event: 'click_linkedin',
				placement: 'contact',
				project_slug: '',
				project_category: '',
				section_id: '',
				link_url: 'https://www.linkedin.com/in/gustavoesromano'
			},
			{
				event: 'click_github',
				placement: 'project_detail',
				project_slug: 'my-portfolio',
				project_category: '',
				section_id: '',
				link_url: 'https://github.com/romanogus/my-portfolio'
			},
			{
				event: 'click_project_live',
				placement: 'project_detail',
				project_slug: 'my-portfolio',
				project_category: '',
				section_id: '',
				link_url: 'https://example.com'
			},
			{
				event: 'select_project',
				placement: 'home_featured',
				project_slug: 'billy',
				project_category: 'Apps',
				section_id: '',
				link_url: ''
			},
			{
				event: 'filter_projects',
				placement: 'projects_archive',
				project_slug: '',
				project_category: 'Game Dev',
				section_id: '',
				link_url: ''
			},
			{
				event: 'navigate_section',
				placement: 'sidebar',
				project_slug: '',
				project_category: '',
				section_id: 'experience',
				link_url: ''
			}
		]);
	});
});
