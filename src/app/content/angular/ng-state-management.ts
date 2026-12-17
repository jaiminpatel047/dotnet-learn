import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-state-management',
  title: { en: 'State management with signals', gu: 'Signals થી state management' },
  summary: {
    en: 'Build a small store with a service and signals, and know when a library helps.',
    gu: 'Service અને signals થી નાનો store બનાવો, અને library ક્યારે મદદ કરે તે જાણો.',
  },
  difficulty: 'Hard',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**State** is the data your app remembers right now: the cart, the logged-in user, the selected filter. **State management** means deciding where that data lives and who may change it. A **store** is one place that holds it.',
        gu: '**State** એટલે app અત્યારે જે data યાદ રાખે છે તે: cart, login થયેલ user, પસંદ કરેલું filter. **State management** એટલે તે data ક્યાં રહેશે અને કોણ બદલી શકશે તે નક્કી કરવું. **Store** તેને રાખવાની એક જગ્યા છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'When many screens need the same data, passing it from parent to child to grandchild becomes messy. And if anyone can change it anywhere, bugs are hard to find. A store gives one source of truth and a few clear doors for changes.',
        gu: 'ઘણી screens ને એક જ data જોઈએ ત્યારે parent થી child થી grandchild સુધી પહોંચાડવું ગૂંચવણભર્યું બને છે. અને કોઈ પણ ગમે ત્યાંથી બદલી શકે તો bugs શોધવા અઘરા થાય. Store સાચી માહિતીનો એક સ્ત્રોત અને ફેરફાર માટે થોડા સ્પષ્ટ દરવાજા આપે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a bank, you can see your balance, but you cannot open the vault and edit the number. You ask for a deposit or a withdrawal, and the bank applies its rules. The store is the bank.',
        gu: 'Bank માં તમે balance જોઈ શકો, પણ તિજોરી ખોલી આંકડો બદલી શકતા નથી. તમે જમા કે ઉપાડ માંગો છો, અને bank પોતાના નિયમો લાગુ કરે છે. Store એ bank છે.',
      },
    },
    { type: 'h', text: { en: 'The shape of a signal store', gu: 'Signal store નો આકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Written as', gu: 'કેવી રીતે લખાય' },
        { en: 'Job', gu: 'કામ' },
      ],
      rows: [
        [{ en: 'State', gu: 'State' }, { en: '`private signal`', gu: '`private signal`' }, { en: 'Holds the data.', gu: 'Data રાખે છે.' }],
        [{ en: 'Read view', gu: 'વાંચવાનો રસ્તો' }, { en: '`asReadonly()`', gu: '`asReadonly()`' }, { en: 'Lets others look.', gu: 'બીજાને જોવા દે છે.' }],
        [{ en: 'Derived values', gu: 'ગણાયેલી values' }, { en: '`computed`', gu: '`computed`' }, { en: 'Totals and filtered lists.', gu: 'કુલ અને filter કરેલી list.' }],
        [{ en: 'Actions', gu: 'Actions' }, { en: 'public methods', gu: 'public methods' }, { en: 'The only way to change.', gu: 'ફેરફાર માટેનો એકમાત્ર રસ્તો.' }],
      ],
    },
    { type: 'h', text: { en: 'How data flows', gu: 'Data કેવી રીતે વહે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A component shows values read from the store.', gu: 'Component store માંથી વાંચેલી values બતાવે છે.' },
        { en: 'The user clicks, and the component calls a store method.', gu: 'User click કરે, એટલે component store ની method call કરે છે.' },
        { en: 'The method creates a **new** state value.', gu: 'Method state ની **નવી** value બનાવે છે.' },
        { en: 'Every component that read it updates by itself.', gu: 'તે વાંચનાર દરેક component આપમેળે update થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Where should the state live?', gu: 'State ક્યાં રાખવી?' } },
    {
      type: 'list',
      items: [
        { en: 'Used by **one component**: a signal inside that component.', gu: '**એક component** વાપરે: તે component ની અંદર signal.' },
        { en: 'Used by a **parent and its children**: a store in the parent `providers`, or simple `input()` and `output()`.', gu: '**Parent અને તેના children** વાપરે: parent ના `providers` માં store, અથવા સાદા `input()` અને `output()`.' },
        { en: 'Used **all over the app**: a store with `providedIn: \'root\'`.', gu: '**આખી app** માં વપરાય: `providedIn: \'root\'` વાળો store.' },
      ],
    },
    { type: 'h', text: { en: 'When to use a library', gu: 'Library ક્યારે વાપરવી' } },
    {
      type: 'p',
      text: {
        en: 'A service with signals is enough for most apps. Think about a library, such as **NgRx** (`SignalStore` or the classic `Store`), when the project and team are large, many stores repeat the same code, you need a recorded history of every change, or complex events must update many parts together. A library adds new words to learn, so add it for a real problem, not just in case.',
        gu: 'મોટા ભાગની apps માટે signals વાળી service પૂરતી છે. **NgRx** (`SignalStore` કે પરંપરાગત `Store`) જેવી library ત્યારે વિચારો જ્યારે project અને team મોટા હોય, ઘણા stores માં એ જ code વારંવાર લખાય, દરેક ફેરફારનો ઇતિહાસ જોઈએ, અથવા જટિલ events થી ઘણા ભાગ એકસાથે update કરવા પડે. Library સાથે નવી બાબતો શીખવી પડે છે, એટલે સાચી સમસ્યા માટે ઉમેરો, "કદાચ કામ લાગે" માટે નહીં.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Older Angular apps often build stores with `BehaviorSubject` from RxJS and the `async` pipe. The idea is the same; signals just need less code.',
        gu: 'જૂની Angular apps માં ઘણી વાર RxJS ના `BehaviorSubject` અને `async` pipe થી store બને છે. વિચાર એ જ છે; signals માં બસ ઓછો code લાગે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Making the writable signal public, so any component can change it.', gu: 'લખી શકાય તેવો signal public રાખવો, જેથી કોઈ પણ component બદલી શકે.' },
        { en: 'Storing the total as another signal and forgetting to update it. Use `computed`.', gu: 'કુલ ને અલગ signal માં રાખી update કરવાનું ભૂલી જવું. `computed` વાપરો.' },
        { en: 'Putting everything in one giant global store. Make small stores, one per topic.', gu: 'બધું એક વિશાળ global store માં ભરવું. વિષય દીઠ નાના stores બનાવો.' },
        { en: 'Expecting state to survive a page refresh. Memory is cleared; save it to storage or a server if needed.', gu: 'Page refresh પછી state રહેશે તેવી અપેક્ષા. Memory ખાલી થાય છે; જરૂર હોય તો storage કે server માં save કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: State inside one component', gu: 'ઉદાહરણ 1: એક component ની અંદર state' } },
    {
      type: 'p',
      text: {
        en: 'No service is needed when only one component cares.',
        gu: 'ફક્ત એક component ને જ કામનું હોય ત્યારે service ની જરૂર નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <p>Glasses of water: {{ glasses() }} of 8</p>
    <p>{{ message() }}</p>
    <div><button (click)="drink()">Drink one</button></div>
  \`,
})
export class App {
  readonly glasses = signal(3);
  readonly message = computed(() => (this.glasses() >= 8 ? 'Goal reached' : 'Keep going'));

  drink() {
    this.glasses.update((g) => g + 1);
  }
}`,
      output: `Glasses of water: 3 of 8
Keep going
Drink one`,
    },
    {
      type: 'p',
      text: {
        en: 'After five clicks the message becomes `Goal reached`.',
        gu: 'પાંચ click પછી સંદેશ `Goal reached` થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: The first store', gu: 'ઉદાહરણ 2: પહેલો store' } },
    {
      type: 'p',
      text: {
        en: 'The user name is kept in a store. The header shows it and another component changes it.',
        gu: 'User નું નામ store માં રહે છે. Header તે બતાવે છે અને બીજો component બદલે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Injectable, computed, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserStore {
  private readonly _name = signal('Guest');
  readonly name = this._name.asReadonly();
  readonly isGuest = computed(() => this._name() === 'Guest');

  login(name: string) {
    this._name.set(name.trim() || 'Guest');
  }
}

@Component({
  selector: 'app-header',
  template: \`<h3>Welcome, {{ store.name() }}</h3>\`,
})
export class Header {
  readonly store = inject(UserStore);
}

@Component({
  selector: 'app-login',
  template: \`
    @if (store.isGuest()) {
      <div><button (click)="store.login('Asha')">Log in</button></div>
    } @else {
      <div><button (click)="store.login('')">Log out</button></div>
    }
  \`,
})
export class Login {
  readonly store = inject(UserStore);
}

@Component({
  selector: 'app-root',
  imports: [Header, Login],
  template: \`
    <app-header />
    <app-login />
  \`,
})
export class App {}`,
      output: `Welcome, Guest
Log in`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **Log in** and the header says `Welcome, Asha`, and the button becomes **Log out**.',
        gu: '**Log in** દબાવો એટલે header `Welcome, Asha` બતાવે, અને button **Log out** બને.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A to-do store with one state object', gu: 'ઉદાહરણ 3: એક state object વાળો to-do store' } },
    {
      type: 'p',
      text: {
        en: 'The list and the filter live together in one signal. Every action makes a new object.',
        gu: 'List અને filter એક જ signal માં સાથે રહે છે. દરેક action નવો object બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Injectable, computed, inject, signal } from '@angular/core';

interface Todo {
  id: number;
  title: string;
  done: boolean;
}

interface TodoState {
  todos: Todo[];
  onlyPending: boolean;
}

@Injectable({ providedIn: 'root' })
export class TodoStore {
  private readonly state = signal<TodoState>({
    todos: [
      { id: 1, title: 'Homework', done: true },
      { id: 2, title: 'Water plants', done: false },
    ],
    onlyPending: false,
  });

  readonly visible = computed(() => {
    const { todos, onlyPending } = this.state();
    return onlyPending ? todos.filter((t) => !t.done) : todos;
  });

  readonly pending = computed(() => this.state().todos.filter((t) => !t.done).length);

  toggle(id: number) {
    this.state.update((s) => ({
      ...s,
      todos: s.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  }

  togglePendingFilter() {
    this.state.update((s) => ({ ...s, onlyPending: !s.onlyPending }));
  }
}

@Component({
  selector: 'app-root',
  template: \`
    <p>Pending: {{ store.pending() }}</p>
    @for (todo of store.visible(); track todo.id) {
      <div>
        <button (click)="store.toggle(todo.id)">{{ todo.done ? 'Undo' : 'Done' }}</button>
        {{ todo.title }}
      </div>
    }
    <div><button (click)="store.togglePendingFilter()">Filter</button></div>
  \`,
})
export class App {
  readonly store = inject(TodoStore);
}`,
      output: `Pending: 1
Undo Homework
Done Water plants
Filter`,
    },
    {
      type: 'p',
      text: {
        en: '**Filter** hides the finished tasks. The component has no logic of its own; it only shows and calls.',
        gu: '**Filter** પૂરાં થયેલાં કામ છુપાવે છે. Component માં પોતાનું કોઈ logic નથી; તે ફક્ત બતાવે છે અને call કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Loading data in a store', gu: 'ઉદાહરણ 4: Store માં data load કરવો' } },
    {
      type: 'p',
      text: {
        en: 'The store remembers three things about a request: is it loading, what came back, and did it fail. The server here is fake.',
        gu: 'Store request વિશે ત્રણ વાત યાદ રાખે છે: load ચાલુ છે કે નહીં, શું આવ્યું, અને નિષ્ફળ થઈ કે નહીં. અહીંનો server નકલી છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Injectable, inject, signal } from '@angular/core';

function fakeApi(): Promise<string[]> {
  return new Promise((done) => setTimeout(() => done(['Maths', 'Science']), 50));
}

@Injectable({ providedIn: 'root' })
export class SubjectStore {
  private readonly _subjects = signal<string[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal('');

  readonly subjects = this._subjects.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  async load() {
    this._loading.set(true);
    this._error.set('');
    try {
      this._subjects.set(await fakeApi());
    } catch {
      this._error.set('Could not load subjects');
    } finally {
      this._loading.set(false);
    }
  }
}

@Component({
  selector: 'app-root',
  template: \`
    @if (store.loading()) {
      <p>Loading...</p>
    } @else if (store.error()) {
      <p>{{ store.error() }}</p>
    } @else {
      <ul>
        @for (subject of store.subjects(); track subject) {
          <li>{{ subject }}</li>
        }
      </ul>
    }
  \`,
})
export class App {
  readonly store = inject(SubjectStore);

  constructor() {
    this.store.load();
  }
}`,
      output: `Maths
Science`,
    },
    {
      type: 'p',
      text: {
        en: 'For simple reading, `resource` can manage loading and error for you. Writing it by hand shows what happens inside.',
        gu: 'સાદા વાંચન માટે `resource` loading અને error જાતે સંભાળી શકે છે. હાથે લખવાથી અંદર શું થાય છે તે સમજાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A shopping cart store', gu: 'ઉદાહરણ 5: Shopping cart store' } },
    {
      type: 'p',
      text: {
        en: 'A realistic cart used by two components. It has rules (add more of the same item), computed totals and an effect that records every change.',
        gu: 'બે components વાપરે તેવું વાસ્તવિક cart. તેમાં નિયમ (એ જ item ફરી ઉમેરો તો સંખ્યા વધે), computed કુલ અને દરેક ફેરફાર નોંધતો effect છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Injectable, computed, effect, inject, signal } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
}

interface CartLine extends Product {
  qty: number;
}

@Injectable({ providedIn: 'root' })
export class CartStore {
  private readonly _lines = signal<CartLine[]>([]);
  readonly lines = this._lines.asReadonly();
  readonly count = computed(() => this._lines().reduce((n, l) => n + l.qty, 0));
  readonly total = computed(() => this._lines().reduce((n, l) => n + l.qty * l.price, 0));

  constructor() {
    // in a real app this is a good place to save the cart
    effect(() => console.log('Cart now has ' + this.count() + ' items'));
  }

  add(product: Product) {
    this._lines.update((lines) => {
      const found = lines.some((l) => l.id === product.id);
      return found
        ? lines.map((l) => (l.id === product.id ? { ...l, qty: l.qty + 1 } : l))
        : [...lines, { ...product, qty: 1 }];
    });
  }

  clear() {
    this._lines.set([]);
  }
}

@Component({
  selector: 'app-products',
  template: \`
    @for (p of products; track p.id) {
      <div><button (click)="cart.add(p)">Add {{ p.name }}</button></div>
    }
  \`,
})
export class Products {
  readonly cart = inject(CartStore);
  readonly products: Product[] = [
    { id: 1, name: 'Pen', price: 10 },
    { id: 2, name: 'Book', price: 80 },
  ];

  constructor() {
    this.cart.add(this.products[0]);
    this.cart.add(this.products[0]);
    this.cart.add(this.products[1]);
  }
}

@Component({
  selector: 'app-summary',
  template: \`
    <h3>Cart: {{ cart.count() }} items</h3>
    @for (line of cart.lines(); track line.id) {
      <div>{{ line.name }} x {{ line.qty }} = {{ line.qty * line.price }}</div>
    }
    <p>Total: {{ cart.total() }}</p>
    <div><button (click)="cart.clear()">Empty cart</button></div>
  \`,
})
export class Summary {
  readonly cart = inject(CartStore);
}

@Component({
  selector: 'app-root',
  imports: [Products, Summary],
  template: \`
    <app-products />
    <app-summary />
  \`,
})
export class App {}`,
      output: `Add Pen
Add Book
Cart: 3 items
Pen x 2 = 20
Book x 1 = 80
Total: 100
Empty cart`,
    },
    {
      type: 'list',
      items: [
        { en: 'The three `add` calls in the constructor only fill the cart so you can see it at the start.', gu: 'Constructor ના ત્રણ `add` call ફક્ત શરૂમાં cart ભરેલું દેખાય તે માટે છે.' },
        { en: 'Neither component stores a copy of the cart. Both read the one in the store.', gu: 'કોઈ component cart ની copy રાખતો નથી. બંને store વાળું એક જ cart વાંચે છે.' },
        { en: 'To test the rules you can test `CartStore` alone, without any screen.', gu: 'નિયમો ચકાસવા screen વગર ફક્ત `CartStore` ને test કરી શકાય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Start small: component signal first, then a service store, and a library only when the store really hurts.',
        gu: 'નાનેથી શરૂ કરો: પહેલાં component signal, પછી service store, અને store ખરેખર તકલીફ આપે ત્યારે જ library.',
      },
    },
  ],
  questions: [],
};
