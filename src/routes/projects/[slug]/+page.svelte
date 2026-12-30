<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { trackGitHubClick, trackProjectLiveClick, trackProjectSelect } from '#lib/analytics.ts';
	import Footer from '#lib/components/layout/Footer.svelte';
	import ProjectIcon from '#lib/components/ui/ProjectIcon.svelte';
	import ProjectMedia from '#lib/components/ui/ProjectMedia.svelte';
	import { profile } from '#lib/data/profile.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.project.title} — {profile.name}</title>
	<meta name="description" content={data.project.summary} />
</svelte:head>

<div class="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:py-24">
	<main id="main-content" tabindex="-1" class="space-y-12 focus:outline-none">
		<div class="flex flex-wrap items-center justify-between gap-4">
			<a
				href={resolve('/projects')}
				class="text-ink-muted hover:text-accent inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-colors"
			>
				<ArrowLeft class="size-4" aria-hidden="true" />
				<span>All projects</span>
			</a>

			<a
				href={resolve('/')}
				class="text-ink-muted hover:text-ink inline-flex min-h-11 items-center text-sm transition-colors"
			>
				Portfolio home
			</a>
		</div>

		<header class="border-hairline space-y-6 border-b pb-8">
			<div class="flex items-start gap-4">
				<ProjectIcon slug={data.project.slug} size="lg" />
				<div class="min-w-0 space-y-1.5">
					<div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
						<h1 class="text-ink text-2xl font-semibold tracking-tight sm:text-4xl">
							{data.project.title}
						</h1>
						<span
							class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium {data
								.project.status === 'Live'
								? 'bg-accent/10 text-accent-soft'
								: 'bg-surface text-ink-muted border-hairline border'}"
						>
							<span
								aria-hidden="true"
								class="size-1.5 rounded-full {data.project.status === 'Live'
									? 'bg-accent'
									: 'bg-slate-400'}"
							></span>
							{data.project.status}
						</span>
					</div>
					<p class="text-ink-body max-w-[65ch] text-base leading-7 sm:text-lg">
						{data.project.tagline}
					</p>
				</div>
			</div>

			<dl class="grid gap-4 pt-2 sm:grid-cols-3">
				<div>
					<dt class="text-ink-muted text-xs font-medium">Role</dt>
					<dd class="text-ink mt-1 text-sm font-medium">{data.project.role}</dd>
				</div>
				<div>
					<dt class="text-ink-muted text-xs font-medium">Platform</dt>
					<dd class="text-ink mt-1 text-sm font-medium">{data.project.platform}</dd>
				</div>
				<div>
					<dt class="text-ink-muted text-xs font-medium">Timeline</dt>
					<dd class="text-ink mt-1 text-sm font-medium tabular-nums">
						<time>{data.project.year}</time> · {data.project.category}
					</dd>
				</div>
			</dl>

			{#if data.project.liveUrl || data.project.repoUrl}
				<div class="flex flex-wrap items-center gap-3 pt-1">
					{#if data.project.liveUrl}
						<a
							href={data.project.liveUrl}
							target="_blank"
							rel="external noreferrer"
							onclick={() =>
								trackProjectLiveClick('project_detail', data.project.slug, data.project.liveUrl!)}
							class="bg-accent text-canvas hover:bg-accent-soft inline-flex min-h-11 items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors"
						>
							<span>Open live project</span>
							<ArrowUpRight class="size-4" aria-hidden="true" />
						</a>
					{/if}
					{#if data.project.repoUrl}
						<a
							href={data.project.repoUrl}
							target="_blank"
							rel="external noreferrer"
							onclick={() =>
								trackGitHubClick('project_detail', data.project.repoUrl!, data.project.slug)}
							class="bg-surface text-ink border-hairline inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:border-slate-600"
						>
							<span>View source on GitHub</span>
							<ArrowUpRight class="size-4" aria-hidden="true" />
						</a>
					{/if}
				</div>
			{/if}
		</header>

		<ProjectMedia slug={data.project.slug} />

		<section aria-labelledby="overview-heading" class="space-y-4">
			<h2 id="overview-heading" class="text-ink text-lg font-semibold tracking-tight sm:text-xl">
				Overview
			</h2>
			<div class="text-ink-body max-w-[65ch] space-y-4 text-base leading-7">
				{#each data.project.overview as paragraph (paragraph)}
					<p>{paragraph}</p>
				{/each}
			</div>
		</section>

		{#each data.project.sections as section (section.heading)}
			<section class="space-y-4">
				<h2 class="text-ink text-lg font-semibold tracking-tight sm:text-xl">{section.heading}</h2>
				<ul class="text-ink-body max-w-[68ch] space-y-3 text-sm leading-7 sm:text-[15px]">
					{#each section.points as point (point)}
						<li class="relative pl-4">
							<span
								aria-hidden="true"
								class="bg-accent/70 absolute top-[12px] left-0 size-1.5 rounded-full"
							></span>
							{point}
						</li>
					{/each}
				</ul>
			</section>
		{/each}

		<section aria-labelledby="stack-heading" class="space-y-3">
			<h2 id="stack-heading" class="text-ink text-lg font-semibold tracking-tight sm:text-xl">
				Technology &amp; Tooling
			</h2>
			<ul class="flex flex-wrap gap-2">
				{#each data.project.stack as tech (tech)}
					<li
						class="bg-surface text-ink-body border-hairline rounded-md border px-2.5 py-1 text-xs font-medium"
					>
						{tech}
					</li>
				{/each}
			</ul>
		</section>

		{#if data.project.nextMilestone}
			<section
				aria-labelledby="status-heading"
				class="border-hairline bg-surface/60 space-y-2 rounded-xl border p-5"
			>
				<h2 id="status-heading" class="text-ink text-sm font-semibold">What's Next</h2>
				<p class="text-ink-body max-w-[65ch] text-sm leading-6">{data.project.nextMilestone}</p>
			</section>
		{/if}

		<nav
			aria-label="Adjacent projects"
			class="border-hairline grid gap-4 border-t pt-8 sm:grid-cols-2"
		>
			<div>
				{#if data.prevProject}
					<a
						href={resolve('/projects/[slug]', { slug: data.prevProject.slug })}
						onclick={() =>
							trackProjectSelect(
								'adjacent_nav',
								data.prevProject!.slug,
								data.prevProject!.category
							)}
						class="group inline-flex min-h-11 flex-col items-start gap-1 text-left"
					>
						<span class="text-ink-muted inline-flex items-center gap-1.5 text-xs">
							<ArrowLeft class="size-3.5" aria-hidden="true" />
							Previous project
						</span>
						<span class="text-ink group-hover:text-accent text-sm font-medium transition-colors">
							{data.prevProject.title}
						</span>
					</a>
				{/if}
			</div>

			<div class="sm:text-right">
				{#if data.nextProject}
					<a
						href={resolve('/projects/[slug]', { slug: data.nextProject.slug })}
						onclick={() =>
							trackProjectSelect(
								'adjacent_nav',
								data.nextProject!.slug,
								data.nextProject!.category
							)}
						class="group inline-flex min-h-11 flex-col items-start gap-1 sm:items-end"
					>
						<span class="text-ink-muted inline-flex items-center gap-1.5 text-xs">
							Next project
							<ArrowRight class="size-3.5" aria-hidden="true" />
						</span>
						<span class="text-ink group-hover:text-accent text-sm font-medium transition-colors">
							{data.nextProject.title}
						</span>
					</a>
				{/if}
			</div>
		</nav>
	</main>

	<Footer />
</div>
