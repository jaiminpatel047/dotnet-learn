import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-performance-defer',
  title: { en: 'Performance: @defer, lazy loading and images', gu: 'Performance: @defer, lazy loading અને images' },
  summary: {
    en: 'Make your app open fast and stay smooth.',
    gu: 'તમારી app ઝડપથી ખૂલે અને સરળ ચાલે તેવું કરો.',
  },
  difficulty: 'Medium',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Performance means two things: the page **appears quickly**, and it **responds quickly** when used. Angular gives you tools for both: `@defer`, `track`, lazy loading, `NgOptimizedImage` and bundle budgets.',
        gu: 'Performance એટલે બે વાત: page **ઝડપથી દેખાય**, અને વાપરતી વખતે **ઝડપથી જવાબ આપે**. Angular બંને માટે સાધનો આપે છે: `@defer`, `track`, lazy loading, `NgOptimizedImage` અને bundle budgets.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Many people use a cheap phone and a slow network. If the app sends all its code and big pictures at the start, they wait and leave.',
        gu: 'ઘણા લોકો સસ્તો phone અને ધીમું network વાપરે છે. App શરૂઆતમાં જ બધો code અને મોટા ફોટા મોકલે તો તેઓ રાહ જોઈને જતા રહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a wedding meal, the full thali is not piled up at once. Sweets and rice arrive when you are ready for them. Lazy loading serves code the same way: only when it is needed.',
        gu: 'લગ્નના જમણવારમાં આખી થાળી એક સાથે ભરી દેવાતી નથી. મીઠાઈ અને ભાત તમે તૈયાર હો ત્યારે આવે છે. Lazy loading પણ code એમ જ પીરસે છે: જરૂર પડે ત્યારે જ.',
      },
    },
    { type: 'h', text: { en: 'The tools', gu: 'સાધનો' } },
    {
      type: 'table',
      head: [
        { en: 'Tool', gu: 'સાધન' },
        { en: 'What it saves', gu: 'શું બચાવે છે' },
      ],
      rows: [
        [{ en: '@defer', gu: '@defer' }, { en: 'Loads a part of a page later.', gu: 'Page નો અમુક ભાગ પછી load કરે છે.' }],
        [{ en: 'Lazy routes', gu: 'Lazy routes' }, { en: 'Loads a whole page only when visited.', gu: 'આખું page મુલાકાત વખતે જ load કરે છે.' }],
        [{ en: 'track in @for', gu: '@for માં track' }, { en: 'Avoids rebuilding list items.', gu: 'List items ફરી બનાવવાનું ટાળે છે.' }],
        [{ en: 'computed signal', gu: 'computed signal' }, { en: 'Avoids doing the same calculation again.', gu: 'એક જ ગણતરી ફરી કરવાનું ટાળે છે.' }],
        [{ en: 'NgOptimizedImage', gu: 'NgOptimizedImage' }, { en: 'Loads pictures smartly.', gu: 'ફોટા સમજદારીથી load કરે છે.' }],
        [{ en: 'Budgets', gu: 'Budgets' }, { en: 'Warns when the app grows too big.', gu: 'App બહુ મોટી થાય તો ચેતવે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'How @defer works', gu: '@defer કેવી રીતે કામ કરે છે' } },
    {
      type: 'code',
      code: `@defer (on viewport) {
  <app-comments />          <!-- loaded later -->
} @placeholder {
  <p>Comments come here</p> <!-- before loading starts -->
} @loading (minimum 300ms) {
  <p>Loading...</p>         <!-- while loading -->
} @error {
  <p>Could not load</p>     <!-- if loading failed -->
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Triggers: `on idle` (the default), `on viewport`, `on interaction`, `on hover`, `on timer(2s)`, `on immediate`, or `when someValue()`.', gu: 'Triggers: `on idle` (default), `on viewport`, `on interaction`, `on hover`, `on timer(2s)`, `on immediate`, અથવા `when someValue()`.' },
        { en: '`prefetch on idle` downloads the code early but shows it only at the main trigger.', gu: '`prefetch on idle` code વહેલો download કરે છે, પણ બતાવે છે મુખ્ય trigger વખતે જ.' },
        { en: 'The code moves into a separate file only if the component is standalone, is imported from **its own file**, and is not used anywhere outside the `@defer` block in that component.', gu: 'Code અલગ file માં ત્યારે જ જાય જ્યારે component standalone હોય, **પોતાની file** માંથી import થયું હોય, અને તે component માં `@defer` block ની બહાર ક્યાંય ન વપરાયું હોય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The examples here keep everything in one file so they can run on their own. The triggers behave the same, but no separate file is created. In your project, put the deferred component in its own file.',
        gu: 'અહીંના ઉદાહરણો જાતે ચાલે તે માટે બધું એક file માં છે. Triggers એમ જ વર્તે છે, પણ અલગ file બનતી નથી. તમારા project માં defer થતું component તેની પોતાની file માં રાખો.',
      },
    },
    { type: 'h', text: { en: 'Bundle budgets', gu: 'Bundle budgets' } },
    {
      type: 'p',
      text: {
        en: 'A **budget** is a size limit written in `angular.json`. `ng build` shows a warning above one limit and fails above the other.',
        gu: '**Budget** એ `angular.json` માં લખેલી size ની મર્યાદા છે. એક મર્યાદા વટે તો `ng build` warning આપે છે અને બીજી વટે તો build fail થાય છે.',
      },
    },
    {
      type: 'code',
      code: `"budgets": [
  { "type": "initial", "maximumWarning": "500kB", "maximumError": "1MB" },
  { "type": "anyComponentStyle", "maximumWarning": "4kB", "maximumError": "8kB" }
]`,
    },
    { type: 'h', text: { en: 'When to use these', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use lazy routes and `track` from the first day. Add `@defer` for heavy things below the first screen: charts, maps, editors, comments. First **measure** (browser DevTools, Lighthouse), then improve.',
        gu: 'Lazy routes અને `track` પહેલા દિવસથી વાપરો. પહેલી screen ની નીચેની ભારે વસ્તુઓ માટે `@defer` ઉમેરો: charts, maps, editors, comments. પહેલાં **માપો** (browser DevTools, Lighthouse), પછી સુધારો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Deferring the main content that must be seen first. It makes the page feel slower.', gu: 'પહેલાં દેખાવી જોઈએ તે મુખ્ય સામગ્રી defer કરવી. તેથી page ધીમું લાગે છે.' },
        { en: 'A placeholder much smaller than the real content, so the page jumps.', gu: 'સાચી સામગ્રી કરતાં ઘણું નાનું placeholder, જેથી page કૂદે છે.' },
        { en: 'Using `track $index` for a list that is sorted or filtered. Track a unique id.', gu: 'Sort કે filter થતી list માં `track $index` વાપરવું. Unique id track કરો.' },
        { en: 'Calling a slow method from the template. Use `computed` instead.', gu: 'Template માંથી ધીમી method call કરવી. તેના બદલે `computed` વાપરો.' },
        { en: 'Raising the budget limit every time it fails, instead of finding what grew.', gu: 'શું મોટું થયું તે શોધવાને બદલે દર વખતે budget મર્યાદા વધારવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: track and computed', gu: 'ઉદાહરણ 1: track અને computed' } },
    {
      type: 'p',
      text: {
        en: '`track fruit.id` tells Angular which row is which. When the order changes, rows are moved, not rebuilt.',
        gu: '`track fruit.id` Angular ને કહે છે કે કઈ row કોની છે. ક્રમ બદલાય ત્યારે rows ખસેડાય છે, ફરી બનતી નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <ul>
      @for (fruit of fruits(); track fruit.id) {
        <li>{{ fruit.name }}: {{ fruit.price }}</li>
      } @empty {
        <li>No fruits</li>
      }
    </ul>
    <p>Total: {{ total() }}</p>
    <div><button (click)="reverse()">Reverse</button></div>
  \`,
})
export class App {
  fruits = signal([
    { id: 1, name: 'Mango', price: 80 },
    { id: 2, name: 'Banana', price: 40 },
    { id: 3, name: 'Apple', price: 120 },
  ]);

  total = computed(() => this.fruits().reduce((sum, f) => sum + f.price, 0));

  reverse() {
    this.fruits.update((list) => [...list].reverse());
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The total is 240. **Reverse** turns the list around, and `total` stays the same.',
        gu: 'Total 240 છે. **Reverse** list ઊલટી કરે છે, અને `total` એ જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Defer with placeholder and click', gu: 'ઉદાહરણ 2: Placeholder અને click સાથે defer' } },
    {
      type: 'p',
      text: {
        en: 'The first block loads at once. The second one waits until the user clicks its placeholder.',
        gu: 'પહેલો block તરત load થાય છે. બીજો user તેના placeholder પર click કરે ત્યાં સુધી રાહ જુએ છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-offers',
  template: \`<p>Today: 20% off on books</p>\`,
})
export class Offers {}

@Component({
  selector: 'app-reviews',
  template: \`<p>Reviews: "Very helpful shop"</p>\`,
})
export class Reviews {}

@Component({
  selector: 'app-root',
  imports: [Offers, Reviews],
  template: \`
    <h3>Book shop</h3>

    @defer (on immediate) {
      <app-offers />
    } @placeholder {
      <p>Offers soon</p>
    }

    @defer (on interaction) {
      <app-reviews />
    } @placeholder {
      <div><button>Show reviews</button></div>
    }
  \`,
})
export class App {}`,
      output: `Book shop
Today: 20% off on books
Show reviews`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **Show reviews** and the button is replaced by the review.',
        gu: '**Show reviews** પર click કરો અને button ની જગ્યાએ review આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A lazy route', gu: 'ઉદાહરણ 3: Lazy route' } },
    {
      type: 'p',
      text: {
        en: '`loadComponent` fetches a page only when its address is opened. In a real project you write `() => import(\'./reports\').then(m => m.Reports)`. Here `Promise.resolve` stands in for the other file.',
        gu: '`loadComponent` page ને તેનું address ખૂલે ત્યારે જ લાવે છે. સાચા project માં `() => import(\'./reports\').then(m => m.Reports)` લખાય. અહીં બીજી file ની જગ્યાએ `Promise.resolve` વાપર્યું છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';
import { provideRouter, RouterLink, RouterOutlet, Routes } from '@angular/router';

@Component({
  selector: 'app-home',
  template: \`<p>Home page is open</p>\`,
})
export class Home {}

@Component({
  selector: 'app-reports',
  template: \`<p>Reports page is open</p>\`,
})
export class Reports {}

const routes: Routes = [
  { path: '', loadComponent: () => Promise.resolve(Home) },
  { path: 'reports', loadComponent: () => Promise.resolve(Reports) },
  { path: '**', redirectTo: '' },
];

export const providers = [provideRouter(routes)];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: \`
    <div><a routerLink="/">Home</a></div>
    <div><a routerLink="/reports">Reports</a></div>
    <router-outlet />
  \`,
})
export class App {}`,
      output: `Home
Reports
Home page is open`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **Reports**: with a real `import()`, the browser would download the reports file at that moment.',
        gu: '**Reports** પર click કરો: સાચા `import()` સાથે browser તે ક્ષણે reports ની file download કરે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: NgOptimizedImage', gu: 'ઉદાહરણ 4: NgOptimizedImage' } },
    {
      type: 'p',
      text: {
        en: 'Use `ngSrc` in place of `src` and always give `width` and `height`. Add `priority` to the biggest picture of the first screen. A **loader** builds the real address; ours draws a tiny picture so no network is needed.',
        gu: '`src` ની જગ્યાએ `ngSrc` વાપરો અને હંમેશા `width` અને `height` આપો. પહેલી screen ના સૌથી મોટા ફોટા પર `priority` મૂકો. **Loader** સાચું address બનાવે છે; આપણું loader નાનું ચિત્ર જાતે દોરે છે જેથી network ન જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';
import { IMAGE_LOADER, ImageLoaderConfig, NgOptimizedImage } from '@angular/common';

function drawingLoader(config: ImageLoaderConfig) {
  const color = config.src === 'banner' ? 'orange' : 'green';
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20">' +
    '<rect width="40" height="20" fill="' + color + '"/></svg>';
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

export const providers = [{ provide: IMAGE_LOADER, useValue: drawingLoader }];

@Component({
  selector: 'app-root',
  imports: [NgOptimizedImage],
  template: \`
    <h3>Fruit shop</h3>
    <div><img ngSrc="banner" width="400" height="200" priority alt="Shop banner" /></div>
    <div><img ngSrc="mango" width="100" height="50" alt="Mango" /></div>
  \`,
})
export class App {}`,
      output: `Fruit shop`,
    },
    {
      type: 'list',
      items: [
        { en: 'The second picture gets `loading="lazy"` automatically. The `priority` picture is fetched first.', gu: 'બીજા ફોટાને `loading="lazy"` આપમેળે મળે છે. `priority` વાળો ફોટો પહેલાં આવે છે.' },
        { en: '`width` and `height` keep space ready, so the text does not jump when the picture arrives.', gu: '`width` અને `height` જગ્યા પહેલેથી રાખે છે, એટલે ફોટો આવતાં text કૂદતું નથી.' },
        { en: 'Ready-made loaders exist for image services, for example `provideCloudinaryLoader`.', gu: 'Image services માટે તૈયાર loaders છે, જેમ કે `provideCloudinaryLoader`.' },
        { en: 'In development the console may warn about a missing `preconnect` tag. With a real image server, add `<link rel="preconnect">` with its address to `index.html`. Our drawn picture has no server, so ignore it here.', gu: 'Development માં console `preconnect` tag ખૂટે છે તેવી warning આપી શકે. સાચા image server માટે તેના address સાથે `index.html` માં `<link rel="preconnect">` ઉમેરો. આપણા દોરેલા ચિત્રને server નથી, એટલે અહીં તેને અવગણો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: A fast dashboard', gu: 'ઉદાહરણ 5: ઝડપી dashboard' } },
    {
      type: 'p',
      text: {
        en: 'A realistic page: the summary shows at once, the chart loads shortly after, and the full table loads only when asked for.',
        gu: 'એક વાસ્તવિક page: સારાંશ તરત દેખાય છે, chart થોડી વાર પછી load થાય છે, અને આખું table માગો ત્યારે જ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, input, signal } from '@angular/core';

interface Sale {
  id: number;
  day: string;
  amount: number;
}

@Component({
  selector: 'app-chart',
  template: \`
    @for (sale of sales(); track sale.id) {
      <div>{{ sale.day }} {{ bar(sale.amount) }}</div>
    }
  \`,
})
export class Chart {
  sales = input.required<Sale[]>();

  bar(amount: number) {
    return '*'.repeat(amount / 100);
  }
}

@Component({
  selector: 'app-details',
  template: \`
    @for (sale of sales(); track sale.id) {
      <p>Bill {{ sale.id }}: {{ sale.amount }} rupees</p>
    }
  \`,
})
export class Details {
  sales = input.required<Sale[]>();
}

@Component({
  selector: 'app-root',
  imports: [Chart, Details],
  template: \`
    <h3>Shop dashboard</h3>
    <p>Total sale: {{ total() }} rupees</p>

    @defer (on timer(100ms)) {
      <app-chart [sales]="sales()" />
    } @placeholder {
      <p>Chart area</p>
    }

    <div><button (click)="open.set(true)">Show bills</button></div>

    @defer (when open()) {
      <app-details [sales]="sales()" />
    } @placeholder {
      <p>Bills are not loaded yet</p>
    }
  \`,
})
export class App {
  open = signal(false);

  sales = signal<Sale[]>([
    { id: 1, day: 'Mon', amount: 300 },
    { id: 2, day: 'Tue', amount: 500 },
  ]);

  total = computed(() => this.sales().reduce((sum, s) => sum + s.amount, 0));
}`,
      output: `Shop dashboard
Total sale: 800 rupees
Mon ***
Tue *****
Show bills
Bills are not loaded yet`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **Show bills**: `open` becomes true and the bills appear. A `when` block does not go back to the placeholder if the value later becomes false.',
        gu: '**Show bills** પર click કરો: `open` true થાય છે અને bills દેખાય છે. પછી value false થાય તો પણ `when` block placeholder પર પાછો જતો નથી.',
      },
    },
  ],
  questions: [],
};
