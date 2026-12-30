<script lang="ts">
	import '@fontsource/inter/400.css';
	import '@fontsource/inter/500.css';
	import '@fontsource/inter/600.css';
	import '@fontsource/poppins/500.css';
	import '@fontsource/poppins/600.css';
	import '@fontsource/poppins/700.css';
	import '../app.css';
	import { DEFAULT_GA_ID, DEFAULT_GTM_ID } from '#lib/analytics.ts';
	import favicon from '#lib/assets/favicon.svg';
	import CookieConsent from '#lib/components/layout/CookieConsent.svelte';
	import { profile } from '#lib/data/profile.ts';

	let { children } = $props();

	const gtmId = import.meta.env.PUBLIC_GTM_ID || DEFAULT_GTM_ID;
	const gaId = import.meta.env.PUBLIC_GA_ID || DEFAULT_GA_ID;
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<meta name="theme-color" content="#0b1120" />
	<meta name="description" content={profile.summary} />
	<title>{profile.name} — {profile.role}</title>
	<script src="/scripts/analytics-init.js" data-gtm-id={gtmId} data-ga-id={gaId}></script>
</svelte:head>

{#if gtmId}
	<noscript>
		<iframe
			title="Google Tag Manager"
			src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`}
			height="0"
			width="0"
			class="hidden"
		></iframe>
	</noscript>
{/if}

<a
	href="#main-content"
	class="focus:bg-accent focus:text-canvas sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
>
	Skip to main content
</a>

<CookieConsent />

{@render children()}
