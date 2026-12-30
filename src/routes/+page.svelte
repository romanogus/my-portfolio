<script lang="ts">
	import { trackSectionNavigate } from '#lib/analytics.ts';
	import Footer from '#lib/components/layout/Footer.svelte';
	import SideNav from '#lib/components/layout/SideNav.svelte';
	import About from '#lib/components/sections/About.svelte';
	import Contact from '#lib/components/sections/Contact.svelte';
	import Experience from '#lib/components/sections/Experience.svelte';
	import Projects from '#lib/components/sections/Projects.svelte';
	import Skills from '#lib/components/sections/Skills.svelte';
	import { profile } from '#lib/data/profile.ts';

	const navItems = [
		{ id: 'about', label: 'About' },
		{ id: 'experience', label: 'Experience' },
		{ id: 'projects', label: 'Projects' },
		{ id: 'skills', label: 'Skills' },
		{ id: 'contact', label: 'Contact' }
	] as const;

	let activeSection = $state<string>('about');

	$effect(() => {
		const sections = navItems
			.map(({ id }) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);

		if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeSection = entry.target.id;
					}
				}
			},
			{
				rootMargin: '-20% 0px -60% 0px',
				threshold: 0
			}
		);

		for (const section of sections) {
			observer.observe(section);
		}

		const handleScroll = () => {
			if (window.scrollY < 48) {
				activeSection = navItems[0].id;
			} else if (
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 24
			) {
				activeSection = navItems[navItems.length - 1].id;
			}
		};

		window.addEventListener('scroll', handleScroll, { passive: true });

		return () => {
			observer.disconnect();
			window.removeEventListener('scroll', handleScroll);
		};
	});

	function selectSection(id: string) {
		activeSection = id;
	}
</script>

<svelte:head>
	<title>{profile.name} — {profile.role}</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
	<div class="lg:grid lg:grid-cols-[minmax(270px,340px)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
		<SideNav {navItems} {activeSection} onSelect={selectSection} />

		<div class="flex min-w-0 flex-col pb-16 lg:py-20">
			<nav
				aria-label="Section navigation"
				class="bg-canvas/90 border-hairline sticky top-0 z-20 -mx-6 mb-10 overflow-x-auto border-y px-4 py-1 backdrop-blur-md sm:-mx-10 sm:px-10 lg:hidden"
			>
				<ul class="flex items-center justify-between gap-0.5 sm:justify-start sm:gap-2">
					{#each navItems as item (item.id)}
						<li>
							<a
								href="#{item.id}"
								aria-current={activeSection === item.id ? 'location' : undefined}
								onclick={() => {
									selectSection(item.id);
									trackSectionNavigate(item.id, 'mobile_nav');
								}}
								class="inline-flex min-h-11 items-center rounded-md px-2 text-[13px] font-medium whitespace-nowrap transition-colors sm:px-3 sm:text-sm {activeSection ===
								item.id
									? 'text-accent'
									: 'text-ink-muted hover:text-ink'}"
							>
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
			</nav>

			<main id="main-content" tabindex="-1" class="space-y-20 focus:outline-none lg:space-y-24">
				<About />
				<Experience />
				<Projects />
				<Skills />
				<Contact />
			</main>
			<Footer />
		</div>
	</div>
</div>
