import { Routes } from '@angular/router';
import { courses } from './content/courses';
import { About } from './pages/about';
import { Home } from './pages/home';
import { LessonPage } from './pages/lesson';

const courseRoutes: Routes = courses.flatMap((item) => {
  const resolve = { track: () => item.load().then((module) => module.track) };
  const prefix = item.path ? item.path + '/' : '';

  return [
    { path: item.path, component: Home, resolve },
    { path: prefix + 'lesson/:slug', component: LessonPage, resolve },
  ];
});

export const routes: Routes = [
  ...courseRoutes,
  { path: 'about', component: About },
  { path: '**', redirectTo: '' },
];
