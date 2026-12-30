<script lang="ts">
	interface Props {
		slug: string;
	}

	let { slug }: Props = $props();
</script>

{#if slug === 'castle-stand'}
	<section aria-labelledby="showcase-heading" class="space-y-4">
		<h2 id="showcase-heading" class="text-ink text-lg font-semibold tracking-tight sm:text-xl">
			Visual Showcase
		</h2>
		<div class="grid gap-4 sm:grid-cols-3">
			<figure class="bg-surface border-hairline flex flex-col overflow-hidden rounded-xl border">
				<div class="bg-canvas/60 aspect-[9/16] overflow-hidden">
					<enhanced:img
						src="#lib/assets/images/projects/castle-stand-art.png?w=480;720"
						sizes="(min-width: 640px) 260px, 90vw"
						alt="Castle Stand key artwork featuring the King with bow, castle towers, frost bell, cannon, and invading goblins"
						fetchpriority="high"
						class="h-full w-full object-cover"
					/>
				</div>
				<figcaption class="border-hairline text-ink-muted border-t px-3.5 py-2.5 text-xs">
					Key artwork — King, Archer &amp; Cannon towers, and Frost Bell
				</figcaption>
			</figure>

			<figure class="bg-surface border-hairline flex flex-col overflow-hidden rounded-xl border">
				<div class="bg-canvas/60 aspect-[9/16] overflow-hidden">
					<enhanced:img
						src="#lib/assets/images/projects/castle-stand-battle.png?w=480;720"
						sizes="(min-width: 640px) 260px, 90vw"
						alt="Castle Stand battlefield showing the King before the castle keep on terraced terrain with painted grass, wildflowers, stone walls, and gold tower pads"
						loading="lazy"
						class="h-full w-full object-cover"
					/>
				</div>
				<figcaption class="border-hairline text-ink-muted border-t px-3.5 py-2.5 text-xs">
					Terraced battlefield — castle keep, painted terrain shader, and build pads
				</figcaption>
			</figure>

			<figure class="bg-surface border-hairline flex flex-col overflow-hidden rounded-xl border">
				<div class="bg-canvas/60 aspect-[9/16] overflow-hidden">
					<enhanced:img
						src="#lib/assets/images/projects/castle-stand-aim.png?w=480;720"
						sizes="(min-width: 640px) 260px, 90vw"
						alt="Castle Stand live wave combat with the King fighting advancing Walkers and cliff-climbing scouts alongside the current mobile HUD"
						loading="lazy"
						class="h-full w-full object-cover object-top"
					/>
				</div>
				<figcaption class="border-hairline text-ink-muted border-t px-3.5 py-2.5 text-xs">
					Live wave combat — King melee/bow action, cliff climbers, and current HUD
				</figcaption>
			</figure>
		</div>
	</section>
{/if}
