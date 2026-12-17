import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-intro',
  title: { en: 'What is Angular?', gu: 'Angular શું છે?' },
  summary: {
    en: 'Single page applications, the folders of a project and your first component.',
    gu: 'Single page application, project ના folders અને તમારો પહેલો component.',
  },
  difficulty: 'Easy',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Angular** is a framework from Google for building web applications with TypeScript. A **framework** gives you ready tools and a fixed way of arranging code: screens, forms, page navigation, talking to a server and testing.',
        gu: '**Angular** એ TypeScript થી web applications બનાવવા માટે Google નું framework છે. **Framework** તૈયાર tools અને કોડ ગોઠવવાની નક્કી રીત આપે છે: screens, forms, page navigation, server સાથે વાત અને testing.',
      },
    },
    { type: 'h', text: { en: 'What is an SPA', gu: 'SPA એટલે શું' } },
    {
      type: 'p',
      text: {
        en: 'In an old style website, every click loads a whole new page from the server. In a **Single Page Application (SPA)** the browser loads one HTML page once. After that, JavaScript changes only the part of the screen that is different, and asks the server only for data.',
        gu: 'જૂની રીતની website માં દરેક click પર server થી આખું નવું page આવે છે. **Single Page Application (SPA)** માં browser એક HTML page એક જ વાર લાવે છે. પછી JavaScript screen નો ફક્ત બદલાયેલો ભાગ બદલે છે, અને server પાસે ફક્ત data માગે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a restaurant. The old style is leaving the restaurant and entering again for every new dish. An SPA is sitting at one table while the waiter brings only the new dish. Angular components are like the plates, bowls and glasses on that table: each has its own job.',
        gu: 'Restaurant વિચારો. જૂની રીત એટલે દરેક નવી વાનગી માટે બહાર નીકળી ફરી અંદર આવવું. SPA એટલે એક જ table પર બેસી રહેવું અને waiter ફક્ત નવી વાનગી લાવે. Angular ના components એ table પરના થાળી, વાટકી અને ગ્લાસ જેવા છે: દરેકનું પોતાનું કામ.',
      },
    },
    { type: 'h', text: { en: 'Why use Angular', gu: 'Angular કેમ વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'You change the data, and Angular updates the screen for you.', gu: 'તમે data બદલો, screen Angular બદલી આપે.' },
        { en: 'Router, forms and HTTP client come from the same team and work together.', gu: 'Router, forms અને HTTP client એક જ ટીમ તરફથી આવે છે અને સાથે કામ કરે છે.' },
        { en: 'TypeScript and a fixed structure help large teams read each other’s code.', gu: 'TypeScript અને નક્કી માળખું મોટી ટીમને એકબીજાનો કોડ વાંચવામાં મદદ કરે છે.' },
        { en: 'The Angular CLI creates, runs, tests and builds the project.', gu: 'Angular CLI project બનાવે, ચલાવે, test કરે અને build કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Main words', gu: 'મુખ્ય શબ્દો' } },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Component', gu: 'Component' }, { en: 'One piece of the screen: data, HTML and style together.', gu: 'Screen નો એક ભાગ: data, HTML અને style સાથે.' }],
        [{ en: 'Template', gu: 'Template' }, { en: 'The HTML of a component, with extra Angular syntax.', gu: 'Component નું HTML, Angular ના વધારાના syntax સાથે.' }],
        [{ en: 'Signal', gu: 'Signal' }, { en: 'A box holding a value. The screen updates when the value changes.', gu: 'Value રાખતો ડબ્બો. Value બદલાય ત્યારે screen બદલાય.' }],
        [{ en: 'Service', gu: 'Service' }, { en: 'Shared work or data used by many components.', gu: 'ઘણા components વાપરે તે સહિયારું કામ કે data.' }],
        [{ en: 'Router', gu: 'Router' }, { en: 'Shows a different component for a different address.', gu: 'અલગ address માટે અલગ component બતાવે.' }],
      ],
    },
    { type: 'h', text: { en: 'Project structure', gu: 'Project નું માળખું' } },
    {
      type: 'p',
      text: {
        en: 'A new project made with `ng new` looks like this. You will spend most of your time inside `src/app`.',
        gu: '`ng new` થી બનેલો નવો project આવો દેખાય છે. તમારો મોટા ભાગનો સમય `src/app` માં જશે.',
      },
    },
    {
      type: 'code',
      code: `my-app/
  angular.json        settings for build, serve and test
  package.json        list of libraries and commands
  tsconfig.json       TypeScript settings
  public/             files copied as they are (icons, images)
  src/
    index.html        the one HTML page, contains <app-root>
    main.ts           starts the application
    styles.css        styles for the whole application
    app/
      app.ts          the root component
      app.html        its template
      app.css         its style
      app.config.ts   application-wide providers
      app.routes.ts   page addresses
      app.spec.ts     tests`,
    },
    { type: 'h', text: { en: 'How the application starts', gu: 'Application કેવી રીતે શરૂ થાય છે' } },
    {
      type: 'list',
      items: [
        { en: 'The browser opens `index.html`.', gu: 'Browser `index.html` ખોલે છે.' },
        { en: '`main.ts` calls `bootstrapApplication(App, appConfig)`.', gu: '`main.ts` `bootstrapApplication(App, appConfig)` બોલાવે છે.' },
        { en: 'Angular finds the `<app-root>` tag and puts the `App` component inside it.', gu: 'Angular `<app-root>` tag શોધી તેમાં `App` component મૂકે છે.' },
        { en: '`App` shows other components, which can show more components. Together they form a **tree**.', gu: '`App` બીજા components બતાવે, તે વળી બીજા. બધા મળીને એક **tree** બને છે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Modern Angular uses **standalone** components and is **zoneless**: it learns about changes from signals and from events in your template. In older projects you will see `NgModule` files and a library called `zone.js`. Older files are also named like `app.component.ts`.',
        gu: 'આધુનિક Angular **standalone** components વાપરે છે અને **zoneless** છે: ફેરફારની જાણ તેને signals અને template ના events થી થાય છે. જૂના projects માં `NgModule` files અને `zone.js` library દેખાશે. જૂની files નાં નામ `app.component.ts` જેવાં પણ હોય છે.',
      },
    },
    { type: 'h', text: { en: 'When to use Angular', gu: 'Angular ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Angular fits applications with many screens and forms: school management, billing, admin panels, dashboards. For a single page with only text, plain HTML and CSS are enough.',
        gu: 'ઘણા screens અને forms વાળી applications માટે Angular સારું છે: school management, billing, admin panel, dashboard. ફક્ત લખાણ વાળા એક page માટે સાદું HTML અને CSS પૂરતું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Mixing up **AngularJS** and **Angular**. AngularJS is the old version 1 and is no longer supported. This course is about Angular.', gu: '**AngularJS** અને **Angular** ને એક માનવું. AngularJS જૂનું version 1 છે અને હવે support નથી. આ course Angular વિશે છે.' },
        { en: 'Changing the page with `document.getElementById`. Change the data instead and let the template show it.', gu: '`document.getElementById` થી page બદલવું. તેના બદલે data બદલો અને template ને બતાવવા દો.' },
        { en: 'Forgetting `()` when reading a signal. Write `{{ name() }}`, not `{{ name }}`.', gu: 'Signal વાંચતી વખતે `()` ભૂલવું. `{{ name }}` નહીં, `{{ name() }}` લખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first component', gu: 'ઉદાહરણ 1: તમારો પહેલો component' } },
    {
      type: 'p',
      text: {
        en: 'The smallest component has a `selector` (its tag name) and a `template` (its HTML). `@Component` is a **decorator** that turns an ordinary class into a component.',
        gu: 'સૌથી નાના component માં `selector` (તેના tag નું નામ) અને `template` (તેનું HTML) હોય છે. `@Component` એ **decorator** છે જે સાદા class ને component બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`<div>Hello, Angular!</div>\`,
})
export class App {}`,
      output: 'Hello, Angular!',
    },
    { type: 'h', text: { en: 'Example 2: Show data from the class', gu: 'ઉદાહરણ 2: Class નો data બતાવો' } },
    {
      type: 'p',
      text: {
        en: 'Put data in properties of the class and show it with double curly brackets `{{ }}`.',
        gu: 'Data ને class ની properties માં મૂકો અને બેવડા curly brackets `{{ }}` થી બતાવો.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h3>{{ school }}</h3>
    <div>Class: {{ standard }}</div>
    <div>Students: {{ boys + girls }}</div>
  \`,
})
export class App {
  protected readonly school = 'Sunrise School';
  protected readonly standard = 7;
  protected readonly boys = 18;
  protected readonly girls = 21;
}`,
      output: `Sunrise School
Class: 7
Students: 39`,
    },
    { type: 'h', text: { en: 'Example 3: A button that changes the screen', gu: 'ઉદાહરણ 3: Screen બદલતું button' } },
    {
      type: 'p',
      text: {
        en: 'A value that changes is kept in a **signal**. `(click)` runs a method, the method changes the signal, and the screen updates by itself.',
        gu: 'બદલાતી value **signal** માં રાખીએ છીએ. `(click)` method ચલાવે, method signal બદલે, અને screen જાતે બદલાય.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div>Likes: {{ likes() }}</div>
    <div><button (click)="like()">Like</button></div>
  \`,
})
export class App {
  protected readonly likes = signal(0);

  protected like(): void {
    this.likes.update((n) => n + 1);
  }
}`,
      output: `Likes: 0
Like`,
    },
    {
      type: 'p',
      text: {
        en: 'Each click on **Like** adds one: `Likes: 1`, then `Likes: 2`.',
        gu: '**Like** પર દરેક click એક ઉમેરે છે: `Likes: 1`, પછી `Likes: 2`.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A component inside a component', gu: 'ઉદાહરણ 4: Component ની અંદર component' } },
    {
      type: 'p',
      text: {
        en: 'We make a small header component and use its tag inside `App`. The child must be listed in `imports`.',
        gu: 'એક નાનો header component બનાવી `App` માં તેનું tag વાપરીએ છીએ. Child ને `imports` માં લખવો પડે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  template: \`<h3>My Library</h3>\`,
})
class Header {}

@Component({
  selector: 'app-root',
  imports: [Header],
  template: \`
    <app-header />
    <p>Welcome, reader.</p>
  \`,
})
export class App {}`,
      output: `My Library
Welcome, reader.`,
    },
    { type: 'h', text: { en: 'Example 5: A small notice board', gu: 'ઉદાહરણ 5: નાનું notice board' } },
    {
      type: 'p',
      text: {
        en: 'A realistic screen: a list of notices from an array and a button that shows or hides them. `@for` and `@if` are covered fully in a later lesson.',
        gu: 'એક વાસ્તવિક screen: array માંથી notices ની યાદી અને તેને બતાવતું કે છુપાવતું button. `@for` અને `@if` આગળના પાઠમાં વિગતે આવશે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h3>Notice Board</h3>
    <div><button (click)="toggle()">Show or hide</button></div>

    @if (visible()) {
      <ul>
        @for (notice of notices; track notice) {
          <li>{{ notice }}</li>
        }
      </ul>
    } @else {
      <div>Notices are hidden.</div>
    }
  \`,
})
export class App {
  protected readonly visible = signal(true);
  protected readonly notices = ['Sports day on Friday', 'Library closed on Monday'];

  protected toggle(): void {
    this.visible.update((v) => !v);
  }
}`,
      output: `Notice Board
Show or hide
Sports day on Friday
Library closed on Monday`,
    },
    {
      type: 'p',
      text: {
        en: 'Click the button once and the list is replaced by `Notices are hidden.` Click again and the list returns.',
        gu: 'Button એક વાર દબાવો તો યાદીની જગ્યાએ `Notices are hidden.` દેખાય. ફરી દબાવો તો યાદી પાછી આવે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Think in data, not in HTML elements. Ask "what value should change?" and let the template follow.',
        gu: 'HTML elements નહીં, data નો વિચાર કરો. "કઈ value બદલવી?" એ પૂછો, template પોતે અનુસરશે.',
      },
    },
  ],
  questions: [],
};
