import { error } from '@sveltejs/kit';
import { getProjectBySlug, projects } from '#lib/data/projects.ts';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
	return projects.map((project) => ({ slug: project.slug }));
};

export const load: PageLoad = ({ params }) => {
	const index = projects.findIndex((project) => project.slug === params.slug);
	const project = index >= 0 ? projects[index] : getProjectBySlug(params.slug);

	if (!project) {
		error(404, 'Project not found');
	}

	const prevProject = index > 0 ? projects[index - 1] : null;
	const nextProject = index >= 0 && index < projects.length - 1 ? projects[index + 1] : null;

	return {
		project,
		prevProject,
		nextProject
	};
};
