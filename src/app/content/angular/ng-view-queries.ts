import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-view-queries',
  title: { en: 'View Queries', gu: 'View Queries' },
  summary: { en: 'Get hold of an element or a child component from your TypeScript code.', gu: 'TypeScript કોડમાંથી કોઈ element કે child component ને પકડો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **template reference variable** such as `#box` gives a name to something in the template. A **query** such as `viewChild(\'box\')` brings that thing into your class, as a **signal**.',
        gu: '`#box` જેવો **template reference variable** template માંની વસ્તુને નામ આપે છે. `viewChild(\'box\')` જેવી **query** તે વસ્તુને તમારા class માં **signal** તરીકે લાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Most of the time binding is enough. But some jobs need the real thing: move the cursor into a field, scroll to a message, play a video, or call a method of a child component.',
        gu: 'મોટે ભાગે binding પૂરતું છે. પણ કેટલાંક કામ માટે સાચી વસ્તુ જોઈએ: field માં cursor મૂકવો, સંદેશા સુધી scroll કરવું, video ચલાવવો, કે child component નો method બોલાવવો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a classroom the teacher puts name tags on a few chairs (`#name`). Later she can say "bring me the student in that chair" (query).',
        gu: 'Classroom માં શિક્ષક કેટલીક ખુરશી પર નામની ચિઠ્ઠી લગાવે છે (`#name`). પછી કહી શકે "તે ખુરશીવાળા વિદ્યાર્થીને બોલાવો" (query).',
      },
    },
    { type: 'h', text: { en: 'The four queries', gu: 'ચાર queries' } },
    {
      type: 'table',
      head: [
        { en: 'Query', gu: 'Query' },
        { en: 'Looks in', gu: 'ક્યાં શોધે છે' },
        { en: 'Returns', gu: 'શું આપે છે' },
      ],
      rows: [
        [{ en: 'viewChild', gu: 'viewChild' }, { en: 'Your own template', gu: 'પોતાનું template' }, { en: 'One result', gu: 'એક પરિણામ' }],
        [{ en: 'viewChildren', gu: 'viewChildren' }, { en: 'Your own template', gu: 'પોતાનું template' }, { en: 'A list of results', gu: 'પરિણામોની યાદી' }],
        [{ en: 'contentChild', gu: 'contentChild' }, { en: 'Content projected by the parent', gu: 'Parent એ project કરેલું content' }, { en: 'One result', gu: 'એક પરિણામ' }],
        [{ en: 'contentChildren', gu: 'contentChildren' }, { en: 'Content projected by the parent', gu: 'Parent એ project કરેલું content' }, { en: 'A list of results', gu: 'પરિણામોની યાદી' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'You can search by the reference name (`\'box\'`) or by a class (`viewChild(PlayerCard)`).', gu: 'Reference ના નામથી (`\'box\'`) કે class થી (`viewChild(PlayerCard)`) શોધી શકાય.' },
        { en: 'On a normal element the result is an `ElementRef`, and the real DOM element is in `.nativeElement`. On a component the result is the component object.', gu: 'સાદા element પર પરિણામ `ElementRef` હોય છે, અને સાચું DOM element `.nativeElement` માં હોય છે. Component પર પરિણામ component object હોય છે.' },
        { en: 'The result is a signal: read it with `()`. It updates by itself when `@if` or `@for` adds or removes items.', gu: 'પરિણામ signal છે: `()` થી વાંચો. `@if` કે `@for` items ઉમેરે કે હટાવે ત્યારે તે આપમેળે બદલાય છે.' },
        { en: '`viewChild()` may return `undefined`. `viewChild.required()` promises that the thing exists.', gu: '`viewChild()` `undefined` આપી શકે. `viewChild.required()` ખાતરી આપે છે કે વસ્તુ હાજર છે.' },
        { en: 'The results are not ready in the constructor. Use them in `afterNextRender`, `computed`, `effect`, `ngAfterViewInit` or in an event method.', gu: 'Constructor માં પરિણામ તૈયાર હોતાં નથી. `afterNextRender`, `computed`, `effect`, `ngAfterViewInit` કે event method માં વાપરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Older code uses the decorators `@ViewChild`, `@ViewChildren` and `@ContentChild`, and gets a `QueryList`. The new functions return signals and are easier.',
        gu: 'જૂના કોડમાં `@ViewChild`, `@ViewChildren` અને `@ContentChild` decorators વપરાય છે, અને `QueryList` મળે છે. નવાં functions signals આપે છે અને સહેલાં છે.',
      },
    },
    { type: 'h', text: { en: 'When to use', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use a query only when binding cannot do the job. To show or hide text, change a class or set a value, use bindings and signals. Use queries for focus, scrolling, media, canvas and third-party libraries.',
        gu: 'Binding થી કામ ન થાય ત્યારે જ query વાપરો. લખાણ બતાવવા-છુપાવવા, class બદલવા કે value સેટ કરવા bindings અને signals વાપરો. Focus, scroll, media, canvas અને બહારની libraries માટે queries વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Reading a required query in the constructor. It throws an error.', gu: 'Constructor માં required query વાંચવી. તેનાથી error આવે છે.' },
        { en: 'Using `viewChild.required` for an element inside `@if`. When the condition is false it throws. Use plain `viewChild` and `?.`.', gu: '`@if` ની અંદરના element માટે `viewChild.required` વાપરવું. Condition false હોય ત્યારે error આવે છે. સાદું `viewChild` અને `?.` વાપરો.' },
        { en: 'Writing text with `nativeElement.innerHTML`. It is unsafe and goes around Angular. Use `{{ }}` instead.', gu: '`nativeElement.innerHTML` થી લખાણ લખવું. તે અસુરક્ષિત છે અને Angular ને બાજુએ મૂકે છે. `{{ }}` વાપરો.' },
        { en: 'Expecting `viewChild` to find projected content. For that you need `contentChild`.', gu: '`viewChild` projected content શોધશે એમ માનવું. તે માટે `contentChild` જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A reference variable in the template', gu: 'ઉદાહરણ 1: Template માં reference variable' } },
    {
      type: 'p',
      text: {
        en: 'You do not even need TypeScript for simple cases. `#guest` is the input element, and the button reads its value directly.',
        gu: 'સાદા કિસ્સામાં TypeScript ની પણ જરૂર નથી. `#guest` એટલે input element, અને button સીધી તેની value વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div><input #guest value="Kiran" /></div>
    <div><button (click)="welcome(guest.value)">Welcome</button></div>
    <p>{{ message() }}</p>
  \`,
})
export class App {
  message = signal('Press the button');

  welcome(name: string): void {
    this.message.set('Welcome, ' + name);
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'At first the line says "Press the button". After the click it says "Welcome, Kiran", or whatever name you typed.',
        gu: 'શરૂઆતમાં line "Press the button" કહે છે. Click પછી "Welcome, Kiran" અથવા તમે લખેલું નામ દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: viewChild for focus', gu: 'ઉદાહરણ 2: Focus માટે viewChild' } },
    {
      type: 'p',
      text: {
        en: 'The class gets the input and moves the cursor into it, first on load and again after clearing.',
        gu: 'Class input ને પકડીને તેમાં cursor મૂકે છે, પહેલાં load વખતે અને પછી clear કર્યા બાદ ફરી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, ElementRef, afterNextRender, viewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h3>Add a task</h3>
    <div><input #task placeholder="Type here" /></div>
    <div><button (click)="clear()">Clear</button></div>
  \`,
})
export class App {
  task = viewChild.required<ElementRef<HTMLInputElement>>('task');

  constructor() {
    afterNextRender(() => this.task().nativeElement.focus());
  }

  clear(): void {
    const element = this.task().nativeElement;
    element.value = '';
    element.focus();
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The cursor is already blinking in the box when the page opens. Type something and press **Clear**: the box empties and the cursor returns to it.',
        gu: 'Page ખૂલે ત્યારે box માં cursor પહેલેથી ઝબકતો હોય છે. કંઈક લખીને **Clear** દબાવો: box ખાલી થાય છે અને cursor પાછો તેમાં આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: viewChildren counts a list', gu: 'ઉદાહરણ 3: viewChildren થી યાદી ગણો' } },
    {
      type: 'p',
      text: {
        en: 'Every list item has the same name `#row`. `viewChildren` collects them all, and the count follows the list without any extra code.',
        gu: 'દરેક list item નું એક જ નામ `#row` છે. `viewChildren` બધાને ભેગા કરે છે, અને વધારાના કોડ વગર ગણતરી યાદી પ્રમાણે બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, ElementRef, computed, signal, viewChildren } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <ul>
      @for (city of cities(); track city) {
        <li #row>{{ city }}</li>
      }
    </ul>
    <p>Rows on screen: {{ count() }}</p>
    <div><button (click)="add()">Add Surat</button></div>
  \`,
})
export class App {
  cities = signal(['Rajkot', 'Vadodara']);
  rows = viewChildren<ElementRef<HTMLLIElement>>('row');
  count = computed(() => this.rows().length);

  add(): void {
    this.cities.update((list) => (list.includes('Surat') ? list : [...list, 'Surat']));
  }
}`,
      output: `Rajkot
Vadodara
Rows on screen: 2
Add Surat`,
    },
    {
      type: 'p',
      text: {
        en: 'After **Add Surat** a third row appears and the count becomes 3.',
        gu: '**Add Surat** દબાવ્યા પછી ત્રીજી row આવે છે અને ગણતરી 3 થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Call a method of a child', gu: 'ઉદાહરણ 4: Child નો method બોલાવો' } },
    {
      type: 'p',
      text: {
        en: 'When the query points to a component, you get the component object and can use its public methods.',
        gu: 'Query component તરફ હોય ત્યારે તમને component object મળે છે અને તેના public methods વાપરી શકાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: \`<p>Laps: {{ laps() }}</p>\`,
})
export class Counter {
  laps = signal(0);

  addLap(): void {
    this.laps.update((value) => value + 1);
  }

  reset(): void {
    this.laps.set(0);
  }
}

@Component({
  selector: 'app-root',
  imports: [Counter],
  template: \`
    <app-counter />
    <div>
      <button (click)="lap()">Lap done</button>
      <button (click)="restart()">Restart</button>
    </div>
  \`,
})
export class App {
  counter = viewChild.required(Counter);

  lap(): void {
    this.counter().addLap();
  }

  restart(): void {
    this.counter().reset();
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The screen starts with "Laps: 0". **Lap done** increases it and **Restart** makes it 0 again.',
        gu: 'Screen "Laps: 0" થી શરૂ થાય છે. **Lap done** તેને વધારે છે અને **Restart** ફરી 0 કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: contentChild and contentChildren in tabs', gu: 'ઉદાહરણ 5: Tabs માં contentChild અને contentChildren' } },
    {
      type: 'p',
      text: {
        en: 'A realistic component: the tab group reads the tabs that the **parent** placed inside it, builds the buttons from their titles and shows only the selected one. A heading is also found with `contentChild`.',
        gu: 'એક વાસ્તવિક component: tab group **parent** એ અંદર મૂકેલા tabs વાંચે છે, તેમના titles થી buttons બનાવે છે અને પસંદ કરેલું જ બતાવે છે. Heading પણ `contentChild` થી શોધાય છે.',
      },
    },
    {
      type: 'code',
      code: `import {
  Component,
  ElementRef,
  computed,
  contentChild,
  contentChildren,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-tab',
  template: \`
    @if (active()) {
      <ng-content />
    }
  \`,
})
export class Tab {
  title = input.required<string>();
  active = signal(false);
}

@Component({
  selector: 'app-tabs',
  template: \`
    <ng-content select="h3" />
    <p>Heading found: {{ hasHeading() }}</p>
    <div>
      @for (tab of tabs(); track tab) {
        <button (click)="select(tab)">{{ tab.title() }}</button>
      }
    </div>
    <ng-content />
  \`,
})
export class Tabs {
  heading = contentChild<ElementRef<HTMLHeadingElement>>('heading');
  tabs = contentChildren(Tab);
  hasHeading = computed(() => (this.heading() ? 'yes' : 'no'));

  ngAfterContentInit(): void {
    this.select(this.tabs()[0]);
  }

  select(selected: Tab): void {
    for (const tab of this.tabs()) {
      tab.active.set(tab === selected);
    }
  }
}

@Component({
  selector: 'app-root',
  imports: [Tabs, Tab],
  template: \`
    <app-tabs>
      <h3 #heading>School info</h3>
      <app-tab title="Timing"><p>8 AM to 1 PM</p></app-tab>
      <app-tab title="Address"><p>Station Road</p></app-tab>
    </app-tabs>
  \`,
})
export class App {}`,
    },
    {
      type: 'p',
      text: {
        en: 'You see "School info", "Heading found: yes", two buttons and "8 AM to 1 PM". Pressing **Address** replaces the timing with "Station Road".',
        gu: 'તમને "School info", "Heading found: yes", બે buttons અને "8 AM to 1 PM" દેખાય છે. **Address** દબાવતાં સમયની જગ્યાએ "Station Road" આવે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Easy memory trick: **view** means "what I wrote in my template", **content** means "what my parent put inside me".',
        gu: 'યાદ રાખવાની સહેલી રીત: **view** એટલે "મેં મારા template માં લખેલું", **content** એટલે "parent એ મારી અંદર મૂકેલું".',
      },
    },
  ],
  questions: [],
};
