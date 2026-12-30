export type ProjectCategory = 'Apps' | 'Game Dev' | 'Web';
export type ProjectStatus = 'Live' | 'In Development';

export interface ProjectSection {
	heading: string;
	points: string[];
}

export interface ProjectEntry {
	slug: string;
	title: string;
	tagline: string;
	category: ProjectCategory;
	status: ProjectStatus;
	year: string;
	role: string;
	platform: string;
	summary: string;
	overview: string[];
	sections: ProjectSection[];
	stack: string[];
	nextMilestone?: string;
	repoUrl?: string;
	liveUrl?: string;
	featured?: boolean;
}

export const projects: ProjectEntry[] = [
	{
		slug: 'billy',
		title: 'Billy',
		tagline: 'Cross-platform household hub for shared bills, chores, and expense tracking',
		category: 'Apps',
		status: 'In Development',
		year: '2026',
		role: 'Creator & Full-Stack Developer',
		platform: 'Android, iOS & Web (Flutter)',
		summary:
			'Cross-platform Flutter + Firebase app built for couples and roommates to coordinate shared bills, recurring chores, and household expenses in real time—with trilingual localization (EN, PT-BR, PT-PT) and hardened security.',
		overview: [
			'Billy started from a practical everyday problem: managing recurring bills, split expenses, and household chores across people without juggling spreadsheets or noisy chat threads.',
			'Built with Flutter and Firebase, it syncs household state in real time across mobile and web while keeping onboarding lightweight through QR-code household invites and timezone-aware local notifications.'
		],
		sections: [
			{
				heading: 'Core Capabilities',
				points: [
					'Real-time shared bills, recurring chore schedules, and household expense tracking powered by Cloud Firestore and Provider state management.',
					'Trilingual localization supporting English, Brazilian Portuguese (PT-BR), and European Portuguese (PT-PT) via Flutter l10n and intl.',
					'QR-code household invites, Google Sign-In via Firebase Auth, and timezone-aware local reminder notifications.',
					'Accessibility-hardened visual themes paired with clean Lucide monoline iconography.'
				]
			},
			{
				heading: 'Engineering & Security Craft',
				points: [
					'Strict dev vs. release environment isolation: development runs against a prefixed billy_dev_ cache seeded with mock household data, while release starts clean on billy_prod_.',
					'Protected with custom Cloud Firestore Security Rules, Firebase App Check, and Cloud Functions for sensitive backend operations.',
					'Enforced static analysis (dart analyze --fatal-infos) and automated widget/unit test coverage.'
				]
			}
		],
		stack: [
			'Flutter',
			'Dart',
			'Cloud Firestore',
			'Firebase Auth',
			'Cloud Functions',
			'App Check',
			'i18n (EN / PT-BR / PT-PT)'
		],
		nextMilestone:
			'Polishing production release workflows and preparing public screenshots and beta build notes.',
		featured: true
	},
	{
		slug: 'castle-stand',
		title: 'Castle Stand',
		tagline: 'Android-first, portrait, low-poly 3D castle defense game built in Godot',
		category: 'Game Dev',
		status: 'In Development',
		year: '2026',
		role: 'Solo Developer & Designer',
		platform: 'Android (Portrait 720×1280) · Godot 4.7.2',
		summary:
			'Hands-on portrait 3D castle defense built purely in GDScript on Godot 4.7.2: walk the King directly across terraced low-poly maps with a floating joystick to fight waves, stream gold into towers, draft wave cards, and trigger aimed abilities.',
		overview: [
			'Castle Stand blends active character control with classic tower defense, designed from day one for comfortable one-handed portrait play on Android—with zero ads, zero IAP, zero tracking, and no backend dependency.',
			'Instead of tapping menus from afar, you move a crowned King across terraced battlefields using a floating thumb joystick: his bow and melee weapons fire automatically, fallen enemies drop coins he collects on foot, and standing on build pads streams gold into constructing and upgrading defenses.'
		],
		sections: [
			{
				heading: 'Gameplay & Combat Systems',
				points: [
					'One-handed portrait controls: floating joystick with drag slop, quick-tap target locking for the King’s bow, automatic Sword/Spear melee progression, and 11 unlockable abilities (including drag-to-aim skills on a thumb arc).',
					'Seven distinct tower archetypes—Archer, Cannon, Barracks, Treasury, Frost Bell, Marksman’s Nest, and Trebuchet—each with two mutually exclusive 3-tier upgrade paths, high-ground range bonuses, and mid-battle demolish refunds.',
					'Between-wave 1-of-3 card drafts, enemy telegraphs (including fusing Powder Runners), King recovery mechanics, and optional endless mode after victory.'
				]
			},
			{
				heading: 'Graphics, Procedural Terrain & Pipeline',
				points: [
					'Data-driven level JSON builds terraced 3D terrain, rock cliffs, roads, rivers, bridges, and destructible castle wear across 5 biomes (spring, autumn, snow, desert, dusk) with dynamic wave-by-wave sunset lighting.',
					'Custom GLSL shaders for sunlit swaying grass, wind-bent foliage, water strips, rain, and low-HP crimson vignettes—all scaled cleanly in a 30 fps Battery Saver mode.',
					'Custom Blender rigging and animation export scripts (Python) driving the King and rigged Archer towers, paired with custom synthesized sound effects.'
				]
			}
		],
		stack: [
			'Godot 4.7',
			'GDScript',
			'GLSL Shaders',
			'Blender Python',
			'Android Mobile Renderer',
			'Procedural Terrain'
		],
		nextMilestone:
			'Expanding level balance, phone acceptance passes, and polishing visual feedback across all 5 biomes.',
		featured: true
	},
	{
		slug: 'my-portfolio',
		title: 'Personal Portfolio',
		tagline: 'Privacy-first engineering monograph built with Svelte 5, SvelteKit 3, and Cloudflare',
		category: 'Web',
		status: 'Live',
		year: '2026',
		role: 'Designer & Engineer',
		platform: 'Web · Cloudflare Workers Static Assets',
		summary:
			'This site—designed as a calm dark editorial ledger ("The Midnight Monograph") with Svelte 5 runes, SvelteKit 3 static prerendering, Tailwind CSS v4, strict hash-based CSP, self-hosted fonts, and consent-gated GA4 analytics.',
		overview: [
			'Built to serve both engineering leaders reviewing enterprise frontend experience and peers exploring personal apps and game dev work, without bloated templates or intrusive ad trackers.',
			'Every route is statically prerendered to Cloudflare Workers Assets with build-time AVIF/WebP image optimization, strict browser security headers, and typed data modules so publishing new work takes minutes.'
		],
		sections: [
			{
				heading: 'Architecture & Performance',
				points: [
					'Svelte 5 runes + SvelteKit 3 + Vite 8 static prerendering targeting Cloudflare Workers Assets.',
					'Build-time responsive image optimization via @sveltejs/enhanced-img (turning multi-megabyte PNG assets into sub-15 kB AVIF/WebP images).',
					'Typed TypeScript data layer cleanly separating profile, career history, skills, and project case studies—ready for future English/Portuguese localization.'
				]
			},
			{
				heading: 'Security & Accessibility Hardening',
				points: [
					'Self-hosted Poppins and Inter fonts via Fontsource, paired with Google Consent Mode v2 (analytics denied by default until opted in via the cookie banner, with zero advertising trackers).',
					'Strict SHA-256 hash-based Content Security Policy (no unsafe-inline in production) scoped to Google Tag Manager / GA4 endpoints, paired with Cloudflare _headers for frame-ancestors, COOP, CORP, Referrer-Policy, and Permissions-Policy.',
					'WCAG AA+ contrast tokens, semantic landmarks, skip link, 44px minimum touch targets, and reduced-motion compliance.'
				]
			}
		],
		stack: ['Svelte 5', 'SvelteKit 3', 'Tailwind CSS v4', 'TypeScript', 'Cloudflare Workers'],
		repoUrl: 'https://github.com/romanogus/my-portfolio',
		featured: true
	}
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
	return projects.find((project) => project.slug === slug);
}
