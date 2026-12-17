import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-signals',
  title: { en: 'Signals', gu: 'Signals' },
  summary: {
    en: 'A box that holds a value and tells Angular when the value changes.',
    gu: 'એક એવો ડબ્બો જે value સાચવે છે અને value બદલાય ત્યારે Angular ને જાણ કરે છે.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **signal** is a box with a value inside. You create it with `signal(startValue)`. You **read** it by calling it like a function, `count()`. When the value changes, everyone who read it is told.',
        gu: '**Signal** એટલે અંદર value રાખતો ડબ્બો. તેને `signal(startValue)` થી બનાવાય છે. Value **વાંચવા** તેને function ની જેમ call કરો, `count()`. Value બદલાય ત્યારે જેણે તે વાંચી હોય તે બધાને ખબર પડે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A normal variable changes silently. Angular cannot know that it changed, so the screen may stay old. A signal announces its change, so Angular updates exactly the parts of the screen that used it.',
        gu: 'સાદો variable ચૂપચાપ બદલાય છે. Angular ને ખબર પડતી નથી, એટલે screen જૂની રહી શકે છે. Signal પોતાના ફેરફારની જાહેરાત કરે છે, એટલે Angular screen ના ફક્ત તે જ ભાગ update કરે છે જેમાં તે વપરાયો હોય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of the score board at a cricket ground. When the scorer changes the number, everyone watching sees it at once. Nobody has to keep asking "what is the score now?".',
        gu: 'Cricket મેદાનનું score board વિચારો. Scorer આંકડો બદલે એટલે જોનારા બધાને તરત દેખાય છે. કોઈએ વારંવાર "હવે score કેટલો?" પૂછવું પડતું નથી.',
      },
    },
    { type: 'h', text: { en: 'The basic actions', gu: 'મૂળભૂત કામો' } },
    {
      type: 'table',
      head: [
        { en: 'Code', gu: 'Code' },
        { en: 'What it does', gu: 'તે શું કરે છે' },
      ],
      rows: [
        [{ en: '`const count = signal(0)`', gu: '`const count = signal(0)`' }, { en: 'Creates a signal that starts at 0.', gu: '0 થી શરૂ થતો signal બનાવે છે.' }],
        [{ en: '`count()`', gu: '`count()`' }, { en: 'Reads the current value.', gu: 'હાલની value વાંચે છે.' }],
        [{ en: '`count.set(5)`', gu: '`count.set(5)`' }, { en: 'Puts a brand new value.', gu: 'સીધી નવી value મૂકે છે.' }],
        [{ en: '`count.update(n => n + 1)`', gu: '`count.update(n => n + 1)`' }, { en: 'Makes the new value from the old value.', gu: 'જૂની value પરથી નવી value બનાવે છે.' }],
        [{ en: '`count.asReadonly()`', gu: '`count.asReadonly()`' }, { en: 'Gives a view that can be read but not changed.', gu: 'વાંચી શકાય પણ બદલી ન શકાય તેવો signal આપે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The template reads `count()`. Angular notes that this view depends on `count`.', gu: 'Template `count()` વાંચે છે. Angular નોંધ રાખે છે કે આ view `count` પર આધાર રાખે છે.' },
        { en: 'You call `set` or `update`.', gu: 'તમે `set` અથવા `update` call કરો છો.' },
        { en: 'The signal compares the old and new value. If they are the same, nothing happens.', gu: 'Signal જૂની અને નવી value સરખાવે છે. બંને સરખી હોય તો કંઈ થતું નથી.' },
        { en: 'If they differ, Angular refreshes the views that read it.', gu: 'અલગ હોય તો Angular તેને વાંચનારા views refresh કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Immutability: make a new value', gu: 'Immutability: નવી value બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'For arrays and objects, a signal compares the **reference** (is it the same object?), not the contents. If you push into the same array, the signal does not notice. So always create a **new** array or object: `list.update(a => [...a, item])`.',
        gu: 'Array અને object માટે signal **reference** સરખાવે છે (એ જ object છે?), અંદરની વિગતો નહીં. તમે એ જ array માં push કરો તો signal ને ખબર પડતી નથી. એટલે હંમેશા **નવો** array કે object બનાવો: `list.update(a => [...a, item])`.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Task', gu: 'કામ' },
        { en: 'Immutable way', gu: 'Immutable રીત' },
      ],
      rows: [
        [{ en: 'Add an item', gu: 'Item ઉમેરવી' }, { en: '`[...list, item]`', gu: '`[...list, item]`' }],
        [{ en: 'Remove an item', gu: 'Item કાઢવી' }, { en: '`list.filter(x => x.id !== id)`', gu: '`list.filter(x => x.id !== id)`' }],
        [{ en: 'Change an item', gu: 'Item બદલવી' }, { en: '`list.map(x => x.id === id ? { ...x, done: true } : x)`', gu: '`list.map(x => x.id === id ? { ...x, done: true } : x)`' }],
        [{ en: 'Change a property', gu: 'Property બદલવી' }, { en: '`{ ...user, age: 11 }`', gu: '`{ ...user, age: 11 }`' }],
      ],
    },
    { type: 'h', text: { en: 'When to use', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use a signal for any value that can change and is shown on the screen: a counter, a search word, a list, a loading flag. A value that never changes can stay a normal `readonly` property.',
        gu: 'બદલાઈ શકે અને screen પર દેખાય તેવી દરેક value માટે signal વાપરો: counter, search શબ્દ, list, loading flag. કદી ન બદલાતી value સાદી `readonly` property રહી શકે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'In older Angular code you will see plain properties like `count = 0;` and `this.count++`. New code uses signals.',
        gu: 'જૂના Angular code માં `count = 0;` અને `this.count++` જેવી સાદી properties દેખાશે. નવા code માં signals વપરાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting the brackets. Write `{{ count() }}`, not `{{ count }}`.', gu: 'કૌંસ ભૂલી જવા. `{{ count }}` નહીં, `{{ count() }}` લખો.' },
        { en: 'Changing the inside of an array or object with `push` or `user().age = 11`.', gu: '`push` કે `user().age = 11` થી array કે object ની અંદર ફેરફાર કરવો.' },
        { en: 'Writing `count = 5` instead of `count.set(5)`. That replaces the signal itself, so mark signals `readonly` to stop this.', gu: '`count.set(5)` ને બદલે `count = 5` લખવું. તેનાથી આખો signal જ બદલાઈ જાય, એટલે signals ને `readonly` રાખો.' },
        { en: '`readonly count = signal(0)` does not lock the value. It only stops you from replacing the box. Use `asReadonly()` to stop others from changing the value.', gu: '`readonly count = signal(0)` value ને lock કરતું નથી. તે ફક્ત ડબ્બો બદલતા રોકે છે. બીજા value ન બદલે તે માટે `asReadonly()` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Show a signal', gu: 'ઉદાહરણ 1: Signal બતાવો' } },
    {
      type: 'p',
      text: {
        en: 'Create two signals and read them in the template with brackets.',
        gu: 'બે signals બનાવો અને template માં કૌંસ સાથે વાંચો.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h3>Hello {{ name() }}</h3>
    <p>You have {{ stars() }} stars</p>
  \`,
})
export class App {
  readonly name = signal('Asha');
  readonly stars = signal(3);
}`,
      output: `Hello Asha
You have 3 stars`,
    },
    { type: 'h', text: { en: 'Example 2: set and update', gu: 'ઉદાહરણ 2: set અને update' } },
    {
      type: 'p',
      text: {
        en: 'Buttons change the number. `update` uses the old value, `set` ignores it.',
        gu: 'Buttons સંખ્યા બદલે છે. `update` જૂની value વાપરે છે, `set` તેને ગણતું નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <p>Count: {{ count() }}</p>
    <div><button (click)="add()">Add 1</button></div>
    <div><button (click)="reset()">Reset</button></div>
  \`,
})
export class App {
  readonly count = signal(10);

  add() {
    this.count.update((old) => old + 1);
  }

  reset() {
    this.count.set(0);
  }
}`,
      output: `Count: 10
Add 1
Reset`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **Add 1** and the screen shows `Count: 11`. Click **Reset** and it shows `Count: 0`.',
        gu: '**Add 1** દબાવો એટલે screen પર `Count: 11` દેખાય. **Reset** દબાવો એટલે `Count: 0`.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Arrays and objects the immutable way', gu: 'ઉદાહરણ 3: Array અને object immutable રીતે' } },
    {
      type: 'p',
      text: {
        en: 'We never change the old array or object. We build a new copy with the change in it.',
        gu: 'જૂનો array કે object કદી બદલતા નથી. ફેરફાર સાથેની નવી copy બનાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <p>{{ student().name }} is {{ student().age }} years old</p>
    <ul>
      @for (fruit of fruits(); track fruit) {
        <li>{{ fruit }}</li>
      }
    </ul>
    <div><button (click)="addFruit()">Add Apple</button></div>
    <div><button (click)="birthday()">Birthday</button></div>
  \`,
})
export class App {
  readonly fruits = signal(['Mango', 'Banana']);
  readonly student = signal({ name: 'Ravi', age: 10 });

  addFruit() {
    // a new array, not fruits().push()
    this.fruits.update((list) => (list.includes('Apple') ? list : [...list, 'Apple']));
  }

  birthday() {
    // a new object with one property changed
    this.student.update((s) => ({ ...s, age: s.age + 1 }));
  }
}`,
      output: `Ravi is 10 years old
Mango
Banana
Add Apple
Birthday`,
    },
    {
      type: 'p',
      text: {
        en: 'Clicking **Add Apple** a second time returns the same array, so the signal does nothing.',
        gu: '**Add Apple** બીજી વાર દબાવશો તો એ જ array પાછો મળે છે, એટલે signal કંઈ કરતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Readonly signals in a service', gu: 'ઉદાહરણ 4: Service માં readonly signals' } },
    {
      type: 'p',
      text: {
        en: 'The service keeps the writable signal **private**. Others can read the balance, but only the service methods can change it.',
        gu: 'Service લખી શકાય તેવો signal **private** રાખે છે. બીજા balance વાંચી શકે, પણ બદલી ફક્ત service ની methods જ શકે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PiggyBank {
  private readonly _balance = signal(50);
  readonly balance = this._balance.asReadonly();

  save(amount: number) {
    if (amount > 0) {
      this._balance.update((b) => b + amount);
    }
  }
}

@Component({
  selector: 'app-root',
  template: \`
    <p>Balance: {{ bank.balance() }}</p>
    <div><button (click)="bank.save(10)">Save 10</button></div>
  \`,
})
export class App {
  readonly bank = inject(PiggyBank);
}`,
      output: `Balance: 50
Save 10`,
    },
    {
      type: 'p',
      text: {
        en: 'Writing `bank.balance.set(999)` is a compile error, because a readonly signal has no `set`. This protects the rule "only positive savings".',
        gu: '`bank.balance.set(999)` લખો તો compile error આવે, કારણ કે readonly signal માં `set` જ નથી. તેથી "ફક્ત positive બચત" નો નિયમ સુરક્ષિત રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Attendance register', gu: 'ઉદાહરણ 5: હાજરી પત્રક' } },
    {
      type: 'p',
      text: {
        en: 'A realistic screen: a list of students, a button to mark each one present, and a live total. The total uses `computed`, which the next lesson explains.',
        gu: 'એક વાસ્તવિક screen: વિદ્યાર્થીઓની યાદી, દરેકને હાજર કરવાનું button અને live કુલ સંખ્યા. કુલ માટે `computed` વાપર્યું છે, જે આગળના lesson માં સમજાવ્યું છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';

interface Student {
  id: number;
  name: string;
  present: boolean;
}

@Component({
  selector: 'app-root',
  template: \`
    <h3>Attendance</h3>
    @for (s of students(); track s.id) {
      <div>
        {{ s.name }}: {{ s.present ? 'Present' : 'Absent' }}
        <button (click)="toggle(s.id)">Change</button>
      </div>
    }
    <p>Present: {{ presentCount() }} of {{ students().length }}</p>
  \`,
})
export class App {
  readonly students = signal<Student[]>([
    { id: 1, name: 'Asha', present: true },
    { id: 2, name: 'Ravi', present: false },
    { id: 3, name: 'Meera', present: true },
  ]);

  readonly presentCount = computed(() => this.students().filter((s) => s.present).length);

  toggle(id: number) {
    this.students.update((list) =>
      list.map((s) => (s.id === id ? { ...s, present: !s.present } : s)),
    );
  }
}`,
      output: `Attendance
Asha: Present Change
Ravi: Absent Change
Meera: Present Change
Present: 2 of 3`,
    },
    {
      type: 'list',
      items: [
        { en: '`toggle` makes a new array and a new object for only the student that changed.', gu: '`toggle` નવો array બનાવે છે અને ફક્ત બદલાયેલા વિદ્યાર્થી માટે નવો object.' },
        { en: 'Click **Change** next to Ravi and the total becomes `3 of 3` by itself.', gu: 'Ravi પાસેનું **Change** દબાવો એટલે કુલ આપમેળે `3 of 3` થાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Remember: read with `()`, write with `set` or `update`, and never change the old array or object.',
        gu: 'યાદ રાખો: `()` થી વાંચો, `set` કે `update` થી લખો, અને જૂનો array કે object કદી ન બદલો.',
      },
    },
  ],
  questions: [],
};
