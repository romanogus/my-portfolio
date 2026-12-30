<script lang="ts">
	import { openCookiePreferences } from '#lib/analytics.ts';
	import { profile } from '#lib/data/profile.ts';

	const year = new Date().getFullYear();
</script>

<footer
	class="border-hairline text-ink-muted mt-20 flex flex-wrap items-center justify-between gap-4 border-t pt-8 text-xs lg:mt-24"
>
	<p>&copy; {year} {profile.name}</p>
	<div class="flex flex-wrap items-center gap-x-4 gap-y-1">
		<button
			type="button"
			onclick={(event) => openCookiePreferences(event.currentTarget)}
			class="text-ink-muted hover:text-accent inline-flex min-h-11 cursor-pointer items-center underline-offset-4 transition-colors hover:underline"
		>
			Cookie preferences
		</button>
		<p>Built with SvelteKit &amp; Tailwind CSS</p>
	</div>
</footer>
