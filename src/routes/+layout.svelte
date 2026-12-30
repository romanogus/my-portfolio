<script lang="ts">
	import '@fontsource/inter/400.css';
	import '@fontsource/inter/500.css';
	import '@fontsource/inter/600.css';
	import '@fontsource/poppins/500.css';
	import '@fontsource/poppins/600.css';
	import '@fontsource/poppins/700.css';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { profile } from '#lib/data/profile.ts';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<meta name="theme-color" content="#0b1120" />
	<meta name="description" content={profile.summary} />
	<title>{profile.name} — {profile.role}</title>
</svelte:head>

<a
	href="#main-content"
	class="focus:bg-accent focus:text-canvas sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
>
	Skip to main content
</a>

{@render children()}
