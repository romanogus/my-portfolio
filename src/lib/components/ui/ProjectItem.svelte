<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { trackGitHubClick, trackProjectLiveClick, trackProjectSelect } from '#lib/analytics.ts';
	import ProjectIcon from '#lib/components/ui/ProjectIcon.svelte';
	import type { ProjectEntry } from '#lib/data/projects.ts';

	interface Props {
		project: ProjectEntry;
		placement?: 'home_featured' | 'projects_archive';
	}

	let { project, placement = 'home_featured' }: Props = $props();
</script>

<article
	class="border-hairline group grid gap-4 border-b py-6 first:pt-0 last:border-b-0 sm:grid-cols-[1fr_auto] sm:gap-6"
>
	<div class="flex min-w-0 items-start gap-3.5">
		<a
			href={resolve('/projects/[slug]', { slug: project.slug })}
			tabindex="-1"
			aria-hidden="true"
			onclick={() => trackProjectSelect(placement, project.slug, project.category)}
			class="mt-0.5 shrink-0"
		>
			<ProjectIcon slug={project.slug} size="sm" />
		</a>

		<div class="min-w-0 space-y-2.5">
			<div class="flex flex-wrap items-center gap-x-3 gap-y-1">
				<h3 class="text-ink text-base font-semibold tracking-tight sm:text-lg">
					<a
						href={resolve('/projects/[slug]', { slug: project.slug })}
						onclick={() => trackProjectSelect(placement, project.slug, project.category)}
						class="hover:text-accent underline-offset-4 transition-colors hover:underline"
					>
						{project.title}
					</a>
				</h3>
				<span class="text-ink-muted text-xs font-medium">
					{project.category}
				</span>
				<span
					class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium {project.status ===
					'Live'
						? 'bg-accent/10 text-accent-soft'
						: 'bg-surface text-ink-muted border-hairline border'}"
				>
					<span
						aria-hidden="true"
						class="size-1.5 rounded-full {project.status === 'Live' ? 'bg-accent' : 'bg-slate-400'}"
					></span>
					{project.status}
				</span>
			</div>

			<p class="text-ink-body max-w-[65ch] text-sm leading-6 sm:text-[15px]">
				{project.summary}
			</p>

			<ul aria-label="Project stack" class="flex flex-wrap gap-1.5 pt-1">
				{#each project.stack.slice(0, 5) as tech (tech)}
					<li
						class="bg-surface text-ink-muted border-hairline rounded-md border px-2 py-0.5 text-xs font-medium"
					>
						{tech}
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="flex items-center justify-between gap-4 pl-13.5 sm:flex-col sm:items-end sm:pl-0">
		<time class="text-ink-muted text-xs font-medium tabular-nums">{project.year}</time>

		<div class="flex items-center gap-3">
			<a
				href={resolve('/projects/[slug]', { slug: project.slug })}
				onclick={() => trackProjectSelect(placement, project.slug, project.category)}
				class="text-accent hover:text-accent-soft group/link inline-flex min-h-11 items-center gap-1 text-sm font-medium transition-colors"
			>
				<span>Details</span>
				<ArrowRight
					class="size-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5"
					aria-hidden="true"
				/>
			</a>
			{#if project.liveUrl}
				<a
					href={project.liveUrl}
					target="_blank"
					rel="external noreferrer"
					onclick={() => trackProjectLiveClick(placement, project.slug, project.liveUrl!)}
					class="text-ink-muted hover:text-accent inline-flex min-h-11 items-center gap-1 text-sm font-medium underline-offset-4 transition-colors hover:underline"
				>
					<span>Visit</span>
					<ArrowUpRight class="size-3.5" aria-hidden="true" />
				</a>
			{/if}
			{#if project.repoUrl}
				<a
					href={project.repoUrl}
					target="_blank"
					rel="external noreferrer"
					onclick={() => trackGitHubClick(placement, project.repoUrl!, project.slug)}
					class="text-ink-muted hover:text-accent inline-flex min-h-11 items-center gap-1 text-sm font-medium underline-offset-4 transition-colors hover:underline"
				>
					<span>Source</span>
					<ArrowUpRight class="size-3.5" aria-hidden="true" />
				</a>
			{/if}
		</div>
	</div>
</article>
