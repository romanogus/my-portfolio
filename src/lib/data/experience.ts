export interface ExperienceRole {
	title: string;
	subtitle?: string;
	period: string;
	highlights: string[];
	stack: string[];
	current?: boolean;
}

export interface ExperienceCompany {
	company: string;
	client?: string;
	location: string;
	period: string;
	roles: ExperienceRole[];
}

export const experienceCompanies: ExperienceCompany[] = [
	{
		company: 'KWAN',
		client: 'Critical TechWorks',
		location: 'Porto, Portugal',
		period: 'May 2026 – Present',
		roles: [
			{
				title: 'Software Engineer',
				period: 'May 2026 – Present',
				current: true,
				highlights: [
					'Architect and maintain microfrontends and shared TypeScript libraries inside a large-scale Nx monorepo serving multiple enterprise applications.',
					'Deliver DevOps, infrastructure, and GitHub Actions CI/CD automation—using AI-assisted workflows to operate across frontend, pipeline, and platform boundaries.',
					'Design custom AI skills, engineering agents, and automated PR code review workflows that give reviewers a structured first pass before human review.'
				],
				stack: [
					'TypeScript',
					'Angular',
					'Microfrontends',
					'Nx',
					'DevOps & Infra',
					'GitHub Actions',
					'AI Agents'
				]
			}
		]
	},
	{
		company: 'Itaú Unibanco',
		location: 'São Paulo, Brazil',
		period: 'Apr 2020 – Apr 2026',
		roles: [
			{
				title: 'Mid-Level Software Engineer',
				period: 'Mar 2022 – Apr 2026',
				highlights: [
					'Led frontend architecture and delivery for a strategic Itaú Asset Management platform (funds, ETFs, managed portfolios)—co-designing flows in Figma and integrating GA4 analytics for data-driven UX decisions.',
					'Migrated a legacy monolithic frontend into an Nx monorepo and shipped an Angular 18 & Web Components microfrontend, improving modularity, testability, and CI/CD build times.',
					'Owned AWS S3 static hosting and GitHub Actions CI/CD delivery pipelines for production releases.',
					'Built features for an SRE reliability platform (dynamic dashboards, Error Budget incident correlation, and squad-level thresholds) to reduce operational risk and downtime.'
				],
				stack: [
					'TypeScript',
					'Angular 15–18',
					'Web Components',
					'Nx',
					'AWS S3',
					'GitHub Actions',
					'SRE',
					'GA4'
				]
			},
			{
				title: 'Entry-Level Software Engineer',
				period: 'Dec 2020 – Feb 2022',
				highlights: [
					'Engineered the web interface for a cloud assessment platform evaluating AWS workloads against the AWS Well-Architected Framework and SRE Production Readiness Reviews.',
					'Designed interfaces in Figma, ran user interviews with engineers, and integrated REST APIs hosted on AWS.'
				],
				stack: ['TypeScript', 'Angular 15', 'AWS', 'REST APIs', 'Figma']
			},
			{
				title: 'Software Engineering Intern',
				period: 'Apr 2020 – Dec 2020',
				highlights: [
					'Built a real-time monitoring web application for credit card operations with observability metrics, on-call alerting, ServiceNow integration, and automated remediation workflows.'
				],
				stack: ['Angular 8', 'Karma', 'REST APIs', 'ServiceNow']
			}
		]
	},
	{
		company: 'John Deere',
		location: 'Indaiatuba, Brazil',
		period: 'Feb 2018 – Feb 2020',
		roles: [
			{
				title: 'Logistics Intern',
				period: 'Feb 2018 – Feb 2020',
				highlights: [
					'Automated factory continuous-improvement logging workflows with Excel VBA.',
					'Developed reusable-tag part identification solutions and supported production-line procurement and inventory.'
				],
				stack: ['Excel VBA', 'Process Automation', 'Logistics']
			}
		]
	}
];
