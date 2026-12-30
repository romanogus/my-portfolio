export interface ConsentChoice {
	analytics: boolean;
}

export const CONSENT_STORAGE_KEY = 'cookie-consent';
export const DEFAULT_GTM_ID = 'GTM-PB8L84M8';
export const DEFAULT_GA_ID = 'G-X1LDSDEG7K';

type AnalyticsWindow = Window & {
	dataLayer?: unknown[];
	gtag?: (...args: unknown[]) => void;
};

let memoryChoice: ConsentChoice | null = null;
let openPreferencesHandler: ((opener: HTMLElement | null) => void) | null = null;

function getAnalyticsWindow(): AnalyticsWindow | null {
	if (typeof window === 'undefined') return null;
	const w = window as AnalyticsWindow;
	w.dataLayer = w.dataLayer || [];
	return w;
}

// gtag commands must be pushed as an Arguments object, not a plain array.
function pushGtagCommand(...args: unknown[]): void {
	void args;
	const w = getAnalyticsWindow();
	if (!w?.dataLayer) return;
	// eslint-disable-next-line prefer-rest-params
	w.dataLayer.push(arguments);
}

export function readConsentChoice(): ConsentChoice | null {
	if (typeof window !== 'undefined') {
		try {
			const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
			const saved = raw ? (JSON.parse(raw) as { v?: unknown; analytics?: unknown }) : null;
			if (saved?.v === 1) {
				return { analytics: Boolean(saved.analytics) };
			}
		} catch {
			// Fall back to in-memory choice if storage is unavailable.
		}
	}
	return memoryChoice;
}

export function applyConsentChoice(choice: ConsentChoice): void {
	memoryChoice = { analytics: choice.analytics };

	if (typeof window !== 'undefined') {
		try {
			window.localStorage.setItem(
				CONSENT_STORAGE_KEY,
				JSON.stringify({
					v: 1,
					analytics: choice.analytics,
					ads: false,
					ts: new Date().toISOString()
				})
			);
		} catch {
			// Ignore storage failures; in-memory choice still prevents re-prompting this session.
		}
	}

	pushGtagCommand('consent', 'update', {
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied',
		analytics_storage: choice.analytics ? 'granted' : 'denied'
	});

	const w = getAnalyticsWindow();
	w?.dataLayer?.push({
		event: 'cookie_consent_update',
		consent_analytics: choice.analytics,
		consent_ads: false
	});
}

export function resetMemoryConsentForTest(): void {
	memoryChoice = null;
}

export function registerCookiePreferencesHandler(
	handler: ((opener: HTMLElement | null) => void) | null
): void {
	openPreferencesHandler = handler;
}

export function openCookiePreferences(opener: HTMLElement | null = null): void {
	openPreferencesHandler?.(opener);
}

interface PortfolioEventParams {
	placement?: string;
	project_slug?: string;
	project_category?: string;
	section_id?: string;
	link_url?: string;
}

function trackEvent(eventName: string, params: PortfolioEventParams): void {
	const w = getAnalyticsWindow();
	if (!w?.dataLayer) return;

	// Explicitly clear optional keys so GTM's persistent Data Layer never carries stale values across events.
	const payload = {
		event: eventName,
		placement: params.placement ?? '',
		project_slug: params.project_slug ?? '',
		project_category: params.project_category ?? '',
		section_id: params.section_id ?? '',
		link_url: params.link_url ?? ''
	};

	w.dataLayer.push(payload);

	// Direct gtag.js fallback only (window.gtag is intentionally unset when GTM is active).
	if (typeof w.gtag === 'function') {
		w.gtag('event', eventName, {
			...params,
			transport_type: 'beacon'
		});
	}
}

export function trackLinkedInClick(placement: 'sidebar' | 'contact', linkUrl: string): void {
	trackEvent('click_linkedin', {
		placement,
		link_url: linkUrl
	});
}

export function trackGitHubClick(
	placement: 'sidebar' | 'contact' | 'home_featured' | 'projects_archive' | 'project_detail',
	linkUrl: string,
	projectSlug = ''
): void {
	trackEvent('click_github', {
		placement,
		project_slug: projectSlug,
		link_url: linkUrl
	});
}

export function trackProjectLiveClick(
	placement: 'home_featured' | 'projects_archive' | 'project_detail',
	projectSlug: string,
	linkUrl: string
): void {
	trackEvent('click_project_live', {
		placement,
		project_slug: projectSlug,
		link_url: linkUrl
	});
}

export function trackProjectSelect(
	placement: 'home_featured' | 'projects_archive' | 'adjacent_nav',
	projectSlug: string,
	projectCategory: string
): void {
	trackEvent('select_project', {
		placement,
		project_slug: projectSlug,
		project_category: projectCategory
	});
}

export function trackProjectFilter(
	projectCategory: string,
	placement: 'projects_archive' = 'projects_archive'
): void {
	trackEvent('filter_projects', {
		placement,
		project_category: projectCategory
	});
}

export function trackSectionNavigate(sectionId: string, placement: 'sidebar' | 'mobile_nav'): void {
	trackEvent('navigate_section', {
		placement,
		section_id: sectionId
	});
}
