import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-templates-binding',
  title: { en: 'Templates and data binding', gu: 'Templates અને data binding' },
  summary: {
    en: 'Connect the class and the HTML: show values, set properties, react to events and sync inputs.',
    gu: 'Class અને HTML ને જોડો: values બતાવો, properties મૂકો, events સાંભળો અને inputs સરખા રાખો.',
  },
  difficulty: 'Medium',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **template** is the HTML of a component. **Data binding** is the connection between that HTML and the class. When the data changes, the screen follows. When the user does something, the class hears about it.',
        gu: '**Template** એ component નું HTML છે. **Data binding** એ HTML અને class વચ્ચેનું જોડાણ છે. Data બદલાય તો screen બદલાય. User કંઈ કરે તો class ને ખબર પડે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without binding you would find each element yourself and change its text, colour and state by hand, and you would surely forget some. With binding you describe the rule once.',
        gu: 'Binding વગર દરેક element જાતે શોધી તેનું લખાણ, રંગ અને સ્થિતિ હાથે બદલવાં પડે, અને કંઈક તો ભૂલાય જ. Binding માં નિયમ એક વાર લખો છો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A cricket scoreboard is connected to the score. Nobody repaints the board after each run. Pressing a switch to turn on a fan is the other direction: your action reaches the system.',
        gu: 'Cricket નું scoreboard score સાથે જોડાયેલું છે. દરેક run પછી કોઈ board ફરી રંગતું નથી. પંખો ચાલુ કરવા switch દબાવવી એ બીજી દિશા છે: તમારી ક્રિયા system સુધી પહોંચે છે.',
      },
    },
    { type: 'h', text: { en: 'Kinds of binding', gu: 'Binding ના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'Syntax', gu: 'Syntax' },
        { en: 'Direction', gu: 'દિશા' },
      ],
      rows: [
        [{ en: 'Interpolation', gu: 'Interpolation' }, { en: '`{{ name() }}`', gu: '`{{ name() }}`' }, { en: 'Class to screen', gu: 'Class થી screen' }],
        [{ en: 'Property', gu: 'Property' }, { en: '`[disabled]="busy()"`', gu: '`[disabled]="busy()"`' }, { en: 'Class to screen', gu: 'Class થી screen' }],
        [{ en: 'Attribute', gu: 'Attribute' }, { en: '`[attr.colspan]="2"`', gu: '`[attr.colspan]="2"`' }, { en: 'Class to screen', gu: 'Class થી screen' }],
        [{ en: 'Class', gu: 'Class' }, { en: '`[class.active]="on()"`', gu: '`[class.active]="on()"`' }, { en: 'Class to screen', gu: 'Class થી screen' }],
        [{ en: 'Style', gu: 'Style' }, { en: '`[style.width.px]="size()"`', gu: '`[style.width.px]="size()"`' }, { en: 'Class to screen', gu: 'Class થી screen' }],
        [{ en: 'Event', gu: 'Event' }, { en: '`(click)="save()"`', gu: '`(click)="save()"`' }, { en: 'Screen to class', gu: 'Screen થી class' }],
        [{ en: 'Two-way', gu: 'Two-way' }, { en: '`[(ngModel)]="name"`', gu: '`[(ngModel)]="name"`' }, { en: 'Both ways', gu: 'બંને તરફ' }],
      ],
    },
    { type: 'h', text: { en: 'Property or attribute?', gu: 'Property કે attribute?' } },
    {
      type: 'p',
      text: {
        en: 'An **attribute** is written in the HTML text. A **property** belongs to the live element object in the browser. `[value]` and `[disabled]` set properties. Some things, such as `aria-label` style names, `colspan` or your own `data-` names, are set with `[attr.name]`. If the value is `null`, the attribute is removed.',
        gu: '**Attribute** HTML ના લખાણમાં લખાય છે. **Property** browser ના જીવંત element object ની હોય છે. `[value]` અને `[disabled]` property મૂકે છે. `aria-label` જેવાં નામ, `colspan` કે તમારાં `data-` નામ `[attr.name]` થી મુકાય છે. Value `null` હોય તો attribute નીકળી જાય છે.',
      },
    },
    { type: 'h', text: { en: 'The brackets', gu: 'કૌંસ' } },
    {
      type: 'list',
      items: [
        { en: '`[ ]` square: data goes **into** the element.', gu: '`[ ]` ચોરસ: data element **માં જાય** છે.' },
        { en: '`( )` round: an event comes **out** of the element.', gu: '`( )` ગોળ: element **માંથી** event આવે છે.' },
        { en: '`[( )]` both: in and out together. It is nicknamed **banana in a box**.', gu: '`[( )]` બંને: અંદર અને બહાર સાથે. તેને **banana in a box** કહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'How two-way binding works', gu: 'Two-way binding કેવી રીતે ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: '`[(ngModel)]` needs `FormsModule` in `imports`. You can bind it directly to a signal, without `()`. For your own components, `model()` creates a two-way value that the parent binds with `[( )]`.',
        gu: '`[(ngModel)]` માટે `imports` માં `FormsModule` જોઈએ. તેને `()` વગર સીધા signal સાથે જોડી શકાય. તમારા પોતાના components માટે `model()` two-way value બનાવે છે, જેને parent `[( )]` થી જોડે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે કયું' } },
    {
      type: 'list',
      items: [
        { en: 'Text on the screen: interpolation.', gu: 'Screen પર લખાણ: interpolation.' },
        { en: 'Turning a button off, setting an image address: property binding.', gu: 'Button બંધ કરવું, image નું address મૂકવું: property binding.' },
        { en: 'Showing a state such as selected or error: class or style binding.', gu: 'Selected કે error જેવી સ્થિતિ બતાવવી: class કે style binding.' },
        { en: 'Clicks and key presses: event binding.', gu: 'Click અને key દબાવવી: event binding.' },
        { en: 'Form fields: two-way binding.', gu: 'Form ના fields: two-way binding.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `disabled="{{ busy() }}"` or `disabled="false"`. Any `disabled` text still disables. Use `[disabled]="busy()"`.', gu: '`disabled="false"` લખવું. `disabled` લખાણ ગમે તે હોય, element બંધ જ રહે છે. `[disabled]="busy()"` વાપરો.' },
        { en: 'Forgetting `FormsModule` when using `ngModel`.', gu: '`ngModel` વાપરતી વખતે `FormsModule` ભૂલવું.' },
        { en: 'Doing heavy work inside the template. Use a `computed` signal instead.', gu: 'Template માં ભારે કામ કરવું. તેના બદલે `computed` signal વાપરો.' },
        { en: 'Writing `[(ngModel)]="name()"`. For two-way binding give the signal itself: `[(ngModel)]="name"`.', gu: '`[(ngModel)]="name()"` લખવું. Two-way binding માં signal પોતે આપો: `[(ngModel)]="name"`.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Interpolation', gu: 'ઉદાહરણ 1: Interpolation' } },
    {
      type: 'p',
      text: {
        en: 'Inside `{{ }}` you can write a value, a small calculation or a method call. `computed` creates a value that is worked out from other signals.',
        gu: '`{{ }}` માં value, નાની ગણતરી કે method call લખી શકાય. `computed` બીજા signals પરથી ગણાતી value બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div>Item: {{ item() }}</div>
    <div>Rate: {{ rate() }}</div>
    <div>Quantity: {{ quantity() }}</div>
    <div>Total: {{ total() }}</div>
    <div>In capitals: {{ item().toUpperCase() }}</div>
  \`,
})
export class App {
  protected readonly item = signal('Notebook');
  protected readonly rate = signal(40);
  protected readonly quantity = signal(3);
  protected readonly total = computed(() => this.rate() * this.quantity());
}`,
      output: `Item: Notebook
Rate: 40
Quantity: 3
Total: 120
In capitals: NOTEBOOK`,
    },
    { type: 'h', text: { en: 'Example 2: Property and attribute binding', gu: 'ઉદાહરણ 2: Property અને attribute binding' } },
    {
      type: 'p',
      text: {
        en: 'The button is disabled while there is no stock. `[attr.data-stock]` puts a value on the element as an attribute, and `[title]` sets the tooltip text.',
        gu: 'Stock ન હોય ત્યારે button બંધ રહે છે. `[attr.data-stock]` element પર attribute મૂકે છે, અને `[title]` tooltip નું લખાણ મૂકે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div [attr.data-stock]="stock()">Stock: {{ stock() }}</div>
    <div>
      <button [disabled]="stock() === 0" [title]="hint" (click)="buy()">Buy</button>
    </div>
  \`,
})
export class App {
  protected readonly stock = signal(2);
  protected readonly hint = 'Buy one piece';

  protected buy(): void {
    this.stock.update((s) => s - 1);
  }
}`,
      output: `Stock: 2
Buy`,
    },
    {
      type: 'p',
      text: {
        en: 'After two clicks the stock is 0 and the **Buy** button turns grey and stops working.',
        gu: 'બે click પછી stock 0 થાય છે અને **Buy** button ઝાંખું થઈ બંધ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Class and style binding', gu: 'ઉદાહરણ 3: Class અને style binding' } },
    {
      type: 'p',
      text: {
        en: 'A progress bar. The width comes from a number, and the colour class is added only when the work is complete.',
        gu: 'એક progress bar. પહોળાઈ number પરથી આવે છે, અને કામ પૂરું થાય ત્યારે જ રંગ વાળો class ઉમેરાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div class="track">
      <div class="bar" [style.width.%]="percent()" [class.done]="complete()"></div>
    </div>
    <div>{{ percent() }}% completed</div>
    <div><button (click)="more()">Add 20%</button></div>
  \`,
  styles: \`
    .track { background: #eee; width: 200px; }
    .bar { height: 12px; background: orange; }
    .bar.done { background: green; }
  \`,
})
export class App {
  protected readonly percent = signal(60);
  protected readonly complete = computed(() => this.percent() === 100);

  protected more(): void {
    this.percent.update((p) => Math.min(p + 20, 100));
  }
}`,
      output: `60% completed
Add 20%`,
    },
    {
      type: 'p',
      text: {
        en: 'Two clicks fill the bar to 100% and it changes from orange to green.',
        gu: 'બે click થી bar 100% ભરાય છે અને રંગ કેસરીમાંથી લીલો થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Events and template variables', gu: 'ઉદાહરણ 4: Events અને template variables' } },
    {
      type: 'p',
      text: {
        en: '`#box` gives the input a name inside the template, so we can read `box.value`. `(keyup.enter)` listens only for the Enter key.',
        gu: '`#box` input ને template માં નામ આપે છે, જેથી `box.value` વાંચી શકાય. `(keyup.enter)` ફક્ત Enter key સાંભળે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div>
      <input #box placeholder="Type a task" (keyup.enter)="add(box.value); box.value = ''" />
      <button (click)="add(box.value); box.value = ''">Add</button>
    </div>
    <div>Last task: {{ last() }}</div>
    <div>Tasks added: {{ count() }}</div>
  \`,
})
export class App {
  protected readonly last = signal('none');
  protected readonly count = signal(0);

  protected add(text: string): void {
    const task = text.trim();
    if (!task) {
      return;
    }
    this.last.set(task);
    this.count.update((c) => c + 1);
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'At first the screen shows `Last task: none` and `Tasks added: 0`. Type a task and press Enter, and both lines change. Empty text is ignored.',
        gu: 'શરૂઆતમાં `Last task: none` અને `Tasks added: 0` દેખાય છે. Task લખી Enter દબાવો તો બંને lines બદલાય છે. ખાલી લખાણ અવગણાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Two-way binding with ngModel and model()', gu: 'ઉદાહરણ 5: ngModel અને model() થી two-way binding' } },
    {
      type: 'p',
      text: {
        en: 'A small fee form. The name uses `ngModel`. The month picker is our own component with `model()`, so the parent and child always have the same number.',
        gu: 'ફીનું નાનું form. નામ માટે `ngModel` છે. મહિના પસંદ કરવાનો ભાગ `model()` વાળો આપણો component છે, એટલે parent અને child પાસે હંમેશાં એક જ number રહે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-stepper',
  template: \`
    <button (click)="change(-1)">-</button>
    <span> {{ value() }} </span>
    <button (click)="change(1)">+</button>
  \`,
})
class Stepper {
  readonly value = model(1);

  protected change(step: number): void {
    this.value.update((v) => Math.max(1, v + step));
  }
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, Stepper],
  template: \`
    <div><input [(ngModel)]="name" /></div>
    <app-stepper [(value)]="months" />
    <p>{{ name() }} pays {{ fee() }} for {{ months() }} month(s).</p>
  \`,
})
export class App {
  protected readonly name = signal('Asha');
  protected readonly months = signal(2);
  protected readonly fee = computed(() => this.months() * 500);
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'At first it reads `Asha pays 1000 for 2 month(s).`', gu: 'શરૂઆતમાં `Asha pays 1000 for 2 month(s).` વંચાય છે.' },
        { en: 'Typing in the box changes the name at once.', gu: 'Box માં type કરતાં નામ તરત બદલાય છે.' },
        { en: 'Pressing `+` changes `months` in the child **and** the parent, so the fee updates.', gu: '`+` દબાવતાં child **અને** parent બંનેમાં `months` બદલાય છે, એટલે ફી બદલાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If a value can be calculated from other values, do not store it. Use `computed`, and it can never be out of date.',
        gu: 'બીજી values પરથી ગણી શકાય તેવી value સંગ્રહો નહીં. `computed` વાપરો, તે ક્યારેય જૂની નહીં રહે.',
      },
    },
  ],
  questions: [],
};
