import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-computed-effect',
  title: { en: 'computed and effect', gu: 'computed અને effect' },
  summary: {
    en: 'Make new values from signals, and run extra work when signals change.',
    gu: 'Signals પરથી નવી values બનાવો, અને signals બદલાય ત્યારે વધારાનું કામ ચલાવો.',
  },
  difficulty: 'Medium',
  minutes: 24,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`computed` is a signal whose value is **calculated** from other signals. `effect` is a function that **does something** (save, log, start a timer) whenever the signals it reads change.',
        gu: '`computed` એવો signal છે જેની value બીજા signals પરથી **ગણાય** છે. `effect` એવું function છે જે તેણે વાંચેલા signals બદલાય ત્યારે **કોઈ કામ કરે** છે (save, log, timer શરૂ કરવો).',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેમની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If the total depends on price and quantity, you should not have to remember to update the total each time. `computed` keeps it correct by itself. And some work lives outside the screen, like saving to browser storage. That is the job of `effect`.',
        gu: 'કુલ રકમ price અને quantity પર આધારિત હોય તો દરેક વખતે કુલ update કરવાનું યાદ રાખવું ન પડવું જોઈએ. `computed` તેને આપમેળે સાચી રાખે છે. અને કેટલાંક કામ screen બહારનાં હોય છે, જેમ કે browser storage માં save કરવું. તે `effect` નું કામ છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a spreadsheet, a cell with a formula is like `computed`: change a number and the total changes. A smoke alarm is like `effect`: when something changes, it takes an action in the real world.',
        gu: 'Spreadsheet માં formula વાળું cell `computed` જેવું છે: સંખ્યા બદલો એટલે કુલ બદલાય. Smoke alarm `effect` જેવું છે: કંઈક બદલાય ત્યારે તે બહારની દુનિયામાં કોઈ પગલું લે છે.',
      },
    },
    { type: 'h', text: { en: 'computed or effect?', gu: 'computed કે effect?' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'computed', gu: 'computed' },
        { en: 'effect', gu: 'effect' },
      ],
      rows: [
        [{ en: 'Gives a value', gu: 'Value આપે છે' }, { en: 'Yes', gu: 'હા' }, { en: 'No', gu: 'ના' }],
        [{ en: 'When it runs', gu: 'ક્યારે ચાલે' }, { en: 'Only when someone reads it', gu: 'કોઈ વાંચે ત્યારે જ' }, { en: 'Once at the start, then after changes', gu: 'શરૂમાં એક વાર, પછી ફેરફાર બાદ' }],
        [{ en: 'Use for', gu: 'શેના માટે' }, { en: 'Totals, filtered lists, labels', gu: 'કુલ, filter કરેલી list, labels' }, { en: 'Logging, storage, timers, other libraries', gu: 'Logging, storage, timers, બીજી libraries' }],
      ],
    },
    { type: 'h', text: { en: 'How computed works', gu: 'computed કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'It is **lazy**: the function does not run until someone reads the value.', gu: 'તે **lazy** છે: કોઈ value વાંચે નહીં ત્યાં સુધી function ચાલતું નથી.' },
        { en: 'It **remembers** the answer. Reading again gives the saved answer, until a used signal changes.', gu: 'તે જવાબ **યાદ રાખે** છે. વાપરેલો signal ન બદલાય ત્યાં સુધી ફરી વાંચતાં સાચવેલો જવાબ મળે છે.' },
        { en: 'It tracks only the signals it **actually read** in the last run. Signals inside a skipped `if` are not watched.', gu: 'તે છેલ્લી વાર **ખરેખર વાંચેલા** signals પર જ નજર રાખે છે. છોડી દેવાયેલા `if` ની અંદરના signals પર નજર નથી હોતી.' },
        { en: 'It is read-only. You cannot call `set` on it.', gu: 'તે read-only છે. તેના પર `set` call ન થઈ શકે.' },
      ],
    },
    { type: 'h', text: { en: 'How effect works', gu: 'effect કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Create it in the constructor or as a class field, because it needs an **injection context**.', gu: 'તેને constructor માં કે class field તરીકે બનાવો, કારણ કે તેને **injection context** જોઈએ છે.' },
        { en: 'It runs **a little later**, not at the exact line where you change the signal. Three quick changes can give only one run.', gu: 'તે **થોડી વાર પછી** ચાલે છે, signal બદલો તે જ line પર નહીં. ઝડપથી થયેલા ત્રણ ફેરફાર માટે એક જ વાર ચાલી શકે.' },
        { en: '`onCleanup(...)` runs before the next run and when the component is destroyed. Use it to stop timers.', gu: '`onCleanup(...)` આગળની વાર ચાલતા પહેલાં અને component destroy થાય ત્યારે ચાલે છે. Timers બંધ કરવા વાપરો.' },
        { en: '`untracked(...)` reads a signal **without** watching it.', gu: '`untracked(...)` signal ને નજર રાખ્યા **વગર** વાંચે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Do not use `effect` to copy one signal into another. Use `computed`, or `linkedSignal` if the copy must also be editable. For work that must touch the DOM after drawing, Angular has `afterRenderEffect`.',
        gu: 'એક signal ને બીજામાં copy કરવા `effect` ન વાપરો. `computed` વાપરો, અથવા copy બદલી પણ શકાય તેવી જોઈએ તો `linkedSignal`. Screen દોરાયા પછી DOM ને અડવાના કામ માટે Angular માં `afterRenderEffect` છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Changing signals or calling a server inside `computed`. It must only calculate and return.', gu: '`computed` ની અંદર signals બદલવા કે server call કરવો. તેણે ફક્ત ગણતરી કરીને જવાબ આપવો જોઈએ.' },
        { en: 'Reading a signal after `await` or inside `setTimeout` in an effect. It is no longer tracked, so read it first.', gu: 'Effect માં `await` પછી કે `setTimeout` ની અંદર signal વાંચવો. તે track થતો નથી, એટલે પહેલાં વાંચી લો.' },
        { en: 'An effect that reads and writes the same signal, which can loop forever.', gu: 'એક જ signal ને વાંચે અને લખે તેવો effect, જે અનંત ફરી શકે છે.' },
        { en: 'Starting a timer in an effect without `onCleanup`.', gu: '`onCleanup` વગર effect માં timer શરૂ કરવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A computed total', gu: 'ઉદાહરણ 1: computed કુલ' } },
    {
      type: 'p',
      text: {
        en: 'The total follows price and quantity. We never set it ourselves.',
        gu: 'કુલ રકમ price અને quantity ને અનુસરે છે. આપણે તેને કદી set કરતા નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <p>Price: {{ price() }}</p>
    <p>Quantity: {{ quantity() }}</p>
    <p>Total: {{ total() }}</p>
    <div><button (click)="more()">One more</button></div>
  \`,
})
export class App {
  readonly price = signal(20);
  readonly quantity = signal(3);
  readonly total = computed(() => this.price() * this.quantity());

  more() {
    this.quantity.update((q) => q + 1);
  }
}`,
      output: `Price: 20
Quantity: 3
Total: 60
One more`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **One more** and the quantity becomes 4 and the total becomes 80.',
        gu: '**One more** દબાવો એટલે quantity 4 અને કુલ 80 થાય.',
      },
    },
    { type: 'h', text: { en: 'Example 2: computed on top of computed', gu: 'ઉદાહરણ 2: computed ઉપર computed' } },
    {
      type: 'p',
      text: {
        en: 'One computed can read another. Here a search box filters a list, and a message is made from the filtered list.',
        gu: 'એક computed બીજાને વાંચી શકે. અહીં search box list ને filter કરે છે, અને filter થયેલી list પરથી સંદેશ બને છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div><input #box [value]="query()" (input)="query.set(box.value)" /></div>
    <p>{{ message() }}</p>
    <ul>
      @for (name of matches(); track name) {
        <li>{{ name }}</li>
      }
    </ul>
  \`,
})
export class App {
  readonly names = signal(['Asha', 'Ashok', 'Meera']);
  readonly query = signal('ash');

  readonly matches = computed(() =>
    this.names().filter((n) => n.toLowerCase().includes(this.query().toLowerCase())),
  );

  readonly message = computed(() =>
    this.matches().length === 0 ? 'Nothing found' : 'Found ' + this.matches().length,
  );
}`,
      output: `Found 2
Asha
Ashok`,
    },
    {
      type: 'p',
      text: {
        en: 'Type `mee` in the box and you see `Found 1` and `Meera`.',
        gu: 'Box માં `mee` લખો એટલે `Found 1` અને `Meera` દેખાય.',
      },
    },
    { type: 'h', text: { en: 'Example 3: An effect for logging', gu: 'ઉદાહરણ 3: Logging માટે effect' } },
    {
      type: 'p',
      text: {
        en: 'The effect writes to the browser console, which is outside the screen. Open the console to see it.',
        gu: 'Effect browser console માં લખે છે, જે screen બહારની જગ્યા છે. જોવા માટે console ખોલો.',
      },
    },
    {
      type: 'code',
      code: `import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <p>Theme: {{ theme() }}</p>
    <div><button (click)="toggle()">Change theme</button></div>
  \`,
})
export class App {
  readonly theme = signal('light');

  constructor() {
    effect(() => {
      console.log('Theme is now ' + this.theme());
    });
  }

  toggle() {
    this.theme.update((t) => (t === 'light' ? 'dark' : 'light'));
  }
}`,
      output: `Theme: light
Change theme`,
    },
    {
      type: 'p',
      text: {
        en: 'The console shows `Theme is now light` at the start. Each click logs the new theme. In a real app this is where you would save it to `localStorage`.',
        gu: 'શરૂમાં console માં `Theme is now light` દેખાય છે. દરેક click પર નવો theme log થાય છે. સાચી app માં અહીં તેને `localStorage` માં save કરશો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Read without watching (untracked)', gu: 'ઉદાહરણ 4: નજર રાખ્યા વગર વાંચો (untracked)' } },
    {
      type: 'p',
      text: {
        en: 'We want a log line when the **page** changes. We also need the user name, but a name change alone should not log anything.',
        gu: '**Page** બદલાય ત્યારે log line જોઈએ છે. User નું નામ પણ જોઈએ છે, પણ ફક્ત નામ બદલાય તો કંઈ log ન થવું જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, effect, signal, untracked } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <p>User: {{ user() }}</p>
    <p>Page: {{ page() }}</p>
    <div><button (click)="page.set('Profile')">Open Profile</button></div>
    <div><button (click)="user.set('Kiran')">Change user</button></div>
  \`,
})
export class App {
  readonly user = signal('Asha');
  readonly page = signal('Home');

  constructor() {
    effect(() => {
      const page = this.page(); // watched
      const user = untracked(this.user); // read only, not watched
      console.log(user + ' visited ' + page);
    });
  }
}`,
      output: `User: Asha
Page: Home
Open Profile
Change user`,
    },
    {
      type: 'p',
      text: {
        en: '**Change user** updates the screen but logs nothing. **Open Profile** logs a line with the newest user name.',
        gu: '**Change user** screen update કરે છે પણ કંઈ log કરતું નથી. **Open Profile** સૌથી નવા user નામ સાથે line log કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Auto-save with cleanup', gu: 'ઉદાહરણ 5: Cleanup સાથે auto-save' } },
    {
      type: 'p',
      text: {
        en: 'A notes box saves only after you stop typing for a moment. Each new letter cancels the old timer using `onCleanup`.',
        gu: 'Notes box તમે થોડી વાર લખવાનું બંધ કરો પછી જ save કરે છે. દરેક નવો અક્ષર `onCleanup` થી જૂનો timer રદ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div><textarea #box [value]="note()" (input)="note.set(box.value)"></textarea></div>
    <p>Letters: {{ letters() }}</p>
    <p>{{ status() }}</p>
  \`,
})
export class App {
  readonly note = signal('Buy milk');
  readonly saved = signal('');
  readonly letters = computed(() => this.note().length);
  readonly status = computed(() => (this.saved() === this.note() ? 'Saved' : 'Saving...'));

  constructor() {
    effect((onCleanup) => {
      const text = this.note();
      const timer = setTimeout(() => this.saved.set(text), 100);
      onCleanup(() => clearTimeout(timer));
    });
  }
}`,
      output: `Letters: 8
Saved`,
    },
    {
      type: 'list',
      items: [
        { en: 'The effect reads `note()` **before** the timer, so it is watched.', gu: 'Effect timer **પહેલાં** `note()` વાંચે છે, એટલે તેના પર નજર રહે છે.' },
        { en: 'Writing a signal later, inside the timer, is fine here. It records that a real save finished.', gu: 'પછીથી timer ની અંદર signal લખવો અહીં યોગ્ય છે. તે સાચું save પૂરું થયું તેની નોંધ છે.' },
        { en: '`status` is a `computed`, so we do not set the words ourselves.', gu: '`status` એક `computed` છે, એટલે શબ્દો આપણે set કરતા નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Ask first: "Do I only need a value?" If yes, use `computed`. Most of the time the answer is yes.',
        gu: 'પહેલાં પૂછો: "શું મને ફક્ત value જોઈએ છે?" હા હોય તો `computed` વાપરો. મોટા ભાગે જવાબ હા જ હોય છે.',
      },
    },
  ],
  questions: [],
};
