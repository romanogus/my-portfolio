<script lang="ts">
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { trackGitHubClick, trackLinkedInClick } from '#lib/analytics.ts';
	import { profile } from '#lib/data/profile.ts';
</script>

<section id="contact" aria-labelledby="contact-heading" class="scroll-mt-24">
	<h2 id="contact-heading" class="text-ink mb-4 text-xl font-semibold tracking-tight sm:text-2xl">
		Get in touch
	</h2>
	<p class="text-ink-body mb-6 max-w-[60ch] text-base leading-7">
		Always happy to chat about software architecture, frontend systems, cloud/DevOps automation, AI
		engineering workflows, or personal projects. The best way to reach me is through LinkedIn or
		GitHub.
	</p>

	<div class="flex flex-wrap items-center gap-3">
		<a
			href={profile.linkedin}
			target="_blank"
			rel="external noreferrer"
			onclick={() => trackLinkedInClick('contact', profile.linkedin)}
			class="bg-accent text-canvas hover:bg-accent-soft inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors"
		>
			<span>Connect on LinkedIn</span>
			<ArrowUpRight class="size-4" aria-hidden="true" />
		</a>

		<a
			href={profile.github}
			target="_blank"
			rel="external noreferrer"
			onclick={() => trackGitHubClick('contact', profile.github)}
			class="bg-surface text-ink border-hairline inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:border-slate-600"
		>
			<span>View GitHub</span>
			<ArrowUpRight class="text-ink-muted size-4" aria-hidden="true" />
		</a>
	</div>
</section>
