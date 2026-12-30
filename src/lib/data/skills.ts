export interface SkillGroup {
	category: string;
	items: string[];
}

export interface EducationItem {
	degree: string;
	institution: string;
	period: string;
	location: string;
}

export interface CertificationItem {
	name: string;
	issuer: string;
	meta: string;
}

export interface LanguageItem {
	name: string;
	level: string;
}

export const skillGroups: SkillGroup[] = [
	{
		category: 'Frontend & Architecture',
		items: [
			'TypeScript',
			'Angular (8–20)',
			'Microfrontends',
			'Nx Monorepos',
			'Web Components',
			'Svelte & SvelteKit',
			'Flutter & Dart',
			'Figma & UI Design'
		]
	},
	{
		category: 'AI-Assisted Engineering',
		items: [
			'Custom AI Skills & Agents',
			'AI PR Code Review Automation',
			'Prompt Engineering',
			'GitHub Copilot'
		]
	},
	{
		category: 'Cloud, DevOps & Observability',
		items: [
			'AWS (S3, CodePipeline, Lambda)',
			'Terraform',
			'GitHub Actions (CI/CD)',
			'Firebase & Firestore',
			'Cloudflare Workers',
			'Google Analytics 4',
			'Splunk',
			'SRE Principles'
		]
	},
	{
		category: 'Testing & APIs',
		items: ['Playwright', 'Cypress', 'Jest', 'Karma / Jasmine', 'TDD', 'REST APIs']
	}
];

export const education: EducationItem[] = [
	{
		degree: "Bachelor's Degree in Automation and Control Engineering",
		institution: 'State University of Campinas (UNICAMP)',
		period: '2013 – 2021',
		location: 'Campinas, Brazil'
	}
];

export const certifications: CertificationItem[] = [
	{
		name: 'Google Tag Manager Certificate',
		issuer: 'Google',
		meta: '2024 – 2027'
	},
	{
		name: 'AWS Certified Cloud Practitioner',
		issuer: 'Amazon Web Services',
		meta: 'In progress'
	}
];

export const languages: LanguageItem[] = [
	{ name: 'Portuguese', level: 'Native' },
	{ name: 'English', level: 'Advanced' }
];
