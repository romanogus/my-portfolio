<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ProjectItem from '#lib/components/ui/ProjectItem.svelte';
	import { projects } from '#lib/data/projects.ts';

	const featuredProjects = projects.filter((project) => project.featured);
</script>

<section id="projects" aria-labelledby="projects-heading" class="scroll-mt-24">
	<div class="mb-6 flex flex-wrap items-baseline justify-between gap-4">
		<h2 id="projects-heading" class="text-ink text-xl font-semibold tracking-tight sm:text-2xl">
			Personal Projects
		</h2>
		<a
			href={resolve('/projects')}
			class="text-ink-muted hover:text-accent group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium transition-colors"
		>
			<span>View all projects</span>
			<ArrowRight
				class="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
				aria-hidden="true"
			/>
		</a>
	</div>

	<p class="text-ink-muted mb-6 max-w-[65ch] text-sm leading-6">
		Side projects, experiments, and game development work I'm building and documenting here.
	</p>

	<div>
		{#each featuredProjects as project (project.slug)}
			<ProjectItem {project} placement="home_featured" />
		{/each}
	</div>
</section>
