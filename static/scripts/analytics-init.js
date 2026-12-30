(function () {
	if (typeof window === 'undefined' || window.__portfolioAnalyticsInit) return;
	window.__portfolioAnalyticsInit = true;

	var scriptEl = document.currentScript;
	var gtmId = scriptEl ? scriptEl.getAttribute('data-gtm-id') || '' : '';
	var gaId = scriptEl ? scriptEl.getAttribute('data-ga-id') || '' : '';

	window.dataLayer = window.dataLayer || [];

	// Local on purpose: exposing window.gtag when GTM is active would double-send events.
	function gtag() {
		window.dataLayer.push(arguments);
	}

	// Google Consent Mode v2: deny by default before any Google tag loads.
	gtag('consent', 'default', {
		ad_storage: 'denied',
		ad_user_data: 'denied',
		ad_personalization: 'denied',
		analytics_storage: 'denied',
		functionality_storage: 'granted',
		security_storage: 'granted',
		wait_for_update: 500
	});
	gtag('set', 'ads_data_redaction', true);
	gtag('set', 'url_passthrough', true);

	try {
		var raw = window.localStorage.getItem('cookie-consent');
		var saved = raw ? JSON.parse(raw) : null;
		if (saved && saved.v === 1) {
			gtag('consent', 'update', {
				ad_storage: 'denied',
				ad_user_data: 'denied',
				ad_personalization: 'denied',
				analytics_storage: saved.analytics ? 'granted' : 'denied'
			});
		}
	} catch {
		// Ignore localStorage access errors in restricted browsing contexts.
	}

	if (gtmId) {
		window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
		var gtmScript = document.createElement('script');
		gtmScript.async = true;
		gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(gtmId);
		document.head.appendChild(gtmScript);
		return;
	}

	if (gaId) {
		window.gtag = gtag;
		gtag('js', new Date());
		gtag('config', gaId);
		var gaScript = document.createElement('script');
		gaScript.async = true;
		gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
		document.head.appendChild(gaScript);
	}
})();
