<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import { trackProjectFilter } from '#lib/analytics.ts';
	import Footer from '#lib/components/layout/Footer.svelte';
	import ProjectItem from '#lib/components/ui/ProjectItem.svelte';
	import { profile } from '#lib/data/profile.ts';
	import { projects, type ProjectCategory } from '#lib/data/projects.ts';

	const filters: readonly ('All' | ProjectCategory)[] = ['All', 'Apps', 'Game Dev', 'Web'];
	let selectedFilter = $state<'All' | ProjectCategory>('All');

	const visibleProjects = $derived(
		selectedFilter === 'All'
			? projects
			: projects.filter((project) => project.category === selectedFilter)
	);
</script>

<svelte:head>
	<title>Projects — {profile.name}</title>
</svelte:head>

<div class="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:py-24">
	<main id="main-content" tabindex="-1" class="focus:outline-none">
		<a
			href={resolve('/')}
			class="text-ink-muted hover:text-accent inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors"
		>
			<ArrowLeft class="size-4" aria-hidden="true" />
			<span>Back to portfolio</span>
		</a>

		<header class="mt-6 space-y-3">
			<h1 class="text-ink text-3xl font-semibold tracking-tight sm:text-4xl">Projects</h1>
			<p class="text-ink-body max-w-[65ch] text-base leading-7">
				Personal applications, game development experiments, and web builds—including Billy and
				Castle Stand. Select any project for architecture notes and visual previews.
			</p>
		</header>

		<div role="group" aria-label="Filter projects by category" class="mt-8 flex flex-wrap gap-2">
			{#each filters as filter (filter)}
				<button
					type="button"
					aria-pressed={selectedFilter === filter}
					onclick={() => {
						selectedFilter = filter;
						trackProjectFilter(filter);
					}}
					class="min-h-11 cursor-pointer rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors {selectedFilter ===
					filter
						? 'border-accent bg-accent/10 text-accent-soft'
						: 'border-hairline bg-surface text-ink-muted hover:text-ink hover:border-slate-600'}"
				>
					{filter}
				</button>
			{/each}
		</div>

		<div class="mt-10">
			{#if visibleProjects.length > 0}
				{#each visibleProjects as project (project.slug)}
					<ProjectItem {project} placement="projects_archive" />
				{/each}
			{:else}
				<p class="border-hairline text-ink-muted border-t pt-6 text-sm">
					No projects published in this category yet—more coming soon.
				</p>
			{/if}
		</div>
	</main>

	<Footer />
</div>
