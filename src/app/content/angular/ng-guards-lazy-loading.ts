import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-guards-lazy-loading',
  title: { en: 'Guards and lazy loading', gu: 'Guards અને lazy loading' },
  summary: {
    en: 'Control who can enter or leave a page, and download pages only when they are needed.',
    gu: 'Page માં કોણ આવી કે જઈ શકે તે નક્કી કરો, અને pages જરૂર પડે ત્યારે જ download કરો.',
  },
  difficulty: 'Medium',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **guard** is a function that the router asks before it changes the page: "may I?". **Lazy loading** means the code of a page is downloaded only when someone first opens that page.',
        gu: '**Guard** એવું function છે જેને router page બદલતાં પહેલાં પૂછે છે: "જઈ શકું?". **Lazy loading** એટલે page નો code કોઈ તે page પહેલી વાર ખોલે ત્યારે જ download થાય.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A visitor should not see the admin page, and a user should not lose a half-filled form by mistake. And a big app should not make everyone download the admin screens just to see the home page.',
        gu: 'મુલાકાતીને admin page ન દેખાવું જોઈએ, અને user ભૂલથી અડધું ભરેલું form ગુમાવે નહીં. વળી મોટી app માં home page જોવા માટે બધાએ admin screens download કરવી ન પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A guard is the watchman at a gate: he checks your pass on the way in, and on the way out asks "did you forget your bag?". Lazy loading is a library that brings a book from the store room only when you ask for it.',
        gu: 'Guard એ દરવાજા પરનો ચોકીદાર છે: અંદર જતાં pass તપાસે છે, અને બહાર જતાં પૂછે છે "bag તો ભૂલ્યા નથી ને?". Lazy loading એ એવી library છે જે તમે માગો ત્યારે જ store room માંથી પુસ્તક લાવે.',
      },
    },
    { type: 'h', text: { en: 'The main guards', gu: 'મુખ્ય guards' } },
    {
      type: 'table',
      head: [
        { en: 'Property', gu: 'Property' },
        { en: 'Question it answers', gu: 'તે કયા પ્રશ્નનો જવાબ આપે' },
      ],
      rows: [
        [{ en: '`canActivate`', gu: '`canActivate`' }, { en: 'May the user open this page?', gu: 'User આ page ખોલી શકે?' }],
        [{ en: '`canActivateChild`', gu: '`canActivateChild`' }, { en: 'May the user open the child pages?', gu: 'User child pages ખોલી શકે?' }],
        [{ en: '`canDeactivate`', gu: '`canDeactivate`' }, { en: 'May the user leave this page?', gu: 'User આ page છોડી શકે?' }],
        [{ en: '`canMatch`', gu: '`canMatch`' }, { en: 'Should this route be considered at all?', gu: 'આ route ગણતરીમાં લેવો કે નહીં?' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A guard returns `true` (go ahead), `false` (stay) or a `UrlTree` made with `router.parseUrl` or `router.createUrlTree` (go somewhere else). It may also return these through a Promise or an Observable. Older code writes guards as classes; today they are plain functions that can use `inject()`.',
        gu: 'Guard `true` (આગળ જાઓ), `false` (ત્યાં જ રહો) અથવા `router.parseUrl` કે `router.createUrlTree` થી બનેલું `UrlTree` (બીજે જાઓ) પાછું આપે છે. તે Promise કે Observable દ્વારા પણ આપી શકે. જૂનો code guards ને class રૂપે લખે છે; આજે તે સાદા functions છે જે `inject()` વાપરી શકે.',
      },
    },
    { type: 'h', text: { en: 'How lazy loading works', gu: 'Lazy loading કેવી રીતે કામ કરે છે' } },
    {
      type: 'code',
      code: `export const routes: Routes = [
  // one component, downloaded when first needed
  { path: 'reports', loadComponent: () => import('./reports/reports').then((m) => m.Reports) },

  // a whole group of routes
  { path: 'admin', loadChildren: () => import('./admin/admin.routes').then((m) => m.adminRoutes) },
];`,
    },
    {
      type: 'list',
      items: [
        { en: 'The build tool puts each `import()` target in its own file, called a **chunk**.', gu: 'Build tool દરેક `import()` વાળી file ને અલગ file માં મૂકે છે, જેને **chunk** કહે છે.' },
        { en: 'If the file uses `export default`, you can drop the `.then(...)` part.', gu: 'File `export default` વાપરે તો `.then(...)` ભાગ છોડી શકાય.' },
        { en: 'A lazy file must not also be imported normally at the top, or it goes into the main bundle again.', gu: 'Lazy file ઉપર સામાન્ય રીતે પણ import ન થવી જોઈએ, નહીં તો તે ફરી main bundle માં જાય.' },
        { en: 'The examples below are single files, so they use `Promise.resolve(...)` in place of `import()`.', gu: 'નીચેના ઉદાહરણો એક જ file ના છે, એટલે `import()` ની જગ્યાએ `Promise.resolve(...)` વાપરે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A guard is only for a good user experience. All Angular code runs in the user\'s browser and can be changed there. The **server** must check permission on every API call.',
        gu: 'Guard ફક્ત સારા user experience માટે છે. બધો Angular code user ના browser માં ચાલે છે અને ત્યાં બદલી શકાય છે. દરેક API call પર permission **server** એ જ ચકાસવી જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'When to use them', gu: 'ક્યારે વાપરવા' } },
    {
      type: 'list',
      items: [
        { en: '`canActivate` for pages that need login or a role.', gu: 'Login કે role જોઈતા pages માટે `canActivate`.' },
        { en: '`canDeactivate` for forms with unsaved changes.', gu: 'Save ન થયેલા ફેરફાર વાળા forms માટે `canDeactivate`.' },
        { en: 'Lazy loading for large or rarely visited areas such as admin and reports.', gu: 'Admin અને reports જેવા મોટા કે ઓછા વપરાતા ભાગો માટે lazy loading.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Returning `false` and leaving the user on a blank screen. Return a `UrlTree` to a helpful page.', gu: '`false` આપીને user ને ખાલી screen પર છોડવો. મદદરૂપ page નું `UrlTree` આપો.' },
        { en: 'Calling `router.navigate` inside a guard instead of returning a `UrlTree`.', gu: 'Guard માં `UrlTree` આપવાને બદલે `router.navigate` call કરવું.' },
        { en: '`canDeactivate` does not run when the user closes the browser tab or refreshes. That needs the `beforeunload` browser event.', gu: 'User browser tab બંધ કરે કે refresh કરે ત્યારે `canDeactivate` ચાલતો નથી. તેના માટે browser નો `beforeunload` event જોઈએ.' },
        { en: 'Thinking lazy loading hides code. The chunk is still a public file; never put secrets in Angular code.', gu: 'એમ માનવું કે lazy loading code છુપાવે છે. Chunk તો પણ public file છે; Angular code માં કદી secrets ન મૂકો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A simple canActivate', gu: 'ઉદાહરણ 1: સાદો canActivate' } },
    {
      type: 'p',
      text: {
        en: 'The guard says no, so the exam answers page does not open.',
        gu: 'Guard ના કહે છે, એટલે exam answers page ખૂલતું નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { CanActivateFn, Router, RouterOutlet, provideRouter } from '@angular/router';

const teacherOnly: CanActivateFn = () => {
  const isTeacher = false;
  return isTeacher;
};

@Component({ template: \`<p>Exam answers</p>\` })
class Answers {}

export const providers = [
  provideRouter([{ path: 'answers', component: Answers, canActivate: [teacherOnly] }]),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`
    <p>{{ message() }}</p>
    <router-outlet />
  \`,
})
export class App {
  message = signal('Checking...');

  constructor() {
    inject(Router)
      .navigateByUrl('/answers')
      .then((opened) => this.message.set(opened ? 'Allowed' : 'Not allowed'));
  }
}`,
      output: `Not allowed`,
    },
    { type: 'h', text: { en: 'Example 2: Redirect to login', gu: 'ઉદાહરણ 2: Login પર મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'The guard asks a service. If the user is not logged in, it returns the login URL and remembers where the user wanted to go.',
        gu: 'Guard service ને પૂછે છે. User login ન હોય તો તે login URL આપે છે અને user ક્યાં જવા માગતો હતો તે યાદ રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Service, inject, input, signal } from '@angular/core';
import { CanActivateFn, Router, RouterOutlet, provideRouter, withComponentInputBinding } from '@angular/router';

@Service()
class Auth {
  loggedIn = signal(false);
}

const authGuard: CanActivateFn = (route, state) => {
  if (inject(Auth).loggedIn()) {
    return true;
  }
  return inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

@Component({ template: \`<p>My profile</p>\` })
class Profile {}

@Component({
  template: \`
    <h3>Please log in</h3>
    <p>After login you will go to {{ returnUrl() }}</p>
  \`,
})
class Login {
  returnUrl = input<string>();
}

export const providers = [
  provideRouter(
    [
      { path: 'profile', component: Profile, canActivate: [authGuard] },
      { path: 'login', component: Login },
    ],
    withComponentInputBinding(),
  ),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`<router-outlet />\`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/profile');
  }
}`,
      output: `Please log in
After login you will go to /profile`,
    },
    { type: 'h', text: { en: 'Example 3: canDeactivate for unsaved changes', gu: 'ઉદાહરણ 3: Save ન થયેલા ફેરફાર માટે canDeactivate' } },
    {
      type: 'p',
      text: {
        en: 'When the user tries to leave the editor with unsaved text, we ask for confirmation.',
        gu: 'User save ન કરેલા લખાણ સાથે editor છોડવા જાય ત્યારે આપણે ખાતરી પૂછીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { CanDeactivateFn, Router, RouterLink, RouterOutlet, provideRouter } from '@angular/router';

@Component({
  template: \`
    <div><input (input)="dirty.set(true)" placeholder="Write a note" /></div>
    <div><button (click)="dirty.set(false)">Save</button></div>
    <p>{{ dirty() ? 'Not saved' : 'Saved' }}</p>
  \`,
})
class Editor {
  dirty = signal(false);
}

const unsavedGuard: CanDeactivateFn<Editor> = (editor) =>
  !editor.dirty() || confirm('Leave without saving?');

@Component({ template: \`<p>Home page</p>\` })
class Home {}

export const providers = [
  provideRouter([
    { path: '', component: Home },
    { path: 'edit', component: Editor, canDeactivate: [unsavedGuard] },
  ]),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: \`
    <div><a routerLink="/">Home</a></div>
    <div><a routerLink="/edit">Editor</a></div>
    <router-outlet />
  \`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/edit');
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Type something and click Home: a box asks `Leave without saving?`. Cancel keeps you in the editor. After clicking Save, you can leave without any question.',
        gu: 'કંઈક type કરીને Home click કરો: box પૂછે છે `Leave without saving?`. Cancel દબાવો તો editor માં જ રહો. Save દબાવ્યા પછી કોઈ પ્રશ્ન વગર જઈ શકો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: loadComponent', gu: 'ઉદાહરણ 4: loadComponent' } },
    {
      type: 'p',
      text: {
        en: 'The route has no `component`. It has a function that returns one when asked. We log the moment of loading.',
        gu: 'Route માં `component` નથી. તેમાં એવું function છે જે માગવામાં આવે ત્યારે component આપે. Loading ની ક્ષણ આપણે નોંધીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet, provideRouter } from '@angular/router';

const loaded = signal('Reports code not loaded yet');

@Component({ template: \`<p>Monthly report</p>\` })
class Reports {}

export const providers = [
  provideRouter([
    {
      path: 'reports',
      // in a project: loadComponent: () => import('./reports').then((m) => m.Reports)
      loadComponent: () => {
        loaded.set('Reports code loaded now');
        return Promise.resolve(Reports);
      },
    },
  ]),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`
    <p>{{ status() }}</p>
    <router-outlet />
  \`,
})
export class App {
  status = loaded;

  constructor() {
    inject(Router).navigateByUrl('/reports');
  }
}`,
      output: `Reports code loaded now
Monthly report`,
    },
    { type: 'h', text: { en: 'Example 5: A guarded, lazy admin area', gu: 'ઉદાહરણ 5: Guard વાળો, lazy admin વિભાગ' } },
    {
      type: 'p',
      text: {
        en: 'A realistic setup: `loadChildren` brings the admin routes, and `canMatch` makes sure they are not even downloaded for a normal user.',
        gu: 'વાસ્તવિક ગોઠવણ: `loadChildren` admin routes લાવે છે, અને `canMatch` ખાતરી કરે છે કે સામાન્ય user માટે તે download પણ ન થાય.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Service, inject, signal } from '@angular/core';
import { CanMatchFn, Router, RouterLink, RouterOutlet, Routes, provideRouter } from '@angular/router';

@Service()
class Auth {
  role = signal('admin');
}

const adminOnly: CanMatchFn = () => inject(Auth).role() === 'admin';

@Component({ template: \`<p>Manage users</p>\` })
class Users {}

@Component({
  imports: [RouterOutlet],
  template: \`
    <h3>Admin area</h3>
    <router-outlet />
  \`,
})
class AdminLayout {}

// in a project this list lives in admin.routes.ts
const adminRoutes: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      { path: '', redirectTo: 'users', pathMatch: 'full' },
      { path: 'users', component: Users },
    ],
  },
];

@Component({ template: \`<p>Page not available</p>\` })
class NotFound {}

export const providers = [
  provideRouter([
    { path: 'admin', canMatch: [adminOnly], loadChildren: () => Promise.resolve(adminRoutes) },
    { path: '**', component: NotFound },
  ]),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: \`
    <div><a routerLink="/admin">Admin</a></div>
    <router-outlet />
  \`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/admin');
  }
}`,
      output: `Admin
Admin area
Manage users`,
    },
    {
      type: 'p',
      text: {
        en: 'Change the role to `user` and run again: the admin route does not match, so you see `Page not available`.',
        gu: 'Role ને `user` કરીને ફરી ચલાવો: admin route match થતો નથી, એટલે `Page not available` દેખાય છે.',
      },
    },
  ],
  questions: [],
};
