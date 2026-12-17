import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-change-detection',
  title: { en: 'Change detection', gu: 'Change detection' },
  summary: {
    en: 'How Angular decides when to redraw the screen: OnPush and zoneless.',
    gu: 'Screen ક્યારે ફરી દોરવી તે Angular કેવી રીતે નક્કી કરે છે: OnPush અને zoneless.',
  },
  difficulty: 'Hard',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Change detection** is Angular checking the values used in templates and updating the screen where they are different from before.',
        gu: '**Change detection** એટલે Angular templates માં વપરાયેલી values ચકાસે અને જ્યાં પહેલાં કરતાં અલગ હોય ત્યાં screen update કરે.',
      },
    },
    { type: 'h', text: { en: 'Why we need to understand it', gu: 'તે સમજવું કેમ જરૂરી છે' } },
    {
      type: 'p',
      text: {
        en: 'The most common beginner problem is "my data changed but the screen did not". Another is a slow app that checks far too much. Both are easy once you know what tells Angular to look again.',
        gu: 'Beginners ની સૌથી સામાન્ય તકલીફ છે "data બદલાયો પણ screen ન બદલાઈ". બીજી છે જરૂર કરતાં વધુ ચકાસતી ધીમી app. Angular ને ફરી જોવાનું શું કહે છે તે ખબર હોય તો બંને સહેલા છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A teacher can check every notebook after every sound in class (slow). Or the teacher can check only the notebooks of students who raise a hand (fast). Angular today works the second way, and a signal is the raised hand.',
        gu: 'શિક્ષક ક્લાસમાં દરેક અવાજ પછી બધી નોટબુક ચકાસી શકે (ધીમું). અથવા ફક્ત હાથ ઊંચો કરનાર વિદ્યાર્થીની નોટબુક ચકાસે (ઝડપી). આજનું Angular બીજી રીતે કામ કરે છે, અને signal એ ઊંચો કરેલો હાથ છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Your app is a **tree** of components. Checking starts at the top and goes down.', gu: 'તમારી app components નું **tree** છે. ચકાસણી ઉપરથી શરૂ થઈ નીચે જાય છે.' },
        { en: 'Something marks a component as **dirty** (needs a check).', gu: 'કંઈક component ને **dirty** (ચકાસવા જેવો) mark કરે છે.' },
        { en: 'Angular schedules one check, even if many things changed together.', gu: 'એકસાથે ઘણું બદલાય તો પણ Angular એક જ ચકાસણી ગોઠવે છે.' },
        { en: 'It compares each template value with the last one and changes only that DOM text or property.', gu: 'તે template ની દરેક value ને છેલ્લી value સાથે સરખાવે છે અને ફક્ત તે DOM text કે property બદલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'What tells Angular to check', gu: 'Angular ને ચકાસવાનું શું કહે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Trigger', gu: 'Trigger' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'A signal read by the template changes', gu: 'Template વાંચે છે તે signal બદલાય' }, { en: '`count.set(2)`', gu: '`count.set(2)`' }],
        [{ en: 'An event handled in the template', gu: 'Template માં સંભાળેલો event' }, { en: '`(click)="save()"`', gu: '`(click)="save()"`' }],
        [{ en: 'A parent gives a new input value', gu: 'Parent નવી input value આપે' }, { en: '`[user]="user()"`', gu: '`[user]="user()"`' }],
        [{ en: 'The `async` pipe receives a value', gu: '`async` pipe ને value મળે' }, { en: '`items$ | async`', gu: '`items$ | async`' }],
        [{ en: 'You ask for it yourself', gu: 'તમે જાતે કહો' }, { en: '`markForCheck()`', gu: '`markForCheck()`' }],
      ],
    },
    { type: 'h', text: { en: 'Zoneless and OnPush', gu: 'Zoneless અને OnPush' } },
    {
      type: 'p',
      text: {
        en: 'Older Angular used a library called **zone.js**. It watched every timer, click and server reply and then checked the app. **Zoneless** Angular (the default since version 21) does not use it, so only the triggers above start a check.',
        gu: 'જૂનું Angular **zone.js** નામની library વાપરતું. તે દરેક timer, click અને server જવાબ પર નજર રાખી app ચકાસતું. **Zoneless** Angular (version 21 થી default) તે વાપરતું નથી, એટલે ફક્ત ઉપરના triggers જ ચકાસણી શરૂ કરે છે.',
      },
    },
    {
      type: 'p',
      text: {
        en: '**OnPush** means "check me only when I am marked dirty". In Angular 22 it is the **default**. The other choice, `ChangeDetectionStrategy.Eager` (called `Default` in old code), checks the component every time Angular passes by. In Angular 21 and older you had to write `changeDetection: ChangeDetectionStrategy.OnPush` yourself.',
        gu: '**OnPush** એટલે "મને dirty mark કરવામાં આવે ત્યારે જ ચકાસો". Angular 22 માં તે **default** છે. બીજો વિકલ્પ `ChangeDetectionStrategy.Eager` (જૂના code માં `Default`) Angular પાસેથી પસાર થાય ત્યારે દરેક વખતે component ચકાસે છે. Angular 21 અને જૂનામાં `changeDetection: ChangeDetectionStrategy.OnPush` જાતે લખવું પડતું.',
      },
    },
    { type: 'h', text: { en: 'When to use what', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Keep the default (OnPush) and hold changing data in **signals**. This covers almost everything.', gu: 'Default (OnPush) રાખો અને બદલાતો data **signals** માં રાખો. આ લગભગ બધું આવરી લે છે.' },
        { en: 'Use `markForCheck()` only when old code or another library changes a plain field.', gu: 'જૂનો code કે બીજી library સાદું field બદલે ત્યારે જ `markForCheck()` વાપરો.' },
        { en: 'Use `Eager` only as a temporary help while moving an old component.', gu: '`Eager` ફક્ત જૂના component ને બદલતી વખતે કામચલાઉ મદદ તરીકે વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Changing a plain field inside `setTimeout` or `subscribe` and expecting the screen to update.', gu: '`setTimeout` કે `subscribe` માં સાદું field બદલીને screen update થવાની અપેક્ષા રાખવી.' },
        { en: 'Changing a property inside an input object. The reference is the same, so the child does not see a new input.', gu: 'Input object ની અંદરની property બદલવી. Reference એ જ રહે છે, એટલે child ને નવો input દેખાતો નથી.' },
        { en: 'Calling a heavy method in the template. It runs on every check. Use `computed`.', gu: 'Template માં ભારે method call કરવી. તે દરેક ચકાસણીમાં ચાલે છે. `computed` વાપરો.' },
        { en: 'Using `track $index` for lists that get reordered. Track a stable id.', gu: 'ક્રમ બદલાતી list માટે `track $index` વાપરવું. સ્થિર id ને track કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A signal updates the screen', gu: 'ઉદાહરણ 1: Signal screen update કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'A timer changes a signal. No button, no extra code, and the screen updates.',
        gu: 'Timer signal બદલે છે. કોઈ button નહીં, વધારાનો code નહીં, અને screen update થાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`<p>{{ message() }}</p>\`,
})
export class App {
  readonly message = signal('Waiting...');

  constructor() {
    setTimeout(() => this.message.set('Data has arrived'), 50);
  }
}`,
      output: `Data has arrived`,
    },
    { type: 'h', text: { en: 'Example 2: A plain field stays old', gu: 'ઉદાહરણ 2: સાદું field જૂનું જ રહે છે' } },
    {
      type: 'p',
      text: {
        en: 'Two child components do the same job. One uses a plain field, one uses a signal. Only the signal one changes on screen.',
        gu: 'બે child components એક જ કામ કરે છે. એક સાદું field વાપરે છે, બીજો signal. Screen પર ફક્ત signal વાળો બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-plain',
  template: \`<p>Plain field: {{ status }}</p>\`,
})
export class Plain {
  status = 'Waiting';

  constructor() {
    // the value changes, but nobody tells Angular
    setTimeout(() => (this.status = 'Done'), 50);
  }
}

@Component({
  selector: 'app-smart',
  template: \`<p>Signal: {{ status() }}</p>\`,
})
export class Smart {
  readonly status = signal('Waiting');

  constructor() {
    setTimeout(() => this.status.set('Done'), 50);
  }
}

@Component({
  selector: 'app-root',
  imports: [Plain, Smart],
  template: \`
    <app-plain />
    <app-smart />
  \`,
})
export class App {}`,
      output: `Plain field: Waiting
Signal: Done`,
    },
    {
      type: 'p',
      text: {
        en: 'The plain field really is `Done` in memory. The screen is only old because no check was asked for.',
        gu: 'Memory માં સાદું field ખરેખર `Done` છે. Screen ફક્ત એટલે જૂની છે કે કોઈએ ચકાસણી માંગી નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Inputs need a new object', gu: 'ઉદાહરણ 3: Input માટે નવો object જોઈએ' } },
    {
      type: 'p',
      text: {
        en: 'The child shows the object it receives. One button changes the inside of the object, the other makes a new object.',
        gu: 'Child મળેલો object બતાવે છે. એક button object ની અંદર ફેરફાર કરે છે, બીજું નવો object બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, input, signal } from '@angular/core';

interface User {
  name: string;
  points: number;
}

@Component({
  selector: 'app-card',
  template: \`<p>{{ user().name }} has {{ user().points }} points</p>\`,
})
export class Card {
  readonly user = input.required<User>();
}

@Component({
  selector: 'app-root',
  imports: [Card],
  template: \`
    <app-card [user]="user()" />
    <div><button (click)="wrong()">Change inside (wrong)</button></div>
    <div><button (click)="right()">New object (right)</button></div>
  \`,
})
export class App {
  readonly user = signal<User>({ name: 'Meera', points: 5 });

  wrong() {
    this.user().points++;
  }

  right() {
    this.user.update((u) => ({ ...u, points: u.points + 1 }));
  }
}`,
      output: `Meera has 5 points
Change inside (wrong)
New object (right)`,
    },
    {
      type: 'p',
      text: {
        en: '**Change inside** does not update the card, even after many clicks. Then one click on **New object** shows all the added points at once.',
        gu: '**Change inside** ઘણી વાર દબાવો તો પણ card update થતું નથી. પછી **New object** એક વાર દબાવો એટલે ઉમેરાયેલા બધા points એકસાથે દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: markForCheck for old-style code', gu: 'ઉદાહરણ 4: જૂની style ના code માટે markForCheck' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes an old library gives you a callback and you use a plain field. `ChangeDetectorRef.markForCheck()` raises the hand for you.',
        gu: 'ક્યારેક જૂની library callback આપે છે અને તમે સાદું field વાપરો છો. `ChangeDetectorRef.markForCheck()` તમારા વતી હાથ ઊંચો કરે છે.',
      },
    },
    {
      type: 'code',
      code: `import { ChangeDetectorRef, Component, inject } from '@angular/core';

function oldLibrary(callback: (price: number) => void) {
  setTimeout(() => callback(250), 50);
}

@Component({
  selector: 'app-root',
  template: \`<p>Price: {{ price }}</p>\`,
})
export class App {
  private readonly cdr = inject(ChangeDetectorRef);
  price = 0;

  constructor() {
    oldLibrary((price) => {
      this.price = price;
      this.cdr.markForCheck();
    });
  }
}`,
      output: `Price: 250`,
    },
    {
      type: 'p',
      text: {
        en: 'The better fix is `readonly price = signal(0)` and `this.price.set(price)`. Then `markForCheck` is not needed.',
        gu: 'વધુ સારો ઉપાય છે `readonly price = signal(0)` અને `this.price.set(price)`. પછી `markForCheck` ની જરૂર નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A live price board', gu: 'ઉદાહરણ 5: Live ભાવ board' } },
    {
      type: 'p',
      text: {
        en: 'A realistic board of vegetable prices. Only the row that changes gets a new object, so only that child has new input to show.',
        gu: 'શાકભાજીના ભાવનું વાસ્તવિક board. ફક્ત બદલાતી row ને નવો object મળે છે, એટલે ફક્ત તે child ને નવો input મળે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';

interface Item {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-row',
  template: \`<div>{{ item().name }}: {{ item().price }} ({{ label() }})</div>\`,
})
export class Row {
  readonly item = input.required<Item>();
  readonly label = computed(() => (this.item().price > 40 ? 'costly' : 'cheap'));
}

@Component({
  selector: 'app-root',
  imports: [Row],
  template: \`
    <h3>Today's prices</h3>
    @for (item of items(); track item.id) {
      <app-row [item]="item" />
    }
    <p>Total: {{ total() }}</p>
  \`,
})
export class App {
  readonly items = signal<Item[]>([
    { id: 1, name: 'Potato', price: 30 },
    { id: 2, name: 'Tomato', price: 35 },
  ]);

  readonly total = computed(() => this.items().reduce((sum, i) => sum + i.price, 0));

  constructor() {
    const timer = setTimeout(() => this.setPrice(2, 60), 50);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }

  setPrice(id: number, price: number) {
    this.items.update((list) => list.map((i) => (i.id === id ? { ...i, price } : i)));
  }
}`,
      output: `Today's prices
Potato: 30 (cheap)
Tomato: 60 (costly)
Total: 90`,
    },
    {
      type: 'list',
      items: [
        { en: '`track item.id` lets Angular keep the existing rows instead of making them again.', gu: '`track item.id` થી Angular rows ફરી બનાવવાને બદલે હાલની જ રાખે છે.' },
        { en: '`label` and `total` are `computed`, so they are calculated again only when their data changes.', gu: '`label` અને `total` `computed` છે, એટલે data બદલાય ત્યારે જ ફરી ગણાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Screen not updating? Ask: "Did I change a signal, or did I only change something quietly?"',
        gu: 'Screen update નથી થતી? પૂછો: "મેં signal બદલ્યો, કે બસ ચૂપચાપ કંઈક બદલ્યું?"',
      },
    },
  ],
  questions: [],
};
