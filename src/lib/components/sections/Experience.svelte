<script lang="ts">
	import ExperienceItem from '#lib/components/ui/ExperienceItem.svelte';
	import { experienceCompanies } from '#lib/data/experience.ts';
</script>

<section id="experience" aria-labelledby="experience-heading" class="scroll-mt-24">
	<h2
		id="experience-heading"
		class="text-ink mb-8 text-xl font-semibold tracking-tight sm:text-2xl"
	>
		Experience
	</h2>
	<ol class="space-y-12">
		{#each experienceCompanies as company (company.company)}
			<li>
				<ExperienceItem {company} />
			</li>
		{/each}
	</ol>
</section>
