import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-content-projection',
  title: { en: 'Content Projection', gu: 'Content Projection' },
  summary: { en: 'Build boxes, cards and tables whose inside is decided by the user of the component.', gu: 'એવા box, card અને table બનાવો જેની અંદર શું રહેશે તે component વાપરનાર નક્કી કરે.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Content projection** means the parent writes some HTML **between** the tags of a child component, and the child decides **where** to show it. The place is marked with `<ng-content />`.',
        gu: '**Content projection** એટલે parent child component ના tags ની **વચ્ચે** HTML લખે, અને તેને **ક્યાં** બતાવવું તે child નક્કી કરે. તે જગ્યા `<ng-content />` થી દર્શાવાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Inputs are good for values like a name or a price. But a card may need to hold a picture, a list or three buttons. You cannot send all that as an input. With projection one card design can hold any content.',
        gu: 'નામ કે કિંમત જેવી values માટે inputs સારાં છે. પણ card માં ચિત્ર, યાદી કે ત્રણ buttons પણ રાખવાં પડે. આ બધું input તરીકે મોકલી શકાતું નથી. Projection થી એક card design ગમે તે content રાખી શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A photo frame. The frame decides the border and the place, you decide which photo goes in. A tiffin box with separate compartments is projection with **multiple slots**.',
        gu: 'ફોટો frame. Border અને જગ્યા frame નક્કી કરે છે, અંદર કયો ફોટો મૂકવો તે તમે. જુદાં ખાનાંવાળું tiffin box એટલે **ઘણા slots** વાળું projection.',
      },
    },
    { type: 'h', text: { en: 'The pieces', gu: 'તેના ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Piece', gu: 'ભાગ' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`<ng-content />`', gu: '`<ng-content />`' }, { en: 'The hole where the parent content appears.', gu: 'ખાલી જગ્યા, જ્યાં parent નું content દેખાય છે.' }],
        [{ en: '`<ng-content select="[title]" />`', gu: '`<ng-content select="[title]" />`' }, { en: 'A named slot. It takes only elements that match the CSS selector.', gu: 'નામવાળો slot. CSS selector સાથે મળતાં elements જ લે છે.' }],
        [{ en: '`<ng-template>`', gu: '`<ng-template>`' }, { en: 'A blueprint. It shows nothing until someone renders it.', gu: 'એક નકશો. કોઈ render ન કરે ત્યાં સુધી કંઈ દેખાતું નથી.' }],
        [{ en: '`ngTemplateOutlet`', gu: '`ngTemplateOutlet`' }, { en: 'Renders a blueprint here, and can give it data.', gu: 'નકશાને અહીં render કરે છે, અને તેને data પણ આપી શકે.' }],
        [{ en: '`<ng-container>`', gu: '`<ng-container>`' }, { en: 'A helper wrapper that adds no element to the page.', gu: 'મદદરૂપ wrapper, જે page માં કોઈ element ઉમેરતું નથી.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Projected content **belongs to the parent**. It uses the parent\'s data and the parent\'s styles.', gu: 'Projected content **parent નું છે**. તે parent નો data અને parent ની styles વાપરે છે.' },
        { en: 'Anything that does not match a named slot goes to the `<ng-content />` without `select`. If there is no such slot, it is not shown.', gu: 'કોઈ નામવાળા slot સાથે ન મળે તે `select` વગરના `<ng-content />` માં જાય છે. તેવો slot ન હોય તો તે દેખાતું નથી.' },
        { en: 'Text written inside `<ng-content>Default</ng-content>` is the **fallback**, shown when the parent sends nothing.', gu: '`<ng-content>Default</ng-content>` ની અંદરનું લખાણ **fallback** છે, parent કંઈ ન મોકલે ત્યારે દેખાય છે.' },
        { en: 'For a template, `let-name` reads a value from the context. `let-x` alone reads the special key `$implicit`.', gu: 'Template માં `let-name` context માંથી value વાંચે છે. ફક્ત `let-x` ખાસ key `$implicit` વાંચે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use `ng-content` for wrappers such as cards, dialogs, tabs and page layouts. Use `ng-template` with `ngTemplateOutlet` when the child must repeat the parent\'s design **many times** or with its own data, for example one custom row for every item of a list.',
        gu: 'Cards, dialogs, tabs અને page layouts જેવા wrappers માટે `ng-content` વાપરો. Child એ parent ની design **ઘણી વાર** કે પોતાના data સાથે બતાવવાની હોય, જેમ કે list ની દરેક item માટે ખાસ row, ત્યારે `ng-template` સાથે `ngTemplateOutlet` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Putting `<ng-content />` inside `@if` and expecting the content to be created only when shown. Projected content is created by the parent anyway. Use `ng-template` for content that must be created later.', gu: '`<ng-content />` ને `@if` માં મૂકીને માનવું કે content દેખાય ત્યારે જ બનશે. Projected content parent બનાવી જ દે છે. પછીથી બનાવવાનું content `ng-template` માં રાખો.' },
        { en: 'Writing `<ng-content />` twice without `select` and expecting two copies. The content appears in only one place.', gu: '`select` વગર બે વાર `<ng-content />` લખીને બે નકલની આશા રાખવી. Content એક જ જગ્યાએ દેખાય છે.' },
        { en: 'Forgetting to import `NgTemplateOutlet` in the component.', gu: 'Component માં `NgTemplateOutlet` import કરવાનું ભૂલવું.' },
        { en: 'Wrapping the slot element inside another `div` in the parent. The selector is matched against the **direct** children.', gu: 'Parent માં slot વાળા element ને બીજા `div` માં વીંટવું. Selector **સીધા** children સાથે જ સરખાવાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A simple card', gu: 'ઉદાહરણ 1: સાદું card' } },
    {
      type: 'p',
      text: {
        en: 'The card gives the border. The parent gives the inside.',
        gu: 'Border card આપે છે. અંદરનું content parent આપે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  template: \`<div class="card"><ng-content /></div>\`,
  styles: \`
    .card { border: 1px solid gray; border-radius: 8px; padding: 8px; margin: 8px 0; }
  \`,
})
export class Card {}

@Component({
  selector: 'app-root',
  imports: [Card],
  template: \`
    <app-card>
      <p>Today's special: Undhiyu</p>
    </app-card>
    <app-card>
      <p>Tomorrow: Khichdi</p>
    </app-card>
  \`,
})
export class App {}`,
      output: `Today's special: Undhiyu
Tomorrow: Khichdi`,
    },
    { type: 'h', text: { en: 'Example 2: Multiple slots with fallback', gu: 'ઉદાહરણ 2: Fallback સાથે ઘણા slots' } },
    {
      type: 'p',
      text: {
        en: 'The panel has a title slot, a body slot and a footer slot. The parent can write them in any order. The footer is not sent, so the fallback text appears.',
        gu: 'Panel માં title, body અને footer ના slots છે. Parent તેમને ગમે તે ક્રમમાં લખી શકે. Footer મોકલ્યું નથી, એટલે fallback લખાણ દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-panel',
  template: \`
    <h3><ng-content select="[panel-title]">Untitled</ng-content></h3>
    <div><ng-content /></div>
    <div><ng-content select="[panel-footer]">No footer given</ng-content></div>
  \`,
})
export class Panel {}

@Component({
  selector: 'app-root',
  imports: [Panel],
  template: \`
    <app-panel>
      <p>Bring your ID card.</p>
      <span panel-title>Exam notice</span>
    </app-panel>
  \`,
})
export class App {}`,
      output: `Exam notice
Bring your ID card.
No footer given`,
    },
    { type: 'h', text: { en: 'Example 3: ng-template and ngTemplateOutlet', gu: 'ઉદાહરણ 3: ng-template અને ngTemplateOutlet' } },
    {
      type: 'p',
      text: {
        en: 'We write one blueprint for a badge and stamp it out twice with different data.',
        gu: 'Badge માટે એક જ નકશો લખીને જુદા data સાથે બે વાર છાપીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [NgTemplateOutlet],
  template: \`
    <ng-template #badge let-name let-role="role">
      <p>{{ name }} ({{ role }})</p>
    </ng-template>

    <ng-container *ngTemplateOutlet="badge; context: { $implicit: 'Asha', role: 'Monitor' }" />
    <ng-container *ngTemplateOutlet="badge; context: { $implicit: 'Ravi', role: 'Captain' }" />
  \`,
})
export class App {}`,
      output: `Asha (Monitor)
Ravi (Captain)`,
    },
    {
      type: 'p',
      text: {
        en: '`let-name` gets `$implicit`, and `let-role="role"` gets the key `role`. The `*` in `*ngTemplateOutlet` is the short form for template directives and is still used here.',
        gu: '`let-name` ને `$implicit` મળે છે, અને `let-role="role"` ને `role` key. `*ngTemplateOutlet` માંનું `*` template directives નું ટૂંકું રૂપ છે અને અહીં હજી વપરાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A template that opens later', gu: 'ઉદાહરણ 4: પછીથી ખૂલતું template' } },
    {
      type: 'p',
      text: {
        en: 'The details are written as a template, so they are created only when the box is open.',
        gu: 'વિગતો template તરીકે લખી છે, એટલે box ખુલ્લું હોય ત્યારે જ તે બને છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, TemplateRef, contentChild, input, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-collapse',
  imports: [NgTemplateOutlet],
  template: \`
    <div><button (click)="open.set(!open())">{{ title() }}</button></div>
    @if (open()) {
      <ng-container *ngTemplateOutlet="body()" />
    }
  \`,
})
export class Collapse {
  title = input('Details');
  open = signal(false);
  body = contentChild.required(TemplateRef);
}

@Component({
  selector: 'app-root',
  imports: [Collapse],
  template: \`
    <app-collapse title="Show address">
      <ng-template>
        <p>12 Garden Road, Rajkot</p>
      </ng-template>
    </app-collapse>
  \`,
})
export class App {}`,
      output: `Show address`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **Show address** and the address appears. Click again and it is removed from the page. `contentChild` finds the template that the parent sent.',
        gu: '**Show address** દબાવો એટલે સરનામું દેખાય. ફરી દબાવો એટલે page પરથી હટી જાય. Parent એ મોકલેલું template `contentChild` શોધે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A reusable list with a custom row', gu: 'ઉદાહરણ 5: ખાસ row વાળી reusable list' } },
    {
      type: 'p',
      text: {
        en: 'A realistic component: the list handles looping, the empty message and the count. The parent only says how **one row** should look.',
        gu: 'એક વાસ્તવિક component: loop, ખાલી હોવાનો સંદેશો અને ગણતરી list સંભાળે છે. Parent ફક્ત **એક row** કેવી દેખાય તે કહે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, TemplateRef, contentChild, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

interface Product {
  name: string;
  price: number;
}

@Component({
  selector: 'app-list',
  imports: [NgTemplateOutlet],
  template: \`
    <h3><ng-content select="[list-title]" /></h3>
    <ul>
      @for (item of items(); track $index) {
        <li>
          <ng-container *ngTemplateOutlet="row(); context: { $implicit: item, number: $index + 1 }" />
        </li>
      } @empty {
        <li>Nothing to show</li>
      }
    </ul>
    <p>Count: {{ items().length }}</p>
  \`,
})
export class SmartList {
  items = input.required<Product[]>();
  row = contentChild.required<TemplateRef<unknown>>('row');
}

@Component({
  selector: 'app-root',
  imports: [SmartList],
  template: \`
    <app-list [items]="products">
      <span list-title>Stationery</span>
      <ng-template #row let-product let-number="number">
        {{ number }}. {{ product.name }} - Rs {{ product.price }}
      </ng-template>
    </app-list>
  \`,
})
export class App {
  products: Product[] = [
    { name: 'Pencil', price: 5 },
    { name: 'Eraser', price: 3 },
    { name: 'Scale', price: 15 },
  ];
}`,
      output: `Stationery
1. Pencil - Rs 5
2. Eraser - Rs 3
3. Scale - Rs 15
Count: 3`,
    },
    {
      type: 'tip',
      text: {
        en: 'Simple rule: **fixed content** goes through `ng-content`, **repeating or delayed content** goes through `ng-template`.',
        gu: 'સાદો નિયમ: **એક વાર દેખાતું content** `ng-content` થી, **વારંવાર કે પછીથી દેખાતું content** `ng-template` થી.',
      },
    },
  ],
  questions: [],
};
