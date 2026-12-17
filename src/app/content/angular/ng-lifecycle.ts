import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-lifecycle',
  title: { en: 'Component Lifecycle', gu: 'Component Lifecycle (જીવનચક્ર)' },
  summary: { en: 'Run your code at the right moment: when a component is born, changes and is removed.', gu: 'યોગ્ય સમયે કોડ ચલાવો: component બને, બદલાય અને હટે ત્યારે.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Every component has a life: it is **created**, receives inputs, is **shown** on the screen, may **change**, and is finally **destroyed**. **Lifecycle hooks** are methods that Angular calls for you at these moments.',
        gu: 'દરેક component નું એક જીવન હોય છે: તે **બને** છે, inputs મેળવે છે, screen પર **દેખાય** છે, **બદલાઈ** શકે છે, અને છેલ્લે **નાશ** પામે છે. **Lifecycle hooks** એવા methods છે જેને Angular આ સમયે પોતે બોલાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Some work must wait. Input values are not ready inside the constructor. An element on the screen cannot be measured before it is drawn. A timer must be stopped when the component is gone, or it keeps running forever.',
        gu: 'કેટલાંક કામ માટે રાહ જોવી પડે છે. Constructor માં input values તૈયાર હોતી નથી. Screen પર element દોરાય તે પહેલાં તેને માપી શકાતું નથી. Component હટે ત્યારે timer બંધ કરવો પડે, નહીં તો તે ચાલ્યા જ કરે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a wedding hall. First the booking is made (constructor), then you learn the guest count (`ngOnInit`), the decoration becomes visible (after render), and when everyone leaves you switch off the lights (destroy). Forgetting the lights costs money; forgetting clean-up costs memory.',
        gu: 'લગ્નના હોલનો વિચાર કરો. પહેલાં booking થાય (constructor), પછી મહેમાનોની સંખ્યા ખબર પડે (`ngOnInit`), શણગાર દેખાય (render પછી), અને બધા જાય ત્યારે લાઇટ બંધ કરો (destroy). લાઇટ ભૂલો તો પૈસા જાય; clean-up ભૂલો તો memory જાય.',
      },
    },
    { type: 'h', text: { en: 'The main hooks', gu: 'મુખ્ય hooks' } },
    {
      type: 'table',
      head: [
        { en: 'Hook', gu: 'Hook' },
        { en: 'When it runs', gu: 'ક્યારે ચાલે છે' },
      ],
      rows: [
        [{ en: 'constructor', gu: 'constructor' }, { en: 'The class is created. Inputs are not set yet.', gu: 'Class બને છે. Inputs હજી મળ્યા નથી.' }],
        [{ en: 'ngOnChanges', gu: 'ngOnChanges' }, { en: 'Before `ngOnInit` and again whenever a bound input changes.', gu: '`ngOnInit` પહેલાં, અને bound input બદલાય ત્યારે ફરી.' }],
        [{ en: 'ngOnInit', gu: 'ngOnInit' }, { en: 'Once, after the first inputs are set.', gu: 'પહેલા inputs મળ્યા પછી એક વાર.' }],
        [{ en: 'ngAfterContentInit', gu: 'ngAfterContentInit' }, { en: 'Once, after projected content is ready.', gu: 'Projected content તૈયાર થયા પછી એક વાર.' }],
        [{ en: 'ngAfterViewInit', gu: 'ngAfterViewInit' }, { en: 'Once, after the component view and its children are ready.', gu: 'Component નું view અને children તૈયાર થયા પછી એક વાર.' }],
        [{ en: 'ngOnDestroy', gu: 'ngOnDestroy' }, { en: 'Just before the component is removed.', gu: 'Component હટે તેની બરાબર પહેલાં.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'There are also `ngDoCheck`, `ngAfterContentChecked` and `ngAfterViewChecked`. They run very often, so you rarely need them.',
        gu: '`ngDoCheck`, `ngAfterContentChecked` અને `ngAfterViewChecked` પણ છે. તે બહુ વાર ચાલે છે, એટલે ભાગ્યે જ જરૂર પડે છે.',
      },
    },
    { type: 'h', text: { en: 'The modern tools', gu: 'આધુનિક સાધનો' } },
    {
      type: 'list',
      items: [
        { en: '`afterNextRender(fn)` runs `fn` once after the next time the screen is drawn. It is the right place to touch the DOM or start a chart library. It does not run during server rendering.', gu: '`afterNextRender(fn)` હવે પછી screen દોરાય તે બાદ `fn` ને એક વાર ચલાવે છે. DOM સાથે કામ કરવા કે chart library શરૂ કરવા આ યોગ્ય જગ્યા છે. Server rendering વખતે તે ચાલતું નથી.' },
        { en: '`afterEveryRender(fn)` runs after every render. Use it rarely.', gu: '`afterEveryRender(fn)` દરેક render પછી ચાલે છે. ભાગ્યે જ વાપરો.' },
        { en: '`inject(DestroyRef).onDestroy(fn)` registers clean-up code right next to the code that needs cleaning.', gu: '`inject(DestroyRef).onDestroy(fn)` clean-up કોડને, જેની સફાઈ કરવાની છે તે કોડની બાજુમાં જ નોંધે છે.' },
        { en: '`computed()` and `effect()` react to signal changes, so you often do not need `ngOnChanges` at all.', gu: '`computed()` અને `effect()` signal ના ફેરફાર પર કામ કરે છે, એટલે ઘણી વાર `ngOnChanges` ની જરૂર જ પડતી નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Call `afterNextRender` and `inject` in the constructor or in a field initializer. Calling them later, for example inside a click method, gives an error unless you pass an injector.',
        gu: '`afterNextRender` અને `inject` ને constructor માં કે field initializer માં બોલાવો. પછીથી, જેમ કે click method માં, injector આપ્યા વગર બોલાવો તો error આવે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'First data loading that needs input values: `ngOnInit`.', gu: 'Input values જોઈતી હોય તેવું પહેલું data loading: `ngOnInit`.' },
        { en: 'Focus, scroll, size or third-party widgets: `afterNextRender`.', gu: 'Focus, scroll, size કે બહારના widgets: `afterNextRender`.' },
        { en: 'Stop timers, sockets and manual subscriptions: `DestroyRef`.', gu: 'Timers, sockets અને જાતે કરેલા subscriptions બંધ કરવા: `DestroyRef`.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Reading an input in the constructor. You get only the default value, and a required input throws an error.', gu: 'Constructor માં input વાંચવો. ફક્ત default value મળે છે, અને required input હોય તો error આવે છે.' },
        { en: 'Starting `setInterval` and never calling `clearInterval`.', gu: '`setInterval` શરૂ કરવું અને `clearInterval` કદી ન બોલાવવું.' },
        { en: 'Changing a normal field in a timer and expecting the screen to update. In a zoneless app, store screen data in **signals**.', gu: 'Timer માં સાદું field બદલીને screen બદલાવાની આશા રાખવી. Zoneless app માં screen નો data **signals** માં રાખો.' },
        { en: 'Spelling a hook wrong, like `ngOnit`. Add `implements OnInit` so that TypeScript catches it.', gu: 'Hook નો spelling ખોટો લખવો, જેમ કે `ngOnit`. `implements OnInit` લખો જેથી TypeScript ભૂલ પકડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: constructor and ngOnInit', gu: 'ઉદાહરણ 1: constructor અને ngOnInit' } },
    {
      type: 'p',
      text: {
        en: 'See the difference: the input has only its default in the constructor, and the real value in `ngOnInit`.',
        gu: 'ફરક જુઓ: constructor માં input ની ફક્ત default value છે, અને `ngOnInit` માં સાચી value.',
      },
    },
    {
      type: 'code',
      code: `import { Component, OnInit, input } from '@angular/core';

@Component({
  selector: 'app-student',
  template: \`
    <p>In constructor: {{ early }}</p>
    <p>In ngOnInit: {{ ready }}</p>
  \`,
})
export class Student implements OnInit {
  name = input('nobody');
  early = '';
  ready = '';

  constructor() {
    this.early = this.name();
  }

  ngOnInit(): void {
    this.ready = this.name();
  }
}

@Component({
  selector: 'app-root',
  imports: [Student],
  template: \`<app-student name="Meera" />\`,
})
export class App {}`,
      output: `In constructor: nobody
In ngOnInit: Meera`,
    },
    { type: 'h', text: { en: 'Example 2: Watch the order of hooks', gu: 'ઉદાહરણ 2: Hooks નો ક્રમ જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'The child writes the name of each hook into a normal array. After the first render we copy the array into a signal to show it.',
        gu: 'Child દરેક hook નું નામ એક સાદા array માં લખે છે. પહેલા render પછી આપણે array ને signal માં copy કરીને બતાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import {
  AfterContentInit,
  AfterViewInit,
  Component,
  OnChanges,
  OnInit,
  afterNextRender,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-child',
  template: \`
    <ul>
      @for (line of shown(); track line) {
        <li>{{ line }}</li>
      }
    </ul>
  \`,
})
export class Child implements OnChanges, OnInit, AfterContentInit, AfterViewInit {
  title = input('');
  shown = signal<string[]>([]);
  private log: string[] = ['constructor'];

  constructor() {
    afterNextRender(() => this.shown.set([...this.log, 'afterNextRender']));
  }

  ngOnChanges(): void {
    this.log.push('ngOnChanges');
  }

  ngOnInit(): void {
    this.log.push('ngOnInit');
  }

  ngAfterContentInit(): void {
    this.log.push('ngAfterContentInit');
  }

  ngAfterViewInit(): void {
    this.log.push('ngAfterViewInit');
  }
}

@Component({
  selector: 'app-root',
  imports: [Child],
  template: \`<app-child title="Demo" />\`,
})
export class App {}`,
      output: `constructor
ngOnChanges
ngOnInit
ngAfterContentInit
ngAfterViewInit
afterNextRender`,
    },
    { type: 'h', text: { en: 'Example 3: Touch the DOM with afterNextRender', gu: 'ઉદાહરણ 3: afterNextRender થી DOM સાથે કામ' } },
    {
      type: 'p',
      text: {
        en: 'We want the cursor to be inside the search box as soon as the screen opens, and we want to read the heading text from the real page. Both need the elements to exist.',
        gu: 'Screen ખૂલતાં જ cursor search box માં હોવો જોઈએ, અને સાચા page માંથી heading નું લખાણ વાંચવું છે. બંને માટે elements હાજર હોવાં જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, ElementRef, afterNextRender, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h3 #heading>Find a book</h3>
    <div><input #box placeholder="Book name" /></div>
    <p>{{ message() }}</p>
  \`,
})
export class App {
  heading = viewChild.required<ElementRef<HTMLElement>>('heading');
  box = viewChild.required<ElementRef<HTMLInputElement>>('box');
  message = signal('Waiting...');

  constructor() {
    afterNextRender(() => {
      this.box().nativeElement.focus();
      this.message.set('Heading on page: ' + this.heading().nativeElement.textContent);
    });
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The page shows the heading, an input with the cursor in it, and the line "Heading on page: Find a book". `viewChild` is explained fully in the lesson on view queries.',
        gu: 'Page પર heading, cursor વાળું input, અને "Heading on page: Find a book" line દેખાય છે. `viewChild` ની પૂરી સમજ view queries ના lesson માં છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Clean up a timer with DestroyRef', gu: 'ઉદાહરણ 4: DestroyRef થી timer સાફ કરો' } },
    {
      type: 'p',
      text: {
        en: 'The clock starts a timer and registers its clean-up immediately. The parent removes the clock after a short moment, and the clean-up runs.',
        gu: 'Clock timer શરૂ કરે છે અને તરત જ તેની સફાઈ નોંધે છે. Parent થોડી વાર પછી clock ને હટાવે છે, અને clean-up ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, DestroyRef, afterNextRender, inject, output, signal } from '@angular/core';

@Component({
  selector: 'app-clock',
  template: \`<p>Clock is running: {{ seconds() }} s</p>\`,
})
export class Clock {
  seconds = signal(0);
  stopped = output<string>();

  constructor() {
    const timer = setInterval(() => this.seconds.update((s) => s + 1), 1000);
    const destroyRef = inject(DestroyRef);

    destroyRef.onDestroy(() => clearInterval(timer));
  }
}

@Component({
  selector: 'app-root',
  imports: [Clock],
  template: \`
    @if (show()) {
      <app-clock />
    } @else {
      <p>Clock removed, timer stopped</p>
    }
  \`,
})
export class App {
  show = signal(true);

  constructor() {
    afterNextRender(() => {
      setTimeout(() => this.show.set(false), 100);
    });
  }
}`,
      output: `Clock removed, timer stopped`,
    },
    {
      type: 'p',
      text: {
        en: 'At first the clock appears. After 0.1 second `@if` removes it, Angular destroys the component, and `clearInterval` runs. Without that line the timer would continue in the background.',
        gu: 'પહેલાં clock દેખાય છે. 0.1 second પછી `@if` તેને હટાવે છે, Angular component નો નાશ કરે છે, અને `clearInterval` ચાલે છે. તે line વગર timer પાછળ ચાલ્યા કરત.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A chat room that joins and leaves', gu: 'ઉદાહરણ 5: Join અને leave કરતો chat room' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case: a component joins a room when it appears and leaves when it is removed. A small service keeps the history, so we can read it even after the component is gone.',
        gu: 'એક વાસ્તવિક કિસ્સો: component દેખાય ત્યારે room join કરે છે અને હટે ત્યારે છોડે છે. એક નાની service history રાખે છે, એટલે component ગયા પછી પણ વાંચી શકાય.',
      },
    },
    {
      type: 'code',
      code: `import {
  Component,
  DestroyRef,
  Injectable,
  OnInit,
  afterNextRender,
  inject,
  input,
  signal,
} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class History {
  lines = signal<string[]>([]);

  add(line: string): void {
    this.lines.update((all) => [...all, line]);
  }
}

@Component({
  selector: 'app-room',
  template: \`<p>You are in room: {{ room() }}</p>\`,
})
export class ChatRoom implements OnInit {
  room = input.required<string>();
  private history = inject(History);
  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const name = this.room();
    this.history.add('Joined ' + name);
    this.destroyRef.onDestroy(() => this.history.add('Left ' + name));
  }
}

@Component({
  selector: 'app-root',
  imports: [ChatRoom],
  template: \`
    @if (open()) {
      <app-room room="Cricket" />
    } @else {
      <p>Chat closed</p>
    }
    <ul>
      @for (line of history.lines(); track line) {
        <li>{{ line }}</li>
      }
    </ul>
  \`,
})
export class App {
  history = inject(History);
  open = signal(true);

  constructor() {
    afterNextRender(() => {
      setTimeout(() => this.open.set(false), 100);
    });
  }
}`,
      output: `Chat closed
Joined Cricket
Left Cricket`,
    },
    {
      type: 'tip',
      text: {
        en: 'Write the clean-up in the same place where you start the work. Then you will not forget it.',
        gu: 'જ્યાં કામ શરૂ કરો ત્યાં જ તેની સફાઈ લખો. પછી ભૂલાશે નહીં.',
      },
    },
  ],
  questions: [],
};
