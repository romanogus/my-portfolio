<script lang="ts">
	import type { ExperienceCompany } from '#lib/data/experience.ts';

	interface Props {
		company: ExperienceCompany;
	}

	let { company }: Props = $props();
</script>

<article class="space-y-6">
	<header
		class="border-hairline flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-3"
	>
		<div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
			<h3 class="text-ink text-lg font-semibold tracking-tight">{company.company}</h3>
			{#if company.client}
				<span class="text-ink-muted text-sm">· Client: {company.client}</span>
			{/if}
		</div>
		<p class="text-ink-muted text-sm font-normal tabular-nums">
			<time>{company.period}</time>
			<span aria-hidden="true" class="mx-1.5 text-slate-600">·</span>
			<span>{company.location}</span>
		</p>
	</header>

	<ol class="border-hairline relative ml-1.5 space-y-9 border-l pl-6 sm:pl-7">
		{#each company.roles as role (role.title)}
			<li class="relative">
				<span
					aria-hidden="true"
					class="border-canvas absolute top-1.5 -left-[30px] size-3 rounded-full border-2 sm:-left-[34px] {role.current
						? 'bg-accent'
						: 'bg-slate-600'}"
				></span>

				<div class="space-y-3">
					<div
						class="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
					>
						<h4 class="text-ink text-base font-medium">
							{role.title}
							{#if role.subtitle}
								<span class="text-ink-muted text-sm font-normal">({role.subtitle})</span>
							{/if}
						</h4>
						<p class="text-ink-muted shrink-0 text-xs font-medium tracking-wide tabular-nums">
							<time>{role.period}</time>
						</p>
					</div>

					<ul class="text-ink-body max-w-[68ch] space-y-2 text-sm leading-6 sm:text-[15px]">
						{#each role.highlights as highlight (highlight)}
							<li class="relative pl-4">
								<span
									aria-hidden="true"
									class="absolute top-[11px] left-0 size-1 rounded-full bg-slate-500"
								></span>
								{highlight}
							</li>
						{/each}
					</ul>

					{#if role.stack.length > 0}
						<ul aria-label="Technologies used" class="flex flex-wrap gap-1.5 pt-1">
							{#each role.stack as tech (tech)}
								<li
									class="bg-surface text-ink-muted border-hairline rounded-md border px-2 py-0.5 text-xs font-medium"
								>
									{tech}
								</li>
							{/each}
						</ul>
					{/if}
				</div>
			</li>
		{/each}
	</ol>
</article>
