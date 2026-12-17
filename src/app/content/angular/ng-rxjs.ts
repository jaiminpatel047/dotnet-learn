import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-rxjs',
  title: { en: 'RxJS basics', gu: 'RxJS ની મૂળ બાબતો' },
  summary: {
    en: 'Work with values that arrive over time: Observable, operators and safe unsubscribing.',
    gu: 'સમય જતાં આવતી values સાથે કામ કરો: Observable, operators અને સલામત unsubscribe.',
  },
  difficulty: 'Hard',
  minutes: 35,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**RxJS** is a library for values that arrive **over time**. An **Observable** is a source of such values. It can give zero, one or many values, then finish or fail. Angular uses it in `HttpClient`, the router and reactive forms.',
        gu: '**RxJS** એ **સમય જતાં** આવતી values માટેની library છે. **Observable** એવી values નો સ્ત્રોત છે. તે શૂન્ય, એક કે અનેક values આપી શકે, પછી પૂરું થાય કે નિષ્ફળ જાય. Angular તેને `HttpClient`, router અને reactive forms માં વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Think of a search box. The user types many letters, you should wait for a pause, send only one request and ignore old answers. With plain code this is messy. With RxJS operators it is a few lines.',
        gu: 'Search box વિચારો. User ઘણા અક્ષર type કરે છે, તમારે થોભવાની રાહ જોવી, એક જ request મોકલવી અને જૂના જવાબ અવગણવા પડે. સાદા code માં આ ગૂંચવણભર્યું છે. RxJS operators થી થોડી lines માં થાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A YouTube channel is an Observable. **Subscribe** and you receive every new video. **Unsubscribe** and they stop. If you never subscribe, nothing reaches you. Operators are like filters: "show only the cooking videos".',
        gu: 'YouTube channel એ Observable છે. **Subscribe** કરો તો દરેક નવો video મળે. **Unsubscribe** કરો તો બંધ. Subscribe ન કરો તો કંઈ પહોંચે નહીં. Operators filter જેવા છે: "ફક્ત રસોઈના videos બતાવો".',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'An Observable usually does nothing until someone calls `subscribe`.', gu: 'કોઈ `subscribe` ન કરે ત્યાં સુધી Observable સામાન્ય રીતે કંઈ કરતું નથી.' },
        { en: '`subscribe` can receive `next` (a value), `error` (failure) and `complete` (finished).', gu: '`subscribe` ને `next` (value), `error` (નિષ્ફળતા) અને `complete` (પૂરું) મળી શકે.' },
        { en: '**Operators** go inside `pipe(...)`. Each one takes the values and gives a new Observable.', gu: '**Operators** `pipe(...)` ની અંદર લખાય છે. દરેક values લઈને નવું Observable આપે છે.' },
        { en: 'By custom, names of Observables often end with `$`, like `search$`.', gu: 'રિવાજ પ્રમાણે Observable ના નામ ઘણી વાર `$` પર પૂરા થાય છે, જેમ કે `search$`.' },
      ],
    },
    { type: 'h', text: { en: 'The operators of this lesson', gu: 'આ પાઠના operators' } },
    {
      type: 'table',
      head: [
        { en: 'Operator', gu: 'Operator' },
        { en: 'What it does', gu: 'તે શું કરે છે' },
      ],
      rows: [
        [{ en: '`map`', gu: '`map`' }, { en: 'Changes each value.', gu: 'દરેક value બદલે છે.' }],
        [{ en: '`filter`', gu: '`filter`' }, { en: 'Lets only some values pass.', gu: 'ફક્ત અમુક values પસાર થવા દે છે.' }],
        [{ en: '`debounceTime`', gu: '`debounceTime`' }, { en: 'Waits for a quiet gap, then sends the last value.', gu: 'શાંત ગાળાની રાહ જુએ, પછી છેલ્લી value મોકલે.' }],
        [{ en: '`distinctUntilChanged`', gu: '`distinctUntilChanged`' }, { en: 'Skips a value equal to the previous one.', gu: 'આગળની value જેવી જ value છોડી દે છે.' }],
        [{ en: '`switchMap`', gu: '`switchMap`' }, { en: 'Starts a new inner Observable and cancels the old one.', gu: 'નવું અંદરનું Observable શરૂ કરે અને જૂનું રદ કરે.' }],
        [{ en: '`takeUntilDestroyed`', gu: '`takeUntilDestroyed`' }, { en: 'Unsubscribes when the component is destroyed.', gu: 'Component નાશ પામે ત્યારે unsubscribe કરે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'RxJS or signals?', gu: 'RxJS કે signals?' } },
    {
      type: 'p',
      text: {
        en: 'Use **signals** to hold the current state shown on screen. Use **RxJS** for events over time, with waiting, cancelling or combining. You can move between them: `toSignal` turns an Observable into a signal, and `toObservable` does the reverse. Older templates use the `async` pipe: `users$ | async`.',
        gu: 'Screen પર દેખાતી હાલની state રાખવા **signals** વાપરો. રાહ જોવી, રદ કરવું કે જોડવું હોય તેવી સમય સાથેની events માટે **RxJS** વાપરો. બંને વચ્ચે ફેરવી શકાય: `toSignal` Observable ને signal બનાવે છે, અને `toObservable` ઊલટું કરે છે. જૂના templates `async` pipe વાપરે છે: `users$ | async`.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Never unsubscribing from a never-ending source such as `interval`. It keeps running after the page is gone (a **memory leak**).', gu: '`interval` જેવા અનંત સ્ત્રોતથી unsubscribe ન કરવું. Page ગયા પછી પણ તે ચાલુ રહે છે (**memory leak**).' },
        { en: 'Writing `subscribe` inside `subscribe`. Use `switchMap` instead.', gu: '`subscribe` ની અંદર `subscribe` લખવું. તેના બદલે `switchMap` વાપરો.' },
        { en: 'Using `switchMap` for saving. A new save cancels the wait for the old one. For saves, `concatMap` is usually safer.', gu: 'Save કરવા `switchMap` વાપરવું. નવી save જૂનીની રાહ રદ કરે છે. Save માટે `concatMap` સામાન્ય રીતે વધુ સલામત છે.' },
        { en: 'Calling `takeUntilDestroyed()` with no argument outside the constructor or a field. There you must pass a `DestroyRef`.', gu: 'Constructor કે field ની બહાર argument વગર `takeUntilDestroyed()` call કરવું. ત્યાં `DestroyRef` આપવો પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Observable and subscribe', gu: 'ઉદાહરણ 1: Observable અને subscribe' } },
    {
      type: 'p',
      text: {
        en: 'We create our own Observable that sends two values and then says it is complete.',
        gu: 'આપણે પોતાનું Observable બનાવીએ છીએ જે બે values મોકલીને પૂરું થયાનું જણાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { Observable } from 'rxjs';

const greetings$ = new Observable<string>((subscriber) => {
  subscriber.next('Namaste');
  subscriber.next('Hello');
  subscriber.complete();
});

@Component({
  selector: 'app-root',
  template: \`
    @for (line of lines(); track line) {
      <p>{{ line }}</p>
    }
  \`,
})
export class App {
  lines = signal<string[]>([]);

  constructor() {
    greetings$.subscribe({
      next: (value) => this.add(value),
      complete: () => this.add('Done'),
    });
  }

  add(text: string) {
    this.lines.update((list) => [...list, text]);
  }
}`,
      output: `Namaste
Hello
Done`,
    },
    { type: 'h', text: { en: 'Example 2: map and filter', gu: 'ઉદાહરણ 2: map અને filter' } },
    {
      type: 'p',
      text: {
        en: '`filter` keeps the passing marks and `map` turns each number into a sentence. `toSignal` subscribes for us.',
        gu: '`filter` પાસ ગુણ રાખે છે અને `map` દરેક સંખ્યાને વાક્ય બનાવે છે. `toSignal` આપણા વતી subscribe કરે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, from, map, toArray } from 'rxjs';

@Component({
  selector: 'app-root',
  template: \`
    <ul>
      @for (item of passed(); track item) {
        <li>{{ item }}</li>
      }
    </ul>
  \`,
})
export class App {
  passed = toSignal(
    from([78, 20, 91, 33, 45]).pipe(
      filter((marks) => marks >= 35),
      map((marks) => 'Passed with ' + marks),
      toArray(),
    ),
    { initialValue: [] },
  );
}`,
      output: `Passed with 78
Passed with 91
Passed with 45`,
    },
    { type: 'h', text: { en: 'Example 3: A timer with takeUntilDestroyed', gu: 'ઉદાહરણ 3: takeUntilDestroyed સાથે timer' } },
    {
      type: 'p',
      text: {
        en: '`interval` never ends by itself. `takeUntilDestroyed` stops it when the `Clock` component is removed from the screen.',
        gu: '`interval` પોતાની મેળે કદી અટકતું નથી. `Clock` component screen પરથી હટે ત્યારે `takeUntilDestroyed` તેને રોકે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

@Component({
  selector: 'app-clock',
  template: \`<p>Seconds: {{ seconds() }}</p>\`,
})
class Clock {
  seconds = signal(0);

  constructor() {
    interval(1000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.seconds.update((s) => s + 1));
  }
}

@Component({
  selector: 'app-root',
  imports: [Clock],
  template: \`
    <div><button (click)="show.set(!show())">Show or hide clock</button></div>
    @if (show()) {
      <app-clock />
    }
  \`,
})
export class App {
  show = signal(true);
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The number grows every second. Clicking the button removes the clock and its timer stops. Clicking again creates a new clock that starts from 0.',
        gu: 'Number દર second વધે છે. Button દબાવવાથી clock હટે છે અને તેનું timer અટકે છે. ફરી દબાવવાથી નવી clock 0 થી શરૂ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: switchMap keeps only the latest', gu: 'ઉદાહરણ 4: switchMap ફક્ત છેલ્લું રાખે છે' } },
    {
      type: 'p',
      text: {
        en: 'The user picks student 1 and immediately student 2. `switchMap` cancels the work for student 1, so an old answer can never appear.',
        gu: 'User student 1 પસંદ કરે છે અને તરત student 2. `switchMap` student 1 નું કામ રદ કરે છે, એટલે જૂનો જવાબ કદી દેખાતો નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, map, switchMap, timer } from 'rxjs';

function loadStudent(id: number) {
  const names = ['', 'Asha', 'Ravi'];
  return timer(60).pipe(map(() => names[id]));
}

@Component({
  selector: 'app-root',
  template: \`
    <div>
      <button (click)="pick.next(1)">Student 1</button>
      <button (click)="pick.next(2)">Student 2</button>
    </div>
    @for (name of received(); track $index) {
      <p>Received: {{ name }}</p>
    }
  \`,
})
export class App {
  pick = new Subject<number>();
  received = signal<string[]>([]);

  constructor() {
    this.pick
      .pipe(
        switchMap((id) => loadStudent(id)),
        takeUntilDestroyed(),
      )
      .subscribe((name) => this.received.update((list) => [...list, name]));

    this.pick.next(1);
    this.pick.next(2);
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Only one line appears at start: `Received: Ravi`. A `Subject` is an Observable that you can push values into with `next`.',
        gu: 'શરૂઆતમાં એક જ line દેખાય છે: `Received: Ravi`. `Subject` એવું Observable છે જેમાં તમે `next` થી values નાખી શકો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A search box', gu: 'ઉદાહરણ 5: Search box' } },
    {
      type: 'p',
      text: {
        en: 'The realistic recipe: wait for a pause, skip repeats, cancel old searches, and show the result as a signal. We type three values in the constructor to imitate a user.',
        gu: 'વાસ્તવિક રીત: થોભવાની રાહ જુઓ, પુનરાવર્તન છોડો, જૂની search રદ કરો, અને પરિણામ signal રૂપે બતાવો. User ની નકલ કરવા constructor માં ત્રણ values type કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, delay, distinctUntilChanged, map, of, switchMap, tap } from 'rxjs';

const cities = ['Ahmedabad', 'Anand', 'Amreli', 'Surat', 'Rajkot'];

function searchCities(text: string) {
  const found = cities.filter((c) => c.toLowerCase().startsWith(text.toLowerCase()));
  return of(found).pipe(delay(30));
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  template: \`
    <div><input [formControl]="query" placeholder="Type a city" /></div>
    <p>Searches sent: {{ searches }}</p>
    <ul>
      @for (city of results(); track city) {
        <li>{{ city }}</li>
      }
    </ul>
  \`,
})
export class App {
  query = new FormControl('', { nonNullable: true });
  searches = 0;

  results = toSignal(
    this.query.valueChanges.pipe(
      map((text) => text.trim()),
      debounceTime(100),
      distinctUntilChanged(),
      tap(() => this.searches++),
      switchMap((text) => searchCities(text)),
    ),
    { initialValue: [] },
  );

  constructor() {
    this.query.setValue('A');
    this.query.setValue('An');
    this.query.setValue('Ana');
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'After a short pause you see `Searches sent: 1` and `Anand`, although the text changed three times. The plain field `searches` shows correctly only because the `results` signal changes right after it; in real code prefer a signal.',
        gu: 'થોડી વાર પછી `Searches sent: 1` અને `Anand` દેખાય છે, ભલે text ત્રણ વાર બદલાયું. સાદું field `searches` બરાબર દેખાય છે કારણ કે તરત પછી `results` signal બદલાય છે; ખરા code માં signal વાપરવું સારું.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'You do not need to learn all RxJS operators. The few in this lesson cover most everyday Angular work.',
        gu: 'તમારે RxJS ના બધા operators શીખવાની જરૂર નથી. આ પાઠના થોડા operators Angular નું મોટા ભાગનું રોજનું કામ આવરી લે છે.',
      },
    },
  ],
  questions: [],
};
