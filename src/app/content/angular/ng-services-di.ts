import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-services-di',
  title: { en: 'Services and Dependency Injection', gu: 'Services અને Dependency Injection' },
  summary: {
    en: 'Put shared work in a service and let Angular hand it to whoever needs it.',
    gu: 'સહિયારું કામ service માં મૂકો અને જેને જોઈએ તેને Angular આપે તેમ કરો.',
  },
  difficulty: 'Medium',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **service** is a class that does a job which is not about the screen: fetching data, calculating, logging, keeping shared values. **Dependency Injection (DI)** means you do not create it with `new`. You ask for it with `inject()` and Angular gives it to you.',
        gu: '**Service** એવો class છે જે screen સિવાયનું કામ કરે છે: data લાવવો, ગણતરી, logging, સહિયારી values સાચવવી. **Dependency Injection (DI)** એટલે તમે તેને `new` થી બનાવતા નથી. `inject()` થી માંગો છો અને Angular આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'The same logic is written once and used by many components.', gu: 'એક જ logic એક વાર લખાય છે અને ઘણા components વાપરે છે.' },
        { en: 'Components can share the same data.', gu: 'Components એક જ data વહેંચી શકે છે.' },
        { en: 'In tests, or in another setting, you can swap the real service with a fake one.', gu: 'Tests માં કે બીજી ગોઠવણીમાં સાચી service ને બદલે નકલી મૂકી શકાય.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You do not build a power station to switch on a fan. You put the plug in the socket and electricity is provided. The socket is `inject()`, and the person who decides which power comes is the **provider**.',
        gu: 'પંખો ચલાવવા તમે power station બનાવતા નથી. Plug socket માં મૂકો એટલે વીજળી મળે છે. Socket એ `inject()` છે, અને કઈ વીજળી આવશે તે નક્કી કરનાર **provider** છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '`@Injectable({ providedIn: \'root\' })` makes one shared object for the whole app, created the first time someone asks.', gu: '`@Injectable({ providedIn: \'root\' })` આખી app માટે એક સહિયારો object બનાવે છે, કોઈ પહેલી વાર માંગે ત્યારે.' },
        { en: '`inject(MyService)` is written in a class field or constructor.', gu: '`inject(MyService)` class field કે constructor માં લખાય છે.' },
        { en: 'Angular first looks at the component, then its parents, then the app level. The **nearest** provider wins.', gu: 'Angular પહેલાં component માં, પછી તેના parents માં, પછી app level પર શોધે છે. **સૌથી નજીકનો** provider જીતે છે.' },
        { en: '`providers: [MyService]` on a component makes a **new** object for that component and its children.', gu: 'Component પર `providers: [MyService]` તે component અને તેના children માટે **નવો** object બનાવે છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Where you provide', gu: 'ક્યાં provide કરો' },
        { en: 'How many objects', gu: 'કેટલા objects' },
      ],
      rows: [
        [{ en: '`providedIn: \'root\'`', gu: '`providedIn: \'root\'`' }, { en: 'One for the whole app.', gu: 'આખી app માટે એક.' }],
        [{ en: 'App `providers`', gu: 'App ના `providers`' }, { en: 'One for the whole app, used for settings.', gu: 'આખી app માટે એક, settings માટે વપરાય.' }],
        [{ en: 'Route `providers`', gu: 'Route ના `providers`' }, { en: 'One for that part of the app.', gu: 'App ના તે ભાગ માટે એક.' }],
        [{ en: 'Component `providers`', gu: 'Component ના `providers`' }, { en: 'One for each copy of the component.', gu: 'Component ની દરેક copy માટે એક.' }],
      ],
    },
    { type: 'h', text: { en: 'Kinds of providers', gu: 'Provider ના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Form', gu: 'રૂપ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`useClass`', gu: '`useClass`' }, { en: 'Create this other class instead.', gu: 'તેને બદલે આ બીજો class બનાવો.' }],
        [{ en: '`useValue`', gu: '`useValue`' }, { en: 'Give this ready value.', gu: 'આ તૈયાર value આપો.' }],
        [{ en: '`useFactory`', gu: '`useFactory`' }, { en: 'Run this function to make the value.', gu: 'Value બનાવવા આ function ચલાવો.' }],
        [{ en: '`useExisting`', gu: '`useExisting`' }, { en: 'Give the same object as another token.', gu: 'બીજા token નો જ object આપો.' }],
        [{ en: '`multi: true`', gu: '`multi: true`' }, { en: 'Collect many values in one array.', gu: 'ઘણી values એક array માં ભેગી કરો.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A string or an interface cannot be used to ask DI, because an interface does not exist when the program runs. For settings and interfaces, create an **InjectionToken**, which is a unique name tag.',
        gu: 'DI પાસે માંગવા string કે interface વાપરી શકાતા નથી, કારણ કે program ચાલે ત્યારે interface હોતું જ નથી. Settings અને interfaces માટે **InjectionToken** બનાવો, જે એક અનોખી ઓળખ છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Older code asks in the constructor: `constructor(private api: Api)`. It still works, but `inject()` is the modern way. Angular 22 also has a shorter `@Service()` decorator for a root service; you will still see `@Injectable` most often.',
        gu: 'જૂનો code constructor માં માંગે છે: `constructor(private api: Api)`. તે હજી ચાલે છે, પણ આધુનિક રીત `inject()` છે. Angular 22 માં root service માટે ટૂંકો `@Service()` decorator પણ છે; છતાં `@Injectable` જ સૌથી વધુ દેખાશે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `new MyService()`. Then Angular cannot share or replace it.', gu: '`new MyService()` લખવું. પછી Angular તેને વહેંચી કે બદલી શકતું નથી.' },
        { en: 'Calling `inject()` inside a click method. It works only while Angular is creating the object (an injection context).', gu: 'Click method ની અંદર `inject()` call કરવું. તે Angular object બનાવતું હોય ત્યારે જ ચાલે છે (injection context).' },
        { en: 'Adding a root service again in component `providers` and then wondering why the data is not shared.', gu: 'Root service ને ફરી component ના `providers` માં ઉમેરવી અને પછી data કેમ વહેંચાતો નથી તે વિચારવું.' },
        { en: 'Two services that inject each other. This is a circular dependency error.', gu: 'બે services એકબીજાને inject કરે. આ circular dependency error છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A first service', gu: 'ઉદાહરણ 1: પહેલી service' } },
    {
      type: 'p',
      text: {
        en: 'The service knows how to greet. The component only asks it.',
        gu: 'Service ને અભિવાદન કરતાં આવડે છે. Component ફક્ત તેને પૂછે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Greeter {
  greet(name: string) {
    return 'Namaste, ' + name + '!';
  }
}

@Component({
  selector: 'app-root',
  template: \`<p>{{ message }}</p>\`,
})
export class App {
  private readonly greeter = inject(Greeter);
  readonly message = this.greeter.greet('Asha');
}`,
      output: `Namaste, Asha!`,
    },
    { type: 'h', text: { en: 'Example 2: Two components share one service', gu: 'ઉદાહરણ 2: બે components એક service વહેંચે છે' } },
    {
      type: 'p',
      text: {
        en: 'One component adds, another one shows. They do not know each other. They only share the service.',
        gu: 'એક component ઉમેરે છે, બીજો બતાવે છે. તેઓ એકબીજાને ઓળખતા નથી. ફક્ત service વહેંચે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Basket {
  readonly count = signal(2);

  add() {
    this.count.update((c) => c + 1);
  }
}

@Component({
  selector: 'app-header',
  template: \`<h3>Basket: {{ basket.count() }}</h3>\`,
})
export class Header {
  readonly basket = inject(Basket);
}

@Component({
  selector: 'app-shop',
  template: \`<div><button (click)="basket.add()">Add mango</button></div>\`,
})
export class Shop {
  readonly basket = inject(Basket);
}

@Component({
  selector: 'app-root',
  imports: [Header, Shop],
  template: \`
    <app-header />
    <app-shop />
  \`,
})
export class App {}`,
      output: `Basket: 2
Add mango`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **Add mango** and the header changes to `Basket: 3`.',
        gu: '**Add mango** દબાવો એટલે header `Basket: 3` થાય.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A separate service for each component', gu: 'ઉદાહરણ 3: દરેક component માટે અલગ service' } },
    {
      type: 'p',
      text: {
        en: '`providers` on the player component gives every player its own score keeper.',
        gu: 'Player component પરનું `providers` દરેક player ને પોતાનો score રાખનાર આપે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Injectable, inject, input, signal } from '@angular/core';

@Injectable()
export class Score {
  readonly points = signal(0);
}

@Component({
  selector: 'app-player',
  providers: [Score],
  template: \`
    <div>{{ name() }}: {{ score.points() }}</div>
    <div><button (click)="win()">Point for {{ name() }}</button></div>
  \`,
})
export class Player {
  readonly name = input.required<string>();
  readonly score = inject(Score);

  win() {
    this.score.points.update((p) => p + 1);
  }
}

@Component({
  selector: 'app-root',
  imports: [Player],
  template: \`
    <app-player name="Ravi" />
    <app-player name="Meera" />
  \`,
})
export class App {}`,
      output: `Ravi: 0
Point for Ravi
Meera: 0
Point for Meera`,
    },
    {
      type: 'p',
      text: {
        en: 'A point for Ravi does not change Meera. Remove `providers: [Score]`, add `providedIn: \'root\'`, and both would share one score.',
        gu: 'Ravi નો point Meera ને બદલતો નથી. `providers: [Score]` કાઢી `providedIn: \'root\'` ઉમેરો તો બંને એક જ score વહેંચે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Settings with an InjectionToken', gu: 'ઉદાહરણ 4: InjectionToken થી settings' } },
    {
      type: 'p',
      text: {
        en: 'The token has a default value from its `factory`. The app replaces it with `useValue`.',
        gu: 'Token ને તેના `factory` થી default value મળે છે. App તેને `useValue` થી બદલે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, InjectionToken, inject } from '@angular/core';

export interface SchoolConfig {
  name: string;
  passMarks: number;
}

export const SCHOOL = new InjectionToken<SchoolConfig>('SCHOOL', {
  providedIn: 'root',
  factory: () => ({ name: 'Demo School', passMarks: 35 }),
});

export const providers = [
  { provide: SCHOOL, useValue: { name: 'Green Valley School', passMarks: 40 } },
];

@Component({
  selector: 'app-root',
  template: \`
    <h3>{{ school.name }}</h3>
    <p>Pass marks: {{ school.passMarks }}</p>
  \`,
})
export class App {
  readonly school = inject(SCHOOL);
}`,
      output: `Green Valley School
Pass marks: 40`,
    },
    {
      type: 'p',
      text: {
        en: 'Without the `providers` line you would see `Demo School` and `35`.',
        gu: '`providers` ની line ન હોય તો `Demo School` અને `35` દેખાય.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Swap and collect services', gu: 'ઉદાહરણ 5: Services બદલો અને ભેગી કરો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic message system. The component asks for a `Notifier` and for all `CHANNELS`. The providers decide what it really gets.',
        gu: 'એક વાસ્તવિક સંદેશ system. Component `Notifier` અને બધા `CHANNELS` માંગે છે. ખરેખર શું મળશે તે providers નક્કી કરે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Injectable, InjectionToken, inject } from '@angular/core';

export const CHANNELS = new InjectionToken<string[]>('CHANNELS');

export abstract class Notifier {
  abstract send(to: string): string;
}

@Injectable()
export class SmsNotifier extends Notifier {
  send(to: string) {
    return 'SMS sent to ' + to;
  }
}

@Injectable()
export class FakeNotifier extends Notifier {
  send(to: string) {
    return 'Practice mode: nothing sent to ' + to;
  }
}

export const providers = [
  { provide: Notifier, useClass: FakeNotifier },
  { provide: CHANNELS, useValue: 'SMS', multi: true },
  { provide: CHANNELS, useValue: 'Email', multi: true },
];

@Component({
  selector: 'app-root',
  template: \`
    <p>{{ result }}</p>
    <p>Channels: {{ channels.join(', ') }}</p>
    <p>Audit: {{ audit ?? 'off' }}</p>
  \`,
})
export class App {
  private readonly notifier = inject(Notifier);
  readonly channels = inject(CHANNELS);
  readonly audit = inject(new InjectionToken<string>('AUDIT'), { optional: true });
  readonly result = this.notifier.send('Kiran');
}`,
      output: `Practice mode: nothing sent to Kiran
Channels: SMS, Email
Audit: off`,
    },
    {
      type: 'list',
      items: [
        { en: 'Change `FakeNotifier` to `SmsNotifier` in one place and the whole app behaves differently. The component is not edited.', gu: 'એક જ જગ્યાએ `FakeNotifier` ને `SmsNotifier` કરો એટલે આખી app નું વર્તન બદલાય. Component બદલવો પડતો નથી.' },
        { en: '`multi: true` collects both values into one array.', gu: '`multi: true` બંને values એક array માં ભેગી કરે છે.' },
        { en: '`{ optional: true }` gives `null` instead of an error when nothing is provided.', gu: 'કંઈ provide ન થયું હોય તો `{ optional: true }` error ને બદલે `null` આપે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Start with `providedIn: \'root\'`. Provide on a component only when each copy truly needs its own object.',
        gu: '`providedIn: \'root\'` થી શરૂ કરો. દરેક copy ને ખરેખર પોતાનો object જોઈએ ત્યારે જ component પર provide કરો.',
      },
    },
  ],
  questions: [],
};
