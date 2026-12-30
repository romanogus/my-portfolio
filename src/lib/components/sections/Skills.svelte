<script lang="ts">
	import { certifications, education, languages, skillGroups } from '#lib/data/skills.ts';
</script>

<section id="skills" aria-labelledby="skills-heading" class="scroll-mt-24 space-y-12">
	<div>
		<h2 id="skills-heading" class="text-ink mb-6 text-xl font-semibold tracking-tight sm:text-2xl">
			Skills &amp; Tooling
		</h2>

		<dl class="divide-hairline divide-y">
			{#each skillGroups as group (group.category)}
				<div class="grid gap-2 py-4 first:pt-0 sm:grid-cols-[200px_1fr] sm:gap-6">
					<dt class="text-ink text-sm font-medium">{group.category}</dt>
					<dd class="flex flex-wrap gap-1.5">
						{#each group.items as item (item)}
							<span
								class="bg-surface text-ink-body border-hairline rounded-md border px-2.5 py-0.5 text-xs font-medium"
							>
								{item}
							</span>
						{/each}
					</dd>
				</div>
			{/each}
		</dl>
	</div>

	<div class="grid gap-8 sm:grid-cols-2">
		<div class="space-y-4">
			<h3 class="text-ink text-base font-semibold tracking-tight">Education</h3>
			{#each education as item (item.degree)}
				<div class="space-y-1">
					<p class="text-ink text-sm font-medium">{item.degree}</p>
					<p class="text-ink-body text-sm">{item.institution}</p>
					<p class="text-ink-muted text-xs tabular-nums">
						<time>{item.period}</time> · {item.location}
					</p>
				</div>
			{/each}

			<div class="pt-2">
				<h4 class="text-ink mb-2 text-sm font-semibold">Languages</h4>
				<ul class="text-ink-body flex flex-wrap gap-x-5 gap-y-1 text-sm">
					{#each languages as lang (lang.name)}
						<li>
							<span class="text-ink font-medium">{lang.name}</span>
							<span class="text-ink-muted"> ({lang.level})</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<div class="space-y-4">
			<h3 class="text-ink text-base font-semibold tracking-tight">Certifications</h3>
			<ul class="space-y-3">
				{#each certifications as cert (cert.name)}
					<li class="space-y-0.5">
						<p class="text-ink text-sm font-medium">{cert.name}</p>
						<p class="text-ink-muted text-xs tabular-nums">
							{cert.issuer} · {cert.meta}
						</p>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
