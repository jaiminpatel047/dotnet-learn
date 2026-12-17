import { RenderMode, ServerRoute } from '@angular/ssr';
import { courses } from './content/courses';

const lessonRoutes: ServerRoute[] = courses.map((item) => ({
  path: (item.path ? item.path + '/' : '') + 'lesson/:slug',
  renderMode: RenderMode.Prerender,
  getPrerenderParams: async () => (await item.load()).track.entries.map((entry) => ({ slug: entry.lesson.slug })),
}));

export const serverRoutes: ServerRoute[] = [...lessonRoutes, { path: '**', renderMode: RenderMode.Prerender }];
