import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-linked-signal-resource',
  title: { en: 'linkedSignal and resource', gu: 'linkedSignal અને resource' },
  summary: {
    en: 'Signals that reset themselves, and signals that load data which arrives later.',
    gu: 'પોતે reset થતા signals, અને પછીથી આવતો data load કરતા signals.',
  },
  difficulty: 'Hard',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: '`linkedSignal` is a signal you can **change yourself**, but which also **resets** when another signal changes.', gu: '`linkedSignal` એવો signal છે જેને તમે **જાતે બદલી** શકો, પણ બીજો signal બદલાય ત્યારે તે **reset** પણ થાય છે.' },
        { en: '`resource` loads data that comes **later** (a Promise) and gives you the value, loading and error as signals.', gu: '`resource` **પછીથી** આવતો data (Promise) load કરે છે અને value, loading અને error signals તરીકે આપે છે.' },
        { en: '`rxResource` is the same idea for an RxJS **Observable**.', gu: '`rxResource` એ જ વિચાર RxJS **Observable** માટે છે.' },
        { en: '`toSignal` turns an Observable into a signal.', gu: '`toSignal` Observable ને signal માં ફેરવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેમની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: '`computed` cannot be edited and cannot wait for a server. But real screens need both: a quantity box that goes back to 1 when you pick another product, and details that are fetched when you pick another student.',
        gu: '`computed` બદલી શકાતો નથી અને server ની રાહ જોઈ શકતો નથી. પણ સાચી screens ને બંને જોઈએ છે: બીજી product પસંદ કરો ત્યારે 1 પર પાછું જતું quantity box, અને બીજો વિદ્યાર્થી પસંદ કરો ત્યારે મંગાવાતી વિગતો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '`linkedSignal` is like a form with a suggested answer: you may overwrite it, but a new form comes with a new suggestion. `resource` is like ordering food: you see "preparing", then the food, or "sorry, not available".',
        gu: '`linkedSignal` સૂચવેલા જવાબ વાળા form જેવું છે: તમે બદલી શકો, પણ નવું form નવા સૂચન સાથે આવે. `resource` જમવાનું order કરવા જેવું છે: પહેલાં "બની રહ્યું છે", પછી વાનગી, અથવા "માફ કરો, નથી".',
      },
    },
    { type: 'h', text: { en: 'How resource works', gu: 'resource કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '`params` reads signals and says **what** to load. When it changes, loading starts again.', gu: '`params` signals વાંચીને કહે છે કે **શું** load કરવું. તે બદલાય એટલે ફરી load શરૂ થાય છે.' },
        { en: '`loader` receives `params` and an `abortSignal`, and returns a Promise.', gu: '`loader` ને `params` અને `abortSignal` મળે છે, અને તે Promise પાછું આપે છે.' },
        { en: 'If `params` returns `undefined`, nothing is loaded and the status is `idle`.', gu: '`params` `undefined` આપે તો કંઈ load થતું નથી અને status `idle` રહે છે.' },
        { en: 'If a new request starts, the old result is ignored and its `abortSignal` fires.', gu: 'નવી request શરૂ થાય તો જૂનું પરિણામ અવગણાય છે અને તેનો `abortSignal` fire થાય છે.' },
        { en: '`rxResource` uses `stream` instead of `loader`, and `stream` returns an Observable.', gu: '`rxResource` માં `loader` ને બદલે `stream` હોય છે, જે Observable આપે છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Member', gu: 'Member' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`value()`', gu: '`value()`' }, { en: 'The loaded data. Reading it in the error state throws.', gu: 'Load થયેલો data. Error સ્થિતિમાં વાંચો તો error ફેંકાય છે.' }],
        [{ en: '`hasValue()`', gu: '`hasValue()`' }, { en: 'Is it safe to read the value?', gu: 'Value વાંચવી સલામત છે?' }],
        [{ en: '`isLoading()`', gu: '`isLoading()`' }, { en: 'Is work going on right now?', gu: 'અત્યારે કામ ચાલુ છે?' }],
        [{ en: '`error()`', gu: '`error()`' }, { en: 'What went wrong.', gu: 'શું ખોટું થયું.' }],
        [{ en: '`status()`', gu: '`status()`' }, { en: '`idle`, `loading`, `reloading`, `resolved`, `error` or `local`.', gu: '`idle`, `loading`, `reloading`, `resolved`, `error` અથવા `local`.' }],
        [{ en: '`reload()`', gu: '`reload()`' }, { en: 'Load the same thing again.', gu: 'એ જ વસ્તુ ફરી load કરો.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે કયું વાપરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Need', gu: 'જરૂર' },
        { en: 'Use', gu: 'વાપરો' },
      ],
      rows: [
        [{ en: 'A value only calculated', gu: 'ફક્ત ગણાતી value' }, { en: '`computed`', gu: '`computed`' }],
        [{ en: 'Calculated, but the user can edit it', gu: 'ગણાતી, પણ user બદલી શકે' }, { en: '`linkedSignal`', gu: '`linkedSignal`' }],
        [{ en: 'Data from a Promise, like `fetch`', gu: '`fetch` જેવા Promise નો data' }, { en: '`resource`', gu: '`resource`' }],
        [{ en: 'Data from an Observable', gu: 'Observable નો data' }, { en: '`rxResource` or `toSignal`', gu: '`rxResource` અથવા `toSignal`' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'In this project (Angular 22) these APIs are stable. Older projects marked `resource` as experimental. For HTTP there is also `httpResource`. A resource is for **reading** data, not for saving it.',
        gu: 'આ project (Angular 22) માં આ APIs stable છે. જૂના projects માં `resource` experimental ગણાતું. HTTP માટે `httpResource` પણ છે. Resource data **વાંચવા** માટે છે, save કરવા માટે નહીં.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Reading `value()` without checking `error()` or `hasValue()` first.', gu: 'પહેલાં `error()` કે `hasValue()` ચકાસ્યા વગર `value()` વાંચવી.' },
        { en: 'Reading signals only inside `loader`. They are not tracked there. Put them in `params`.', gu: 'Signals ફક્ત `loader` ની અંદર વાંચવા. ત્યાં તે track થતા નથી. તેમને `params` માં મૂકો.' },
        { en: 'Using `toSignal` without `initialValue` and forgetting that the first value is `undefined`.', gu: '`initialValue` વગર `toSignal` વાપરીને ભૂલી જવું કે પહેલી value `undefined` હોય છે.' },
        { en: 'Calling `toSignal` inside a method again and again. Each call makes a new subscription. Call it once, in a field.', gu: '`toSignal` ને method માં વારંવાર call કરવું. દરેક call નવું subscription બનાવે છે. Field માં એક જ વાર call કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A quantity that resets', gu: 'ઉદાહરણ 1: Reset થતી quantity' } },
    {
      type: 'p',
      text: {
        en: 'You can increase the quantity. Choosing another product puts it back to 1.',
        gu: 'તમે quantity વધારી શકો. બીજી product પસંદ કરો એટલે તે પાછી 1 થાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <p>Product: {{ product() }}</p>
    <p>Quantity: {{ quantity() }}</p>
    <div><button (click)="more()">One more</button></div>
    <div><button (click)="product.set('Pencil')">Choose Pencil</button></div>
  \`,
})
export class App {
  readonly product = signal('Notebook');

  readonly quantity = linkedSignal({
    source: this.product,
    computation: () => 1,
  });

  more() {
    this.quantity.update((q) => q + 1);
  }
}`,
      output: `Product: Notebook
Quantity: 1
One more
Choose Pencil`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **One more** twice and you see 3. Then click **Choose Pencil** and it goes back to 1.',
        gu: '**One more** બે વાર દબાવો એટલે 3 દેખાય. પછી **Choose Pencil** દબાવો એટલે તે પાછું 1 થાય.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Keep the choice if it still exists', gu: 'ઉદાહરણ 2: પસંદગી હજી હોય તો રાખો' } },
    {
      type: 'p',
      text: {
        en: '`computation` also receives the **previous** result, so we can keep the selected size when the new list still has it.',
        gu: '`computation` ને **પહેલાંનું** પરિણામ પણ મળે છે, એટલે નવી list માં પસંદ કરેલી size હોય તો તે રાખી શકીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <p>Sizes: {{ sizes().join(', ') }}</p>
    <p>Selected: {{ selected() }}</p>
    <div><button (click)="selected.set('M')">Pick M</button></div>
    <div><button (click)="sizes.set(['M', 'L'])">New shirt</button></div>
  \`,
})
export class App {
  readonly sizes = signal(['S', 'M', 'L']);

  readonly selected = linkedSignal<string[], string>({
    source: this.sizes,
    computation: (sizes, previous) =>
      previous && sizes.includes(previous.value) ? previous.value : sizes[0],
  });
}`,
      output: `Sizes: S, M, L
Selected: S
Pick M
New shirt`,
    },
    {
      type: 'p',
      text: {
        en: 'Pick **M**, then press **New shirt**: M stays selected. Without picking, the old choice S is gone, so M (the first one) is chosen.',
        gu: '**M** પસંદ કરી **New shirt** દબાવો: M પસંદ જ રહે છે. પસંદ ન કરો તો જૂની પસંદગી S હવે નથી, એટલે પહેલી size M પસંદ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: toSignal', gu: 'ઉદાહરણ 3: toSignal' } },
    {
      type: 'p',
      text: {
        en: 'An Observable sends a value after a short wait. `toSignal` lets the template read it like any signal, and it unsubscribes for you.',
        gu: 'એક Observable થોડી વાર પછી value મોકલે છે. `toSignal` થી template તેને કોઈ પણ signal ની જેમ વાંચે છે, અને unsubscribe પણ તે જ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { delay, of } from 'rxjs';

@Component({
  selector: 'app-root',
  template: \`
    <p>City: {{ city() }}</p>
    <p>{{ advice() }}</p>
  \`,
})
export class App {
  private readonly temperature$ = of(38).pipe(delay(50));

  readonly city = toSignal(of('Surat'), { initialValue: '' });
  readonly temperature = toSignal(this.temperature$, { initialValue: 0 });

  readonly advice = computed(() =>
    this.temperature() > 35 ? 'Hot: ' + this.temperature() + ' degrees' : 'Pleasant',
  );
}`,
      output: `City: Surat
Hot: 38 degrees`,
    },
    {
      type: 'p',
      text: {
        en: 'For the first 50 milliseconds the temperature is the initial value 0. The opposite function, `toObservable`, turns a signal into an Observable.',
        gu: 'પહેલા 50 milliseconds સુધી temperature initial value 0 હોય છે. ઊલટું function `toObservable` signal ને Observable માં ફેરવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Load a student with resource', gu: 'ઉદાહરણ 4: resource થી વિદ્યાર્થી load કરો' } },
    {
      type: 'p',
      text: {
        en: 'A fake server answers after 50 milliseconds. Changing the id loads again by itself.',
        gu: 'એક નકલી server 50 milliseconds પછી જવાબ આપે છે. Id બદલો એટલે આપમેળે ફરી load થાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, resource, signal } from '@angular/core';

function fakeServer(id: number): Promise<string> {
  const students = ['Asha', 'Ravi', 'Meera'];
  return new Promise((done) => setTimeout(() => done(students[id - 1]), 50));
}

@Component({
  selector: 'app-root',
  template: \`
    <p>Student id: {{ id() }}</p>
    @if (student.isLoading()) {
      <p>Loading...</p>
    } @else if (student.hasValue()) {
      <p>Name: {{ student.value() }}</p>
    }
    <div><button (click)="next()">Next</button></div>
  \`,
})
export class App {
  readonly id = signal(1);

  readonly student = resource({
    params: () => this.id(),
    loader: ({ params }) => fakeServer(params),
  });

  next() {
    this.id.update((id) => (id % 3) + 1);
  }
}`,
      output: `Student id: 1
Name: Asha
Next`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **Next**: you see `Loading...` for a moment and then `Name: Ravi`.',
        gu: '**Next** દબાવો: થોડી વાર `Loading...` અને પછી `Name: Ravi` દેખાય.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Search with rxResource, errors and reload', gu: 'ઉદાહરણ 5: rxResource, error અને reload સાથે search' } },
    {
      type: 'p',
      text: {
        en: 'A realistic search screen. It handles four situations: loading, error, no result and results.',
        gu: 'એક વાસ્તવિક search screen. તે ચાર સ્થિતિ સંભાળે છે: loading, error, કોઈ પરિણામ નહીં અને પરિણામ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Observable, delay, of, throwError } from 'rxjs';

const BOOKS = ['Angular Basics', 'Angular Signals', 'SQL Made Easy'];

function searchBooks(word: string): Observable<string[]> {
  if (word === 'error') {
    return throwError(() => new Error('Server is busy'));
  }
  const found = BOOKS.filter((b) => b.toLowerCase().includes(word.toLowerCase()));
  return of(found).pipe(delay(50));
}

@Component({
  selector: 'app-root',
  template: \`
    <div><input #box [value]="word()" (input)="word.set(box.value)" /></div>
    @if (books.error(); as error) {
      <p>Problem: {{ error.message }}</p>
      <div><button (click)="books.reload()">Try again</button></div>
    } @else if (books.isLoading()) {
      <p>Searching...</p>
    } @else {
      <ul>
        @for (book of books.value(); track book) {
          <li>{{ book }}</li>
        } @empty {
          <li>No books found</li>
        }
      </ul>
    }
  \`,
})
export class App {
  readonly word = signal('angular');

  readonly books = rxResource({
    params: () => this.word().trim(),
    stream: ({ params }) => searchBooks(params),
    defaultValue: [] as string[],
  });
}`,
      output: `Angular Basics
Angular Signals`,
    },
    {
      type: 'list',
      items: [
        { en: '`params` reads the search word, so every new word starts a new search.', gu: '`params` search શબ્દ વાંચે છે, એટલે દરેક નવો શબ્દ નવી search શરૂ કરે છે.' },
        { en: 'We check `error()` **first**, because reading `value()` in the error state throws.', gu: '`error()` **પહેલાં** ચકાસીએ છીએ, કારણ કે error સ્થિતિમાં `value()` વાંચવાથી error ફેંકાય છે.' },
        { en: 'Type `error` in the box to see the problem message and the **Try again** button.', gu: 'Problem સંદેશ અને **Try again** button જોવા box માં `error` લખો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If you find yourself writing `isLoading`, `error` and `data` signals by hand, `resource` can probably do it for you.',
        gu: 'જો તમે `isLoading`, `error` અને `data` signals જાતે લખતા હો, તો કદાચ `resource` તે કામ તમારા માટે કરી શકે.',
      },
    },
  ],
  questions: [],
};
