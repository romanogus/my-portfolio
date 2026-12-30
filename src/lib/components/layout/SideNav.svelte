<script lang="ts">
	import MapPin from '@lucide/svelte/icons/map-pin';
	import { trackGitHubClick, trackLinkedInClick, trackSectionNavigate } from '#lib/analytics.ts';
	import { profile } from '#lib/data/profile.ts';

	export interface NavItem {
		readonly id: string;
		readonly label: string;
	}

	interface Props {
		navItems: readonly NavItem[];
		activeSection: string;
		onSelect: (id: string) => void;
	}

	let { navItems, activeSection, onSelect }: Props = $props();
</script>

<header
	class="flex flex-col gap-6 pt-10 pb-6 lg:sticky lg:top-0 lg:h-dvh lg:justify-between lg:py-20"
>
	<div class="flex flex-col gap-8 lg:gap-10">
		<div class="flex items-center gap-5 sm:gap-6 lg:flex-col lg:items-start lg:gap-5">
			<div class="shrink-0">
				<enhanced:img
					src="#lib/assets/images/profile.png?w=288;576"
					sizes="(min-width: 1024px) 120px, 88px"
					alt={profile.name}
					fetchpriority="high"
					draggable={false}
					class="ring-offset-canvas pointer-events-none aspect-square size-20 rounded-full object-cover ring-1 ring-slate-700/80 ring-offset-4 select-none sm:size-24 lg:size-28"
				/>
			</div>

			<div class="min-w-0 space-y-1">
				<h1 class="text-ink text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
					{profile.name}
				</h1>
				<p class="text-ink-body text-base font-normal sm:text-lg">{profile.role}</p>
				<p class="text-ink-muted inline-flex items-center gap-1.5 pt-1 text-sm">
					<MapPin class="text-accent size-3.5 shrink-0" aria-hidden="true" />
					<span>{profile.location}</span>
				</p>
			</div>
		</div>

		<nav aria-label="Primary" class="hidden lg:block">
			<ul class="flex flex-col items-start gap-0.5">
				{#each navItems as item (item.id)}
					<li>
						<a
							href="#{item.id}"
							aria-current={activeSection === item.id ? 'location' : undefined}
							onclick={() => {
								onSelect(item.id);
								trackSectionNavigate(item.id, 'sidebar');
							}}
							class="group inline-flex min-h-11 items-center gap-3 py-2 text-sm font-medium transition-colors {activeSection ===
							item.id
								? 'text-ink'
								: 'text-ink-muted hover:text-ink'}"
						>
							<span
								aria-hidden="true"
								class="h-px transition-all duration-200 {activeSection === item.id
									? 'bg-accent w-12'
									: 'w-6 bg-slate-600 group-hover:w-10 group-hover:bg-slate-400'}"
							></span>
							<span>{item.label}</span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>

	<div class="flex flex-wrap items-center gap-x-5 gap-y-2">
		<a
			href={profile.github}
			target="_blank"
			rel="external noreferrer"
			aria-label="GitHub profile"
			onclick={() => trackGitHubClick('sidebar', profile.github)}
			class="text-ink-muted hover:text-accent inline-flex min-h-11 items-center gap-2 text-sm transition-colors"
		>
			<svg class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path
					fill-rule="evenodd"
					clip-rule="evenodd"
					d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
				/>
			</svg>
			<span>GitHub</span>
		</a>

		<a
			href={profile.linkedin}
			target="_blank"
			rel="external noreferrer"
			aria-label="LinkedIn profile"
			onclick={() => trackLinkedInClick('sidebar', profile.linkedin)}
			class="text-ink-muted hover:text-accent inline-flex min-h-11 items-center gap-2 text-sm transition-colors"
		>
			<svg class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path
					d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z"
				/>
			</svg>
			<span>LinkedIn</span>
		</a>
	</div>
</header>
