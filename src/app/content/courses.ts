import type { Track } from './catalog';

interface CourseDefinition {
  id: string;
  path: string;
  label: string;
  load: () => Promise<{ track: Track }>;
}

function course<const Id extends string>(
  id: Id,
  path: string,
  label: string,
  load: () => Promise<{ track: Track }>,
): CourseDefinition & { id: Id } {
  return { id, path, label, load };
}

export const courses = [
  course('dotnet', '', '.NET', () => import('./dotnet-track')),
  course('sql', 'sql', 'SQL', () => import('./sql-track')),
  course('angular', 'angular', 'Angular', () => import('./angular-track')),
  course('docker', 'docker', 'Docker', () => import('./docker-track')),
  course('redis', 'redis', 'Redis', () => import('./redis-track')),
  course('claude', 'claude', 'Claude', () => import('./claude-track')),
  course('dsa', 'dsa', 'DSA', () => import('./dsa-track')),
  course('system-design', 'system-design', 'System Design', () => import('./system-design-track')),
  course('apis', 'apis', 'APIs', () => import('./apis-track')),
  course('microservices', 'microservices', 'Microservices', () => import('./microservices-track')),
  course('backend-patterns', 'backend-patterns', 'Backend Patterns', () => import('./backend-patterns-track')),
  course('networks', 'networks', 'Networks', () => import('./networks-track')),
  course('linux', 'linux', 'Linux', () => import('./linux-track')),
  course('git', 'git', 'Git', () => import('./git-track')),
  course('ai', 'ai', 'AI', () => import('./ai-track')),
  course('aws', 'aws', 'AWS', () => import('./aws-track')),
  course('javascript', 'javascript', 'JavaScript', () => import('./javascript-track')),
  course('typescript', 'typescript', 'TypeScript', () => import('./typescript-track')),
] as const;

export type CourseId = (typeof courses)[number]['id'];

export function courseLabel(id: CourseId): string {
  return courses.find((item) => item.id === id)?.label ?? id;
}
