<script lang="ts">
	import { profile } from '#lib/data/profile.ts';

	const year = new Date().getFullYear();
</script>

<footer
	class="border-hairline text-ink-muted mt-20 flex flex-wrap items-center justify-between gap-4 border-t pt-8 text-xs lg:mt-24"
>
	<p>&copy; {year} {profile.name}</p>
	<p>Built with SvelteKit &amp; Tailwind CSS</p>
</footer>
