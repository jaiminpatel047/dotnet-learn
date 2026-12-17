import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-routing',
  title: { en: 'Routing', gu: 'Routing' },
  summary: {
    en: 'Show different pages for different URLs without reloading the website.',
    gu: 'Website ફરી load કર્યા વગર જુદા URL માટે જુદા pages બતાવો.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Routing** connects a URL to a component. `/about` shows the About component, `/contact` shows the Contact component. The page is not reloaded; Angular only swaps the part that changes. This kind of site is called a **single page application** (SPA).',
        gu: '**Routing** URL ને component સાથે જોડે છે. `/about` About component બતાવે, `/contact` Contact component બતાવે. Page ફરી load થતું નથી; Angular ફક્ત બદલાતો ભાગ બદલે છે. આવી site ને **single page application** (SPA) કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without routing, an app with many screens would need many `@if` blocks. The user could not bookmark a screen, share its link or use the browser Back button.',
        gu: 'Routing વગર ઘણી screens વાળી app માં ઘણા `@if` blocks જોઈએ. User કોઈ screen bookmark ન કરી શકે, link share ન કરી શકે કે browser નું Back button ન વાપરી શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a TV. The TV (your app) stays where it is, and the remote button (the URL) chooses which channel (component) appears on the screen (`router-outlet`).',
        gu: 'TV વિચારો. TV (તમારી app) ત્યાં જ રહે છે, અને remote નું button (URL) નક્કી કરે છે કે screen (`router-outlet`) પર કઈ channel (component) દેખાય.',
      },
    },
    { type: 'h', text: { en: 'The parts', gu: 'તેના ભાગો' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Job', gu: 'કામ' },
      ],
      rows: [
        [{ en: '`Routes`', gu: '`Routes`' }, { en: 'The list of path and component pairs.', gu: 'Path અને component ની જોડીઓની યાદી.' }],
        [{ en: '`provideRouter(routes)`', gu: '`provideRouter(routes)`' }, { en: 'Switches the router on.', gu: 'Router ચાલુ કરે છે.' }],
        [{ en: '`<router-outlet />`', gu: '`<router-outlet />`' }, { en: 'The place where the page appears.', gu: 'Page જ્યાં દેખાય તે જગ્યા.' }],
        [{ en: '`routerLink`', gu: '`routerLink`' }, { en: 'A link that changes page without reload.', gu: 'Reload વગર page બદલતી link.' }],
        [{ en: '`routerLinkActive`', gu: '`routerLinkActive`' }, { en: 'Adds a CSS class to the current link.', gu: 'હાલની link પર CSS class ઉમેરે છે.' }],
        [{ en: '`Router`', gu: '`Router`' }, { en: 'Lets code navigate.', gu: 'Code થી page બદલવા દે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'How matching works', gu: 'Matching કેવી રીતે થાય છે' } },
    {
      type: 'list',
      items: [
        { en: 'The router reads the list **from top to bottom** and takes the first match.', gu: 'Router યાદી **ઉપરથી નીચે** વાંચે છે અને પહેલો match લે છે.' },
        { en: 'Paths are written **without** the leading slash: `about`, not `/about`.', gu: 'Path શરૂઆતના slash **વગર** લખાય છે: `about`, `/about` નહીં.' },
        { en: "`path: ''` is the home page.", gu: "`path: ''` એટલે home page." },
        { en: "`redirectTo` sends one path to another. With an empty path add `pathMatch: 'full'`.", gu: "`redirectTo` એક path ને બીજા પર મોકલે છે. ખાલી path સાથે `pathMatch: 'full'` ઉમેરો." },
        { en: "`path: '**'` matches everything, so use it for the **404** page and keep it **last**.", gu: "`path: '**'` બધું match કરે છે, એટલે તેને **404** page માટે વાપરો અને **છેલ્લે** રાખો." },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'In a real project the routes live in `app.routes.ts` and `provideRouter` is in `app.config.ts`. The examples keep everything in one file, and they call `navigateByUrl` at start only so that each demo opens a known page.',
        gu: 'ખરા project માં routes `app.routes.ts` માં અને `provideRouter` `app.config.ts` માં હોય છે. ઉદાહરણોમાં બધું એક file માં છે, અને દરેક demo જાણીતું page ખોલે તે માટે જ શરૂઆતમાં `navigateByUrl` call કરે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'In older apps you will see `RouterModule.forRoot(routes)` inside an NgModule. It does the same job as `provideRouter`.',
        gu: 'જૂની apps માં NgModule ની અંદર `RouterModule.forRoot(routes)` દેખાશે. તે `provideRouter` જેવું જ કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use a route for anything a user would call a "page" or would like to bookmark. For a small show and hide panel, `@if` is enough.',
        gu: 'User જેને "page" કહે કે bookmark કરવા માગે તે દરેક માટે route વાપરો. નાની show-hide panel માટે `@if` પૂરતું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `href="/about"`. That reloads the whole app. Use `routerLink`.', gu: '`href="/about"` વાપરવું. તેનાથી આખી app ફરી load થાય છે. `routerLink` વાપરો.' },
        { en: 'Forgetting to put `RouterOutlet` or `RouterLink` in the component `imports`.', gu: 'Component ના `imports` માં `RouterOutlet` કે `RouterLink` મૂકવાનું ભૂલવું.' },
        { en: "Putting the `**` route above other routes. Everything below it is never reached.", gu: "`**` route ને બીજા routes ની ઉપર મૂકવો. તેની નીચેના routes સુધી કદી પહોંચાતું નથી." },
        { en: 'The production server returns 404 on refresh. Configure it to serve `index.html` for unknown paths (in ASP.NET Core: `MapFallbackToFile`).', gu: 'Refresh કરતાં production server 404 આપે છે. અજાણ્યા path માટે `index.html` આપવા ગોઠવો (ASP.NET Core માં: `MapFallbackToFile`).' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One route and an outlet', gu: 'ઉદાહરણ 1: એક route અને outlet' } },
    {
      type: 'p',
      text: {
        en: 'The heading always stays. The router puts the `Home` component below it.',
        gu: 'Heading હંમેશા રહે છે. Router તેની નીચે `Home` component મૂકે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, provideRouter } from '@angular/router';

@Component({ template: \`<p>Welcome home</p>\` })
class Home {}

export const providers = [provideRouter([{ path: '', component: Home }])];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`
    <h3>My School</h3>
    <router-outlet />
  \`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/'); // demo only: start on the home page
  }
}`,
      output: `My School
Welcome home`,
    },
    { type: 'h', text: { en: 'Example 2: A menu with routerLink', gu: 'ઉદાહરણ 2: routerLink વાળું menu' } },
    {
      type: 'p',
      text: {
        en: '`routerLinkActive` marks the link of the current page in bold. The `title` of a route sets the browser tab name.',
        gu: '`routerLinkActive` હાલના page ની link ને bold કરે છે. Route નો `title` browser tab નું નામ રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, provideRouter } from '@angular/router';

@Component({ template: \`<p>This is the home page</p>\` })
class Home {}

@Component({ template: \`<p>We are a small school</p>\` })
class About {}

export const providers = [
  provideRouter([
    { path: '', component: Home, title: 'Home' },
    { path: 'about', component: About, title: 'About us' },
  ]),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styles: \`.active { font-weight: bold; }\`,
  template: \`
    <div><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a></div>
    <div><a routerLink="/about" routerLinkActive="active">About</a></div>
    <router-outlet />
  \`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/about');
  }
}`,
      output: `Home
About
We are a small school`,
    },
    {
      type: 'p',
      text: {
        en: 'Clicking Home shows `This is the home page` without reloading. The `exact` option stops the Home link from being marked on every page.',
        gu: 'Home click કરવાથી reload વગર `This is the home page` દેખાય છે. `exact` option Home link ને દરેક page પર mark થતી રોકે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Redirect', gu: 'ઉદાહરણ 3: Redirect' } },
    {
      type: 'p',
      text: {
        en: 'The empty path and the old path `home` both lead to `dashboard`.',
        gu: 'ખાલી path અને જૂનો path `home` બંને `dashboard` પર લઈ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet, Routes, provideRouter } from '@angular/router';

@Component({ template: \`<p>Dashboard page</p>\` })
class Dashboard {}

const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'home', redirectTo: 'dashboard' },
  { path: 'dashboard', component: Dashboard },
];

export const providers = [provideRouter(routes)];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`
    <p>Final URL: {{ url() }}</p>
    <router-outlet />
  \`,
})
export class App {
  url = signal('');

  constructor() {
    const router = inject(Router);
    router.navigateByUrl('/home').then(() => this.url.set(router.url));
  }
}`,
      output: `Final URL: /dashboard
Dashboard page`,
    },
    { type: 'h', text: { en: 'Example 4: A 404 page', gu: 'ઉદાહરણ 4: 404 page' } },
    {
      type: 'p',
      text: {
        en: 'Someone types a wrong address. The `**` route catches it.',
        gu: 'કોઈ ખોટું address type કરે છે. `**` route તેને પકડે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet, provideRouter } from '@angular/router';

@Component({ template: \`<p>Home page</p>\` })
class Home {}

@Component({
  imports: [RouterLink],
  template: \`
    <h3>404 - Page not found</h3>
    <div><a routerLink="/">Go to home</a></div>
  \`,
})
class NotFound {}

export const providers = [
  provideRouter([
    { path: '', component: Home },
    { path: '**', component: NotFound }, // always last
  ]),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`<router-outlet />\`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/wrong/address');
  }
}`,
      output: `404 - Page not found
Go to home`,
    },
    { type: 'h', text: { en: 'Example 5: A small shop with code navigation', gu: 'ઉદાહરણ 5: Code navigation વાળી નાની દુકાન' } },
    {
      type: 'p',
      text: {
        en: 'A button on the cart page places the order and then moves to a thank-you page using `router.navigate`.',
        gu: 'Cart page નું button order મૂકે છે અને પછી `router.navigate` થી thank-you page પર લઈ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet, Routes, provideRouter } from '@angular/router';

@Component({ template: \`<p>Pen, Notebook, Bag</p>\` })
class Products {}

@Component({
  template: \`
    <p>Your cart has 2 items</p>
    <div><button (click)="order()">Place order</button></div>
  \`,
})
class Cart {
  private router = inject(Router);

  order() {
    // a real app would save the order first
    this.router.navigate(['/thanks']);
  }
}

@Component({ template: \`<p>Thank you for your order</p>\` })
class Thanks {}

const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: Products },
  { path: 'cart', component: Cart },
  { path: 'thanks', component: Thanks },
  { path: '**', redirectTo: 'products' },
];

export const providers = [provideRouter(routes)];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: \`
    <h3>My Shop</h3>
    <div><a routerLink="/products">Products</a></div>
    <div><a routerLink="/cart">Cart</a></div>
    <router-outlet />
  \`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/cart');
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The cart page opens. Clicking Place order shows `Thank you for your order`.',
        gu: 'Cart page ખૂલે છે. Place order દબાવવાથી `Thank you for your order` દેખાય છે.',
      },
    },
  ],
  questions: [],
};
