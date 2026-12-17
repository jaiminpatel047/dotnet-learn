import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-directives',
  title: { en: 'Directives', gu: 'Directives' },
  summary: {
    en: 'Add behaviour to elements with ngClass, ngStyle and ngModel, and read the old *ngIf and *ngFor.',
    gu: 'ngClass, ngStyle અને ngModel થી elements માં વર્તન ઉમેરો, અને જૂના *ngIf તથા *ngFor વાંચતાં શીખો.',
  },
  difficulty: 'Medium',
  minutes: 24,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **directive** is a class that adds something to an element in a template: a look, a behaviour, or the power to add and remove it. You write it like an attribute of the element.',
        gu: '**Directive** એ template ના element માં કંઈક ઉમેરતો class છે: દેખાવ, વર્તન, કે તેને ઉમેરવા-કાઢવાની શક્તિ. તેને element ના attribute ની જેમ લખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The same behaviour is often needed on many elements, such as highlighting on mouse over. A directive lets you write it once and attach it anywhere, without creating a new component.',
        gu: 'ઘણા elements પર એક જ વર્તન જોઈએ છે, જેમ કે mouse ઉપર લાવતાં highlight. Directive થી તે એક વાર લખી, નવો component બનાવ્યા વગર ગમે ત્યાં લગાવી શકાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A component is a whole toy. A directive is a sticker or a battery pack that you attach to a toy you already have. The toy stays the same, but it now looks or acts differently.',
        gu: 'Component આખું રમકડું છે. Directive એ તમારા રમકડા પર લગાવાતું sticker કે battery છે. રમકડું એ જ રહે, પણ દેખાવ કે વર્તન બદલાય.',
      },
    },
    { type: 'h', text: { en: 'Kinds of directive', gu: 'Directive ના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'What it does', gu: 'શું કરે છે' },
        { en: 'Examples', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'Component', gu: 'Component' }, { en: 'A directive that has its own template.', gu: 'પોતાના template વાળું directive.' }, { en: '`app-card`', gu: '`app-card`' }],
        [{ en: 'Attribute', gu: 'Attribute' }, { en: 'Changes how an existing element looks or behaves.', gu: 'હાજર element નો દેખાવ કે વર્તન બદલે.' }, { en: '`ngClass`, `ngStyle`, `ngModel`', gu: '`ngClass`, `ngStyle`, `ngModel`' }],
        [{ en: 'Structural', gu: 'Structural' }, { en: 'Adds or removes elements. Written with `*`.', gu: 'Elements ઉમેરે કે કાઢે. `*` સાથે લખાય.' }, { en: '`*ngIf`, `*ngFor`', gu: '`*ngIf`, `*ngFor`' }],
      ],
    },
    { type: 'h', text: { en: 'The built-in ones', gu: 'તૈયાર directives' } },
    {
      type: 'list',
      items: [
        { en: '`ngClass`: add or remove several CSS classes together. Import `NgClass`.', gu: '`ngClass`: ઘણા CSS classes એકસાથે ઉમેરે કે કાઢે. `NgClass` import કરો.' },
        { en: '`ngStyle`: set several styles together. Import `NgStyle`.', gu: '`ngStyle`: ઘણી styles એકસાથે મૂકે. `NgStyle` import કરો.' },
        { en: '`ngModel`: keep a form field and a value the same. Import `FormsModule`.', gu: '`ngModel`: form field અને value સરખાં રાખે. `FormsModule` import કરો.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'For one or a few classes or styles, plain `[class]`, `[class.name]` and `[style.name]` bindings are the recommended way and need no import. `ngClass` and `ngStyle` still work and you will meet them often.',
        gu: 'એક કે થોડા classes કે styles માટે સાદા `[class]`, `[class.name]` અને `[style.name]` bindings સૂચવેલી રીત છે અને import ની જરૂર નથી. `ngClass` અને `ngStyle` હજી ચાલે છે અને ઘણી વાર દેખાશે.',
      },
    },
    { type: 'h', text: { en: 'Old and new control flow', gu: 'જૂનું અને નવું control flow' } },
    {
      type: 'table',
      head: [
        { en: 'Old (deprecated since Angular 20)', gu: 'જૂનું (Angular 20 થી deprecated)' },
        { en: 'New', gu: 'નવું' },
      ],
      rows: [
        [{ en: '`*ngIf="ok"`', gu: '`*ngIf="ok"`' }, { en: '`@if (ok) { }`', gu: '`@if (ok) { }`' }],
        [{ en: '`*ngFor="let x of list"`', gu: '`*ngFor="let x of list"`' }, { en: '`@for (x of list; track x.id) { }`', gu: '`@for (x of list; track x.id) { }`' }],
        [{ en: '`[ngSwitch]` with `*ngSwitchCase`', gu: '`*ngSwitchCase` સાથે `[ngSwitch]`' }, { en: '`@switch` with `@case`', gu: '`@case` સાથે `@switch`' }],
      ],
    },
    { type: 'h', text: { en: 'How your own directive works', gu: 'તમારું directive કેવી રીતે ચાલે' } },
    {
      type: 'p',
      text: {
        en: 'Mark a class with `@Directive` and give it a selector in square brackets, such as `[appHighlight]`. Use `host` to bind classes, styles and events of the element it sits on. Then add it to `imports` where you use it.',
        gu: 'Class પર `@Directive` લગાવો અને `[appHighlight]` જેવો ચોરસ કૌંસ વાળો selector આપો. જે element પર બેસે તેના classes, styles અને events `host` થી જોડો. પછી વાપરો ત્યાં `imports` માં ઉમેરો.',
      },
    },
    { type: 'h', text: { en: 'When to use', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use a component when you need new HTML. Use a directive when you only want to add behaviour to HTML that already exists.',
        gu: 'નવું HTML જોઈએ ત્યારે component વાપરો. હાજર HTML માં ફક્ત વર્તન ઉમેરવું હોય ત્યારે directive વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting to import `NgClass`, `NgStyle`, `FormsModule` or your own directive.', gu: '`NgClass`, `NgStyle`, `FormsModule` કે પોતાનું directive import કરવાનું ભૂલવું.' },
        { en: 'Putting `*ngIf` and `*ngFor` on the same element. Angular allows only one structural directive there. Use `ng-container`, or better, the `@` blocks.', gu: 'એક જ element પર `*ngIf` અને `*ngFor` મૂકવાં. ત્યાં એક જ structural directive ચાલે. `ng-container` વાપરો, કે વધુ સારું, `@` blocks.' },
        { en: 'Using `ngModel` inside a `<form>` without a `name` attribute. This gives an error when the page runs.', gu: '`<form>` ની અંદર `name` attribute વગર `ngModel` વાપરવું. Page ચાલે ત્યારે error આવે છે.' },
        { en: 'Changing the element with `document` code. Use `host` bindings.', gu: '`document` વાળા કોડથી element બદલવું. `host` bindings વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: ngClass', gu: 'ઉદાહરણ 1: ngClass' } },
    {
      type: 'p',
      text: {
        en: 'Give `ngClass` an object. Each key is a class name, and the class is added when its value is `true`.',
        gu: '`ngClass` ને object આપો. દરેક key class નું નામ છે, અને value `true` હોય તો તે class ઉમેરાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [NgClass],
  template: \`
    <div [ngClass]="{ pass: marks() >= 35, fail: marks() < 35, top: marks() >= 90 }">
      Marks: {{ marks() }}
    </div>
  \`,
  styles: \`
    .pass { color: green; }
    .fail { color: red; }
    .top { font-weight: bold; }
  \`,
})
export class App {
  protected readonly marks = signal(93);
}`,
      output: 'Marks: 93',
    },
    {
      type: 'p',
      text: {
        en: 'The line is green and bold, because both `pass` and `top` are true.',
        gu: 'Line લીલી અને ઘાટી દેખાય છે, કારણ કે `pass` અને `top` બંને true છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: ngStyle', gu: 'ઉદાહરણ 2: ngStyle' } },
    {
      type: 'p',
      text: {
        en: '`ngStyle` sets several styles from an object. Adding `.px` to a key gives the unit.',
        gu: '`ngStyle` object પરથી ઘણી styles મૂકે છે. Key ની પાછળ `.px` ઉમેરવાથી એકમ મળે છે.',
      },
    },
    {
      type: 'code',
      code: `import { NgStyle } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [NgStyle],
  template: \`
    <div [ngStyle]="{ 'font-size.px': size(), color: 'teal' }">Readable text</div>
    <div>Size: {{ size() }} px</div>
    <div><button (click)="bigger()">Bigger</button></div>
  \`,
})
export class App {
  protected readonly size = signal(16);

  protected bigger(): void {
    this.size.update((s) => s + 2);
  }
}`,
      output: `Readable text
Size: 16 px
Bigger`,
    },
    {
      type: 'p',
      text: {
        en: 'Each click makes the first line 2 px larger. The same can be written as `[style.font-size.px]="size()"`.',
        gu: 'દરેક click પહેલી line ને 2 px મોટી કરે છે. આ જ `[style.font-size.px]="size()"` તરીકે પણ લખી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Example 3: ngModel basics', gu: 'ઉદાહરણ 3: ngModel નો પરિચય' } },
    {
      type: 'p',
      text: {
        en: '`ngModel` works with text boxes, checkboxes and drop-down lists. `[(ngModel)]` keeps the field and the signal equal.',
        gu: '`ngModel` text box, checkbox અને drop-down સાથે ચાલે છે. `[(ngModel)]` field અને signal ને સરખા રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  template: \`
    <div><input [(ngModel)]="name" /></div>
    <div>
      <label><input type="checkbox" [(ngModel)]="wantsTea" /> Tea</label>
    </div>
    <div>
      <select [(ngModel)]="city">
        <option value="Surat">Surat</option>
        <option value="Rajkot">Rajkot</option>
      </select>
    </div>

    <p>{{ name() }} from {{ city() }}, tea: {{ wantsTea() ? 'yes' : 'no' }}</p>
  \`,
})
export class App {
  protected readonly name = signal('Ravi');
  protected readonly wantsTea = signal(true);
  protected readonly city = signal('Surat');
}`,
    },
    {
      type: 'p',
      text: {
        en: 'At first the sentence reads `Ravi from Surat, tea: yes`. Change any field and the sentence changes at once.',
        gu: 'શરૂઆતમાં વાક્ય `Ravi from Surat, tea: yes` છે. કોઈ પણ field બદલો તો વાક્ય તરત બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Reading the old *ngIf and *ngFor', gu: 'ઉદાહરણ 4: જૂના *ngIf અને *ngFor વાંચવા' } },
    {
      type: 'p',
      text: {
        en: 'This is the **legacy** style, shown so you can understand older projects. Do not use it in new code. `ng-template` holds the "else" part.',
        gu: 'આ **જૂની (legacy)** રીત છે, જૂના projects સમજવા માટે બતાવી છે. નવા કોડમાં ન વાપરો. `ng-template` "else" વાળો ભાગ રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `import { NgFor, NgIf } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [NgFor, NgIf],
  template: \`
    <div *ngIf="fruits().length > 0; else nothing">Fruits today:</div>
    <ng-template #nothing><div>No fruits today.</div></ng-template>

    <ul>
      <li *ngFor="let fruit of fruits(); let i = index">{{ i + 1 }}. {{ fruit }}</li>
    </ul>
  \`,
})
export class App {
  protected readonly fruits = signal(['Mango', 'Banana']);
}`,
      output: `Fruits today:
1. Mango
2. Banana`,
    },
    {
      type: 'p',
      text: {
        en: 'The `*` is a short form. Angular rewrites it into an `ng-template` around the element. The CLI command `ng generate @angular/core:control-flow` can convert old templates to the new blocks.',
        gu: '`*` એ ટૂંકું રૂપ છે. Angular તેને element ની ફરતે `ng-template` માં ફેરવે છે. CLI command `ng generate @angular/core:control-flow` જૂનાં templates ને નવા blocks માં ફેરવી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Your own highlight directive', gu: 'ઉદાહરણ 5: પોતાનું highlight directive' } },
    {
      type: 'p',
      text: {
        en: 'A realistic reusable behaviour: a row is coloured while the mouse is over it. The colour is given as an input with the same name as the selector.',
        gu: 'એક વાસ્તવિક, ફરી વપરાય તેવું વર્તન: mouse ઉપર હોય ત્યારે row રંગાય છે. રંગ selector જેવા જ નામના input થી અપાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '[style.background-color]': 'active() ? appHighlight() : null',
    '(mouseenter)': 'active.set(true)',
    '(mouseleave)': 'active.set(false)',
  },
})
class Highlight {
  readonly appHighlight = input('yellow');
  protected readonly active = signal(false);
}

@Component({
  selector: 'app-root',
  imports: [Highlight],
  template: \`
    <h3>Menu</h3>
    <div appHighlight="khaki">Dhokla</div>
    <div appHighlight="lightgreen">Thepla</div>
    <div appHighlight="lightblue">Chaas</div>
  \`,
})
export class App {}`,
      output: `Menu
Dhokla
Thepla
Chaas`,
    },
    {
      type: 'list',
      items: [
        { en: 'Move the mouse over a row and it gets its colour. Move away and the colour goes.', gu: 'Row પર mouse લાવો તો રંગ આવે. દૂર કરો તો રંગ જાય.' },
        { en: 'Older code uses `@HostBinding` and `@HostListener` for what `host` does here.', gu: 'અહીં `host` જે કરે છે તે માટે જૂનો કોડ `@HostBinding` અને `@HostListener` વાપરે છે.' },
        { en: '`ng g directive highlight` creates the starting file for you.', gu: '`ng g directive highlight` શરૂઆતની file બનાવી આપે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Start your own selectors with a prefix such as `app`, so they never clash with real HTML attributes.',
        gu: 'પોતાના selectors `app` જેવા prefix થી શરૂ કરો, જેથી સાચા HTML attributes સાથે ક્યારેય ન ટકરાય.',
      },
    },
  ],
  questions: [],
};
