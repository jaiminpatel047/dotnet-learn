import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-testing',
  title: { en: 'Testing with TestBed and Vitest', gu: 'TestBed અને Vitest થી testing' },
  summary: {
    en: 'Write small programs that check your app for you.',
    gu: 'તમારી app ને તમારા વતી તપાસે તેવા નાના programs લખો.',
  },
  difficulty: 'Medium',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **unit test** is code that runs a small piece of your app and checks the answer. **Vitest** runs the tests. **TestBed** is Angular\'s tool that creates components and services inside a test.',
        gu: '**Unit test** એવો code છે જે app નો નાનો ભાગ ચલાવી જવાબ તપાસે છે. **Vitest** tests ચલાવે છે. **TestBed** Angular નું સાધન છે જે test ની અંદર components અને services બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Clicking through the whole app after every change is slow, and you will forget something. Tests repeat the checks in seconds and tell you what broke.',
        gu: 'દરેક ફેરફાર પછી આખી app click કરીને તપાસવી ધીમી છે, અને કંઈક ભુલાઈ જાય છે. Tests થોડી seconds માં એ જ તપાસ ફરી કરે છે અને કહે છે કે શું બગડ્યું.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A cook tastes the dal before serving it. If something is wrong, it is fixed in the kitchen, not at the guest\'s table.',
        gu: 'રસોઈયો પીરસતાં પહેલાં દાળ ચાખે છે. કંઈ ખોટું હોય તો રસોડામાં જ સુધરે છે, મહેમાનની થાળીમાં નહીં.',
      },
    },
    { type: 'h', text: { en: 'Run the tests', gu: 'Tests ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'A new Angular project uses Vitest by default. Test files end with `.spec.ts` and sit next to the code they check. Vitest runs them in a pretend browser (`jsdom` or `happy-dom`), so no window opens.',
        gu: 'નવો Angular project default રીતે Vitest વાપરે છે. Test files નું નામ `.spec.ts` થી પૂરું થાય છે અને તે તપાસાતા code ની બાજુમાં રહે છે. Vitest તેને નકલી browser (`jsdom` કે `happy-dom`) માં ચલાવે છે, એટલે કોઈ window ખૂલતી નથી.',
      },
    },
    {
      type: 'code',
      code: `ng test               # run and keep watching for changes
ng test --no-watch    # run once, for example on a build server`,
    },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'describe', gu: 'describe' }, { en: 'A group of tests.', gu: 'Tests નું જૂથ.' }],
        [{ en: 'it', gu: 'it' }, { en: 'One test.', gu: 'એક test.' }],
        [{ en: 'expect', gu: 'expect' }, { en: 'States what the answer should be.', gu: 'જવાબ શું હોવો જોઈએ તે કહે છે.' }],
        [{ en: 'beforeEach', gu: 'beforeEach' }, { en: 'Setup that runs before every test.', gu: 'દરેક test પહેલાં ચાલતી તૈયારી.' }],
        [{ en: 'fixture', gu: 'fixture' }, { en: 'A holder for a created component and its HTML.', gu: 'બનાવેલું component અને તેનું HTML રાખનાર.' }],
        [{ en: 'vi.fn()', gu: 'vi.fn()' }, { en: 'A fake function that remembers how it was called.', gu: 'નકલી function જે યાદ રાખે છે કે કેવી રીતે call થયું.' }],
      ],
    },
    { type: 'h', text: { en: 'How a test is written', gu: 'Test કેવી રીતે લખાય' } },
    {
      type: 'list',
      items: [
        { en: '**Arrange**: create what you need.', gu: '**Arrange**: જે જોઈએ તે તૈયાર કરો.' },
        { en: '**Act**: call a method or click a button.', gu: '**Act**: method call કરો કે button click કરો.' },
        { en: '**Assert**: use `expect` to check the result.', gu: '**Assert**: `expect` થી પરિણામ તપાસો.' },
        { en: 'After creating or changing a component, write `await fixture.whenStable()` so the screen is updated.', gu: 'Component બનાવ્યા કે બદલ્યા પછી screen update થાય તે માટે `await fixture.whenStable()` લખો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Older projects use **Jasmine** with **Karma**. `describe`, `it` and `expect` look the same, but fakes are made with `jasmine.createSpy` and not `vi.fn()`. You may also meet `fakeAsync` and `tick`, which depend on zone.js.',
        gu: 'જૂના projects **Jasmine** અને **Karma** વાપરે છે. `describe`, `it` અને `expect` એ જ દેખાય છે, પણ નકલી function `vi.fn()` ને બદલે `jasmine.createSpy` થી બને છે. zone.js પર આધારિત `fakeAsync` અને `tick` પણ જોવા મળી શકે.',
      },
    },
    { type: 'h', text: { en: 'What to test', gu: 'શું test કરવું' } },
    {
      type: 'p',
      text: {
        en: 'Test your own rules: calculations, what the screen shows, what happens on a click, and how errors are handled. Do not test that Angular itself works.',
        gu: 'તમારા પોતાના નિયમો test કરો: ગણતરી, screen શું બતાવે છે, click પર શું થાય છે અને errors કેવી રીતે સંભળાય છે. Angular પોતે ચાલે છે કે નહીં તે test ન કરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Reading the HTML before `whenStable()`, so it still shows the old text.', gu: '`whenStable()` પહેલાં HTML વાંચવું, એટલે જૂનું text જ દેખાય.' },
        { en: 'Calling the real server from a test. Use a fake.', gu: 'Test માંથી સાચા server ને call કરવું. નકલી વાપરો.' },
        { en: 'Tests that depend on each other. Each one must pass on its own.', gu: 'એકબીજા પર આધારિત tests. દરેક test એકલો પાસ થવો જોઈએ.' },
        { en: 'A test with no `expect`. It passes but checks nothing.', gu: '`expect` વગરનો test. તે પાસ થાય છે પણ કંઈ તપાસતો નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Test a plain function', gu: 'ઉદાહરણ 1: સાદું function test કરો' } },
    {
      type: 'p',
      text: {
        en: 'No Angular is needed. Each `it` checks one case. `describe`, `it` and `expect` are available without import in a CLI project.',
        gu: 'Angular ની જરૂર નથી. દરેક `it` એક કિસ્સો તપાસે છે. CLI project માં `describe`, `it` અને `expect` import વગર મળે છે.',
      },
    },
    {
      type: 'code',
      code: `// grade.spec.ts
function grade(marks: number): string {
  if (marks >= 70) {
    return 'Distinction';
  }
  return marks >= 35 ? 'Pass' : 'Fail';
}

describe('grade', () => {
  it('gives Distinction from 70', () => {
    expect(grade(70)).toBe('Distinction');
  });

  it('gives Pass from 35', () => {
    expect(grade(35)).toBe('Pass');
  });

  it('gives Fail below 35', () => {
    expect(grade(34)).toBe('Fail');
  });
});`,
    },
    {
      type: 'p',
      text: {
        en: 'We test the **edges** (70, 35, 34), because mistakes such as `>` in place of `>=` hide there.',
        gu: 'આપણે **કિનારાની values** (70, 35, 34) test કરીએ છીએ, કારણ કે `>=` ની જગ્યાએ `>` જેવી ભૂલ ત્યાં છુપાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Test a service', gu: 'ઉદાહરણ 2: Service test કરો' } },
    {
      type: 'p',
      text: {
        en: '`TestBed.inject` gives you the service. Every test gets a fresh one.',
        gu: '`TestBed.inject` તમને service આપે છે. દરેક test ને નવી service મળે છે.',
      },
    },
    {
      type: 'code',
      code: `// cart.spec.ts
import { computed, Injectable, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

@Injectable({ providedIn: 'root' })
class Cart {
  private items = signal<number[]>([]);
  count = computed(() => this.items().length);
  total = computed(() => this.items().reduce((sum, price) => sum + price, 0));

  add(price: number) {
    this.items.update((list) => [...list, price]);
  }
}

describe('Cart', () => {
  let cart: Cart;

  beforeEach(() => {
    cart = TestBed.inject(Cart);
  });

  it('starts empty', () => {
    expect(cart.count()).toBe(0);
    expect(cart.total()).toBe(0);
  });

  it('adds prices', () => {
    cart.add(50);
    cart.add(30);

    expect(cart.count()).toBe(2);
    expect(cart.total()).toBe(80);
  });
});`,
    },
    {
      type: 'p',
      text: {
        en: 'Signals are easy to test: call them and compare. No waiting is needed for a `computed`.',
        gu: 'Signals test કરવા સહેલા છે: call કરો અને સરખાવો. `computed` માટે રાહ જોવી પડતી નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Test a component and a click', gu: 'ઉદાહરણ 3: Component અને click test કરો' } },
    {
      type: 'p',
      text: {
        en: '`createComponent` builds the component with its HTML. We read the text, click the button and read again.',
        gu: '`createComponent` component ને તેના HTML સાથે બનાવે છે. આપણે text વાંચીએ, button click કરીએ અને ફરી વાંચીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `// counter.spec.ts
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

@Component({
  selector: 'app-counter',
  template: \`
    <p>Count: {{ count() }}</p>
    <button (click)="count.set(count() + 1)">Add</button>
  \`,
})
class Counter {
  count = signal(0);
}

describe('Counter', () => {
  it('shows 0 at first and 1 after a click', async () => {
    const fixture = TestBed.createComponent(Counter);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('p')?.textContent).toBe('Count: 0');

    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('p')?.textContent).toBe('Count: 1');
  });
});`,
    },
    {
      type: 'p',
      text: {
        en: 'This tests what the user sees and does, so it keeps passing even if you rename things inside the class.',
        gu: 'આ user જે જુએ અને કરે તે test કરે છે, એટલે class ની અંદરનાં નામ બદલો તો પણ test પાસ થતો રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Input, output and a fake service', gu: 'ઉદાહરણ 4: Input, output અને નકલી service' } },
    {
      type: 'p',
      text: {
        en: '`setInput` gives the component its input. `providers` swaps the real service for a fake. `vi.fn()` records what the output sent.',
        gu: '`setInput` component ને input આપે છે. `providers` સાચી service ની જગ્યાએ નકલી મૂકે છે. `vi.fn()` output એ શું મોકલ્યું તે નોંધે છે.',
      },
    },
    {
      type: 'code',
      code: `// product-card.spec.ts
import { Component, inject, Injectable, input, output } from '@angular/core';
import { TestBed } from '@angular/core/testing';

@Injectable({ providedIn: 'root' })
class Offer {
  discount(): number {
    return new Date().getDay() === 0 ? 10 : 0; // changes with the day
  }
}

@Component({
  selector: 'app-product-card',
  template: \`
    <h3>{{ name() }}</h3>
    <p>Pay {{ price() - offer.discount() }}</p>
    <button (click)="buy.emit(name())">Buy</button>
  \`,
})
class ProductCard {
  offer = inject(Offer);
  name = input.required<string>();
  price = input.required<number>();
  buy = output<string>();
}

describe('ProductCard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: Offer, useValue: { discount: () => 25 } }],
    });
  });

  it('shows the discounted price and reports the purchase', async () => {
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('name', 'Bag');
    fixture.componentRef.setInput('price', 500);

    const bought = vi.fn();
    fixture.componentInstance.buy.subscribe(bought);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('p')?.textContent).toBe('Pay 475');

    page.querySelector('button')?.click();
    expect(bought).toHaveBeenCalledWith('Bag');
  });
});`,
    },
    {
      type: 'p',
      text: {
        en: 'The real discount depends on the day, so a test using it would fail on some days. The fake always answers 25.',
        gu: 'સાચું discount વાર પર આધારિત છે, એટલે તે વાપરતો test અમુક દિવસે fail થાય. નકલી service હંમેશા 25 જ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Test HTTP without a server', gu: 'ઉદાહરણ 5: Server વગર HTTP test કરો' } },
    {
      type: 'p',
      text: {
        en: '`HttpTestingController` catches the request, lets you check it, and lets you send any reply, including an error.',
        gu: '`HttpTestingController` request પકડે છે, તમે તેને તપાસી શકો અને કોઈ પણ જવાબ, error પણ, મોકલી શકો.',
      },
    },
    {
      type: 'code',
      code: `// student-api.spec.ts
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { inject, Injectable } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { catchError, firstValueFrom, map, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
class StudentApi {
  private http = inject(HttpClient);

  names() {
    return this.http.get<{ name: string }[]>('/api/students').pipe(
      map((list) => list.map((s) => s.name)),
      catchError(() => of<string[]>([])),
    );
  }
}

describe('StudentApi', () => {
  let api: StudentApi;
  let server: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(StudentApi);
    server = TestBed.inject(HttpTestingController);
  });

  afterEach(() => server.verify()); // no unexpected requests

  it('returns only the names', async () => {
    const result = firstValueFrom(api.names());

    const request = server.expectOne('/api/students');
    expect(request.request.method).toBe('GET');
    request.flush([{ name: 'Asha' }, { name: 'Ravi' }]);

    expect(await result).toEqual(['Asha', 'Ravi']);
  });

  it('returns an empty list when the server fails', async () => {
    const result = firstValueFrom(api.names());

    server.expectOne('/api/students').flush('Oops', { status: 500, statusText: 'Server Error' });

    expect(await result).toEqual([]);
  });
});`,
    },
    {
      type: 'list',
      items: [
        { en: 'Call the service and **subscribe first** (`firstValueFrom` does it). Without a subscriber no request is sent.', gu: 'Service call કરો અને **પહેલાં subscribe કરો** (`firstValueFrom` તે કરે છે). Subscriber વગર request જતી નથી.' },
        { en: '`provideHttpClientTesting()` must come after `provideHttpClient()`.', gu: '`provideHttpClientTesting()` `provideHttpClient()` પછી આવવું જોઈએ.' },
      ],
    },
  ],
  questions: [],
};
