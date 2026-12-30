<script lang="ts">
	import { page } from '$app/state';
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

	const routeProject = $derived(
		(page.data as { project?: { title: string; summary: string } }).project
	);
	const isProjectsArchive = $derived(page.url.pathname.startsWith('/projects') && !routeProject);
	const seoTitle = $derived(
		routeProject
			? `${routeProject.title} — ${profile.name}`
			: isProjectsArchive
				? `Projects — ${profile.name}`
				: `${profile.name} — ${profile.role}`
	);
	const seoDescription = $derived(
		routeProject
			? routeProject.summary
			: isProjectsArchive
				? 'Personal applications, game development experiments, and web builds by Gustavo Romano—including Billy and Castle Stand.'
				: profile.summary
	);
	const canonicalUrl = $derived(new URL(page.url.pathname, profile.siteUrl).toString());
	const ogImageUrl = `${profile.siteUrl}/og-image.png`;
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<link rel="canonical" href={canonicalUrl} />
	<meta name="theme-color" content="#0b1120" />
	<meta name="description" content={seoDescription} />
	<title>{seoTitle}</title>

	<meta property="og:type" content="website" />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:title" content={seoTitle} />
	<meta property="og:description" content={seoDescription} />
	<meta property="og:image" content={ogImageUrl} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={`${profile.name} — ${profile.role}`} />
	<meta property="og:site_name" content={profile.name} />
	<meta property="og:locale" content="en_US" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={seoTitle} />
	<meta name="twitter:description" content={seoDescription} />
	<meta name="twitter:image" content={ogImageUrl} />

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
