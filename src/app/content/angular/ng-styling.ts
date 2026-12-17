import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-styling',
  title: { en: 'Styling Components', gu: 'Components ને Style આપવી' },
  summary: { en: 'Style one component without breaking the others, and build themes with CSS variables.', gu: 'બીજાને બગાડ્યા વગર એક component ને style આપો, અને CSS variables થી theme બનાવો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Each Angular component can have its own CSS in `styles` (or in a file with `styleUrl`). By default these rules work **only inside that component**. This is called **view encapsulation**.',
        gu: 'દરેક Angular component ની પોતાની CSS `styles` માં (કે `styleUrl` વાળી file માં) હોઈ શકે. Default રીતે આ rules **ફક્ત તે component ની અંદર** જ લાગે છે. તેને **view encapsulation** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Normal CSS is global. If one developer writes `p { color: red }`, every paragraph in the whole website turns red. In a big app with many developers this is a disaster. Encapsulation keeps each style at home.',
        gu: 'સાદી CSS global હોય છે. એક developer `p { color: red }` લખે તો આખી website ના બધા paragraph લાલ થઈ જાય. ઘણા developers વાળી મોટી app માં આ મોટી મુશ્કેલી છે. Encapsulation દરેક style ને પોતાના ઘરમાં રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Painting your own flat does not change your neighbour\'s walls. But the colour theme chosen by the building society (a **CSS variable**) can be used by every flat.',
        gu: 'તમારા flat ને રંગવાથી પાડોશીની દીવાલ બદલાતી નથી. પણ society એ નક્કી કરેલો theme રંગ (**CSS variable**) દરેક flat વાપરી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: 'With the default setting Angular adds a hidden attribute to the elements of a component and to its CSS selectors, so `p` really becomes something like `p[_ngcontent-abc]`. You do not write this yourself.',
        gu: 'Default setting માં Angular component ના elements પર અને તેના CSS selectors પર એક છૂપું attribute ઉમેરે છે, એટલે `p` ખરેખર `p[_ngcontent-abc]` જેવું બની જાય છે. આ તમારે લખવાનું નથી.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'ViewEncapsulation', gu: 'ViewEncapsulation' },
        { en: 'What happens', gu: 'શું થાય છે' },
      ],
      rows: [
        [{ en: 'Emulated (default)', gu: 'Emulated (default)' }, { en: 'Styles stay inside, using hidden attributes. Global CSS can still reach in.', gu: 'છૂપાં attributes થી styles અંદર રહે છે. Global CSS હજી અંદર પહોંચી શકે છે.' }],
        [{ en: 'None', gu: 'None' }, { en: 'Styles become global.', gu: 'Styles global બની જાય છે.' }],
        [{ en: 'ShadowDom', gu: 'ShadowDom' }, { en: 'Uses the browser\'s real Shadow DOM. Outside CSS rules cannot reach in.', gu: 'Browser નું સાચું Shadow DOM વાપરે છે. બહારના CSS rules અંદર પહોંચતા નથી.' }],
        [{ en: 'ExperimentalIsolatedShadowDom', gu: 'ExperimentalIsolatedShadowDom' }, { en: 'A stricter Shadow DOM mode. It is **experimental**, so avoid it in real projects.', gu: 'વધુ કડક Shadow DOM mode. તે **experimental** છે, એટલે સાચા project માં ટાળો.' }],
      ],
    },
    { type: 'h', text: { en: 'Special selectors and bindings', gu: 'ખાસ selectors અને bindings' } },
    {
      type: 'list',
      items: [
        { en: '`:host` styles the component\'s own tag, for example `app-card` itself.', gu: '`:host` component ના પોતાના tag ને style આપે છે, જેમ કે `app-card` પોતે.' },
        { en: '`:host(.active)` applies only when that tag has the class `active`.', gu: '`:host(.active)` તે tag પર `active` class હોય ત્યારે જ લાગે છે.' },
        { en: 'A custom element is `inline` by default, so `:host { display: block; }` is very common.', gu: 'Custom element default રીતે `inline` હોય છે, એટલે `:host { display: block; }` બહુ સામાન્ય છે.' },
        { en: '`[class.done]="isDone()"` adds a class when the value is true. `[style.width.%]="progress()"` sets one style.', gu: '`[class.done]="isDone()"` value true હોય ત્યારે class ઉમેરે છે. `[style.width.%]="progress()"` એક style સેટ કરે છે.' },
        { en: '**CSS variables** such as `--brand` pass **through** encapsulation, so a parent can theme a child.', gu: '`--brand` જેવા **CSS variables** encapsulation ની **આરપાર** જાય છે, એટલે parent child ની theme બદલી શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'In older code you may see `[ngClass]`, `[ngStyle]` and `::ng-deep`. Prefer `[class.x]` and `[style.x]`. `::ng-deep` is discouraged because it breaks encapsulation.',
        gu: 'જૂના કોડમાં `[ngClass]`, `[ngStyle]` અને `::ng-deep` દેખાઈ શકે. `[class.x]` અને `[style.x]` વાપરવા સારા. `::ng-deep` encapsulation તોડે છે એટલે તે વાપરવાની સલાહ નથી.',
      },
    },
    { type: 'h', text: { en: 'When to use what', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Look of one component: component `styles`.', gu: 'એક component નો દેખાવ: component ની `styles`.' },
        { en: 'Fonts, reset and theme variables for the whole app: the global `src/styles.css`.', gu: 'આખી app ના fonts, reset અને theme variables: global `src/styles.css`.' },
        { en: 'Letting a parent customise a child: CSS variables.', gu: 'Parent ને child બદલવા દેવું: CSS variables.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing a rule in the parent and expecting it to style an element **inside** the child. With encapsulation it does not.', gu: 'Parent માં rule લખીને માનવું કે child ની **અંદરના** element ને style મળશે. Encapsulation ને લીધે મળતી નથી.' },
        { en: 'Giving height or margin to the host without `display: block`, so it seems to do nothing.', gu: '`display: block` વગર host ને height કે margin આપવું, એટલે અસર દેખાતી નથી.' },
        { en: 'Using `ViewEncapsulation.None` to solve a small problem. Its styles then leak to the whole app.', gu: 'નાની મુશ્કેલી માટે `ViewEncapsulation.None` વાપરવું. પછી તેની styles આખી app માં ફેલાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Styles stay at home', gu: 'ઉદાહરણ 1: Styles પોતાના ઘરમાં રહે છે' } },
    {
      type: 'p',
      text: {
        en: 'The child makes its paragraph green and bold. The paragraph in the root component is not touched.',
        gu: 'Child પોતાના paragraph ને લીલો અને bold કરે છે. Root component ના paragraph ને કંઈ અસર થતી નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-child',
  template: \`<p>I am green (child)</p>\`,
  styles: \`p { color: green; font-weight: bold; }\`,
})
export class Child {}

@Component({
  selector: 'app-root',
  imports: [Child],
  template: \`
    <app-child />
    <p>I am normal (parent)</p>
  \`,
})
export class App {}`,
      output: `I am green (child)
I am normal (parent)`,
    },
    { type: 'h', text: { en: 'Example 2: Style the host tag', gu: 'ઉદાહરણ 2: Host tag ને style' } },
    {
      type: 'p',
      text: {
        en: '`:host` draws a box around the whole component. `:host(.urgent)` turns the box red when the parent adds that class.',
        gu: '`:host` આખા component ની ફરતે box દોરે છે. Parent `urgent` class ઉમેરે ત્યારે `:host(.urgent)` box ને લાલ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, input } from '@angular/core';

@Component({
  selector: 'app-notice',
  template: \`{{ message() }}\`,
  styles: \`
    :host {
      display: block;
      border: 2px solid steelblue;
      padding: 8px;
      margin-bottom: 8px;
    }
    :host(.urgent) {
      border-color: crimson;
      color: crimson;
    }
  \`,
})
export class Notice {
  message = input('');
}

@Component({
  selector: 'app-root',
  imports: [Notice],
  template: \`
    <app-notice message="Library opens at 9" />
    <app-notice class="urgent" message="Fees due today" />
  \`,
})
export class App {}`,
      output: `Library opens at 9
Fees due today`,
    },
    { type: 'h', text: { en: 'Example 3: Theme a child with CSS variables', gu: 'ઉદાહરણ 3: CSS variables થી child ની theme' } },
    {
      type: 'p',
      text: {
        en: 'The button uses `var(--brand, steelblue)`. The second value is used when nobody sets the variable. A parent can change the colour without knowing what is inside the child.',
        gu: 'Button `var(--brand, steelblue)` વાપરે છે. કોઈ variable સેટ ન કરે ત્યારે બીજી value વપરાય છે. Child ની અંદર શું છે તે જાણ્યા વગર parent રંગ બદલી શકે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, input } from '@angular/core';

@Component({
  selector: 'app-pay',
  template: \`<button>{{ label() }}</button>\`,
  styles: \`
    button {
      background: var(--brand, steelblue);
      color: white;
      border: 0;
      border-radius: 6px;
      padding: 8px 16px;
    }
  \`,
})
export class PayButton {
  label = input('Pay');
}

@Component({
  selector: 'app-root',
  imports: [PayButton],
  template: \`
    <div><app-pay label="Pay now" /></div>
    <div class="festival"><app-pay label="Pay with offer" /></div>
  \`,
  styles: \`.festival { --brand: darkorange; margin-top: 8px; }\`,
})
export class App {}`,
      output: `Pay now
Pay with offer`,
    },
    {
      type: 'p',
      text: {
        en: 'The first button is blue and the second one is orange.',
        gu: 'પહેલું button વાદળી અને બીજું કેસરી દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Class and style bindings', gu: 'ઉદાહરણ 4: Class અને style bindings' } },
    {
      type: 'p',
      text: {
        en: 'The look follows the data. A signal holds the progress, and the width and the class change with it.',
        gu: 'દેખાવ data ની પાછળ ચાલે છે. Signal માં progress છે, અને તેની સાથે width અને class બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div class="track">
      <div class="bar" [style.width.%]="progress()" [class.done]="done()"></div>
    </div>
    <p>Progress: {{ progress() }}%</p>
    <p>{{ done() ? 'Completed' : 'In progress' }}</p>
    <div><button (click)="add()">Study more</button></div>
  \`,
  styles: \`
    .track { background: gainsboro; height: 12px; }
    .bar { background: orange; height: 100%; }
    .bar.done { background: seagreen; }
  \`,
})
export class App {
  progress = signal(60);
  done = computed(() => this.progress() >= 100);

  add(): void {
    this.progress.update((value) => Math.min(100, value + 20));
  }
}`,
      output: `Progress: 60%
In progress
Study more`,
    },
    {
      type: 'p',
      text: {
        en: 'Press **Study more** twice. The bar grows to 100%, turns green and the text becomes "Completed".',
        gu: '**Study more** બે વાર દબાવો. Bar 100% થાય છે, લીલી બને છે અને લખાણ "Completed" થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Encapsulation modes and a theme switch', gu: 'ઉદાહરણ 5: Encapsulation modes અને theme switch' } },
    {
      type: 'p',
      text: {
        en: 'A realistic mix: one component uses `ShadowDom` for a fully protected badge, and the root switches a light or dark theme with variables. The variables reach even inside the Shadow DOM.',
        gu: 'એક વાસ્તવિક મિશ્રણ: એક component પૂરા સુરક્ષિત badge માટે `ShadowDom` વાપરે છે, અને root variables થી light કે dark theme બદલે છે. Variables Shadow DOM ની અંદર પણ પહોંચે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, ViewEncapsulation, signal } from '@angular/core';

@Component({
  selector: 'app-badge',
  template: \`<span class="badge">Verified seller</span>\`,
  styles: \`
    .badge {
      border: 1px solid var(--text);
      color: var(--text);
      border-radius: 12px;
      padding: 2px 10px;
    }
  \`,
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class Badge {}

@Component({
  selector: 'app-root',
  imports: [Badge],
  template: \`
    <section [class.dark]="dark()">
      <h3>Shop profile</h3>
      <app-badge />
      <p>Theme: {{ dark() ? 'dark' : 'light' }}</p>
      <div><button (click)="dark.set(!dark())">Switch theme</button></div>
    </section>
  \`,
  styles: \`
    section {
      --text: black;
      --page: white;
      background: var(--page);
      color: var(--text);
      padding: 12px;
    }
    section.dark {
      --text: white;
      --page: #222;
    }
  \`,
})
export class App {
  dark = signal(false);
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The screen shows the heading, the badge, "Theme: light" and a button. Pressing **Switch theme** changes the background, the text and the badge together.',
        gu: 'Screen પર heading, badge, "Theme: light" અને button દેખાય છે. **Switch theme** દબાવતાં background, લખાણ અને badge એકસાથે બદલાય છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Keep the default **Emulated** mode. Change it only when you have a clear reason.',
        gu: 'Default **Emulated** mode જ રાખો. સ્પષ્ટ કારણ હોય ત્યારે જ બદલો.',
      },
    },
  ],
  questions: [],
};
