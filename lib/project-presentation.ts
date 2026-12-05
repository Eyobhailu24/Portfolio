import type { Project } from './projects';

export function projectAction(project: Pick<Project, 'liveUrl' | 'packageUrl' | 'repoUrl'>) {
  if (project.liveUrl) return { href: project.liveUrl, label: 'Visit live site' };
  if (project.packageUrl) return { href: project.packageUrl, label: 'View npm package' };
  return { href: project.repoUrl!, label: 'View repository' };
}

export type ProjectCardData = Pick<Project, 'id' | 'slug' | 'title' | 'category' | 'description' | 'stack' | 'img' | 'status'> & {
  action: { href: string; label: string };
};
