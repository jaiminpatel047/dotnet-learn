import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-typescript-basics',
  title: { en: 'TypeScript for Angular', gu: 'Angular માટે TypeScript' },
  summary: {
    en: 'The small part of TypeScript you need before you write your first Angular component.',
    gu: 'પહેલો Angular component લખતા પહેલાં જોઈતું TypeScript.',
  },
  difficulty: 'Easy',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**TypeScript** is JavaScript with **types**. A type says what kind of value something holds: text, a number, true or false, a student, and so on. Angular applications are written in TypeScript.',
        gu: '**TypeScript** એટલે **types** વાળું JavaScript. Type કહે છે કે કોઈ વસ્તુમાં કેવી value રહે છે: લખાણ, number, true કે false, વિદ્યાર્થી વગેરે. Angular applications TypeScript માં લખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Plain JavaScript finds many mistakes only when the program is running, often in front of the user. TypeScript finds them while you are still typing: a wrong spelling, a missing value, or text used where a number is needed.',
        gu: 'સાદું JavaScript ઘણી ભૂલો program ચાલે ત્યારે જ પકડે છે, ઘણી વાર user ની સામે. TypeScript તમે type કરતા હો ત્યારે જ પકડી લે છે: ખોટી spelling, ખૂટતી value, કે number ની જગ્યાએ લખાણ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of labelled boxes in a kitchen: "sugar", "salt", "tea". The label stops you from putting salt in your tea. A type is the label on a variable.',
        gu: 'રસોડાના label વાળા ડબ્બા વિચારો: "ખાંડ", "મીઠું", "ચા". Label તમને ચામાં મીઠું નાખતા રોકે છે. Type એ variable પરનું label છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Browsers cannot run TypeScript directly. A **compiler** checks the types and then turns the code into JavaScript. In an Angular project the build tool does this for you.',
        gu: 'Browser સીધું TypeScript ચલાવી શકતું નથી. **Compiler** types તપાસે છે અને પછી કોડને JavaScript માં ફેરવે છે. Angular project માં build tool આ કામ તમારા માટે કરે છે.',
      },
    },
    {
      type: 'code',
      code: `let city: string = 'Surat';
let age: number = 12;
let isOpen: boolean = true;
let marks: number[] = [78, 91];
let note = 'hello'; // type is inferred: string`,
    },
    { type: 'h', text: { en: 'What you will use in Angular', gu: 'Angular માં શું વપરાશે' } },
    {
      type: 'table',
      head: [
        { en: 'Feature', gu: 'Feature' },
        { en: 'Where you meet it in Angular', gu: 'Angular માં ક્યાં દેખાશે' },
      ],
      rows: [
        [{ en: '`const` and `let`', gu: '`const` અને `let`' }, { en: 'Everywhere, to create variables.', gu: 'બધે, variables બનાવવા.' }],
        [{ en: 'class', gu: 'class' }, { en: 'Every component and service is a class.', gu: 'દરેક component અને service એક class છે.' }],
        [{ en: 'interface', gu: 'interface' }, { en: 'To describe the shape of your data.', gu: 'તમારા data નો આકાર વર્ણવવા.' }],
        [{ en: 'arrow function', gu: 'arrow function' }, { en: 'Inside `filter`, `map` and signal `update`.', gu: '`filter`, `map` અને signal ના `update` માં.' }],
        [{ en: 'generics `<T>`', gu: 'generics `<T>`' }, { en: '`signal<number>(0)`, `input<string>()`.', gu: '`signal<number>(0)`, `input<string>()`.' }],
        [{ en: 'decorator `@...`', gu: 'decorator `@...`' }, { en: '`@Component` marks a class as a component.', gu: '`@Component` class ને component તરીકે ઓળખાવે છે.' }],
        [{ en: '`import` / `export`', gu: '`import` / `export`' }, { en: 'Sharing code between files.', gu: 'Files વચ્ચે કોડ વહેંચવા.' }],
      ],
    },
    { type: 'h', text: { en: 'Access words in a class', gu: 'Class ના access શબ્દો' } },
    {
      type: 'list',
      items: [
        { en: '`public` (the default): anyone can use it.', gu: '`public` (default): કોઈ પણ વાપરી શકે.' },
        { en: '`private`: only this class. An Angular template cannot read it.', gu: '`private`: ફક્ત આ class. Angular template તેને વાંચી શકતું નથી.' },
        { en: '`protected`: this class and child classes. An Angular template can read it, so it is common in components.', gu: '`protected`: આ class અને child class. Angular template તેને વાંચી શકે છે, એટલે components માં સામાન્ય છે.' },
        { en: '`readonly`: cannot be assigned again after it is set.', gu: '`readonly`: એક વાર મૂક્યા પછી ફરી assign ન થાય.' },
      ],
    },
    { type: 'h', text: { en: 'When to use types', gu: 'Types ક્યારે લખવા' } },
    {
      type: 'p',
      text: {
        en: 'Let TypeScript guess the type for simple variables. Write the type yourself for function parameters, for empty arrays and for data that comes from a server.',
        gu: 'સાદા variables માટે TypeScript ને type ધારવા દો. Function ના parameters, ખાલી arrays અને server થી આવતા data માટે type જાતે લખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `any` everywhere. `any` switches type checking off, so you lose the main benefit.', gu: 'બધે `any` વાપરવું. `any` type તપાસ બંધ કરી દે છે, એટલે મુખ્ય ફાયદો જ જતો રહે છે.' },
        { en: 'Forgetting `this.` inside a class method. Write `this.count`, not `count`.', gu: 'Class ના method માં `this.` ભૂલવું. `count` નહીં, `this.count` લખો.' },
        { en: 'Thinking `const` freezes an object. It only stops you from assigning a new value to the name. The items inside can still change.', gu: '`const` object ને સ્થિર કરે છે એવું માનવું. તે ફક્ત નામને નવી value આપતા રોકે છે. અંદરની items બદલી શકાય છે.' },
        { en: 'Believing types check data at run time. Types disappear after compiling.', gu: 'Types program ચાલતી વખતે data તપાસે છે એવું માનવું. Compile પછી types નીકળી જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Variables with types', gu: 'ઉદાહરણ 1: Types વાળા variables' } },
    {
      type: 'p',
      text: {
        en: 'We create a few variables and join them into one sentence with a **template string**, which is written between backticks.',
        gu: 'થોડા variables બનાવી **template string** થી એક વાક્ય બનાવીએ છીએ. Template string backticks વચ્ચે લખાય છે.',
      },
    },
    {
      type: 'code',
      code: `const studentName: string = 'Asha';
const age: number = 12;
let isPresent: boolean = false;

isPresent = true;

console.log(\`\${studentName} is \${age} years old.\`);
console.log(\`Present: \${isPresent}\`);`,
      output: `Asha is 12 years old.
Present: true`,
    },
    {
      type: 'p',
      text: {
        en: 'If you try `isPresent = "yes"`, the compiler shows an error because text is not a boolean.',
        gu: '`isPresent = "yes"` લખશો તો compiler error બતાવશે, કારણ કે લખાણ boolean નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Functions and arrow functions', gu: 'ઉદાહરણ 2: Functions અને arrow functions' } },
    {
      type: 'p',
      text: {
        en: 'A function can say what it accepts and what it returns. An **arrow function** is a short way to write a function. The `?` makes a parameter optional.',
        gu: 'Function કહી શકે કે તે શું લે છે અને શું પાછું આપે છે. **Arrow function** એ function લખવાની ટૂંકી રીત છે. `?` parameter ને વૈકલ્પિક બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `function add(a: number, b: number): number {
  return a + b;
}

const double = (n: number) => n * 2;

function greet(name: string, title?: string): string {
  return title ? \`Hello \${title} \${name}\` : \`Hello \${name}\`;
}

console.log(add(4, 6));
console.log(double(21));
console.log(greet('Ravi'));
console.log(greet('Meera', 'Dr.'));`,
      output: `10
42
Hello Ravi
Hello Dr. Meera`,
    },
    { type: 'h', text: { en: 'Example 3: Interface and array methods', gu: 'ઉદાહરણ 3: Interface અને array methods' } },
    {
      type: 'p',
      text: {
        en: 'An **interface** describes what an object must contain. Then `filter`, `map` and `reduce` work on a list of such objects. You will use these all the time in Angular.',
        gu: '**Interface** વર્ણવે છે કે object માં શું હોવું જોઈએ. પછી `filter`, `map` અને `reduce` આવા objects ની યાદી પર કામ કરે છે. Angular માં આ સતત વપરાશે.',
      },
    },
    {
      type: 'code',
      code: `interface Product {
  name: string;
  price: number;
  inStock: boolean;
}

const products: Product[] = [
  { name: 'Pen', price: 10, inStock: true },
  { name: 'Bag', price: 450, inStock: false },
  { name: 'Book', price: 120, inStock: true },
];

const available = products.filter((p) => p.inStock);
const names = available.map((p) => p.name);
const total = available.reduce((sum, p) => sum + p.price, 0);

console.log(names.join(', '));
console.log(\`Total: \${total}\`);`,
      output: `Pen, Book
Total: 130`,
    },
    {
      type: 'p',
      text: {
        en: '`filter` and `map` return a **new** array. The original list stays as it was.',
        gu: '`filter` અને `map` **નવો** array આપે છે. મૂળ યાદી જેમ હતી તેમ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A class, the shape of a component', gu: 'ઉદાહરણ 4: Class, component નો આકાર' } },
    {
      type: 'p',
      text: {
        en: 'An Angular component is a class. It holds data in **properties** and actions in **methods**. This plain class looks very much like one.',
        gu: 'Angular component એક class છે. તે data **properties** માં અને કામ **methods** માં રાખે છે. આ સાદો class તેના જેવો જ દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `class Counter {
  private count = 0;
  readonly label: string;

  constructor(label: string) {
    this.label = label;
  }

  increase(): void {
    this.count++;
  }

  show(): string {
    return \`\${this.label}: \${this.count}\`;
  }
}

const visitors = new Counter('Visitors');
visitors.increase();
visitors.increase();

console.log(visitors.show());`,
      output: 'Visitors: 2',
    },
    {
      type: 'p',
      text: {
        en: 'In Angular you will not write `new Counter(...)` for a component. Angular creates the object for you when its tag appears on the screen.',
        gu: 'Angular માં component માટે તમે `new Counter(...)` લખશો નહીં. તેનું tag screen પર આવે ત્યારે Angular પોતે object બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Union types and generics', gu: 'ઉદાહરણ 5: Union types અને generics' } },
    {
      type: 'p',
      text: {
        en: 'A **union type** allows only the listed choices. A **generic** `<T>` is a blank that is filled when you use it, so one piece of code works for many types.',
        gu: '**Union type** ફક્ત લખેલા વિકલ્પો જ ચલાવે છે. **Generic** `<T>` એક ખાલી જગ્યા છે જે વાપરતી વખતે ભરાય છે, એટલે એક જ કોડ ઘણા types માટે ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `type Status = 'loading' | 'done' | 'error';

class Box<T> {
  constructor(private value: T) {}

  get(): T {
    return this.value;
  }

  set(next: T): void {
    this.value = next;
  }
}

const status = new Box<Status>('loading');
console.log(status.get());

status.set('done');
console.log(status.get());

const user: { name: string; city?: string } = { name: 'Kiran' };
console.log(user.city ?? 'City not given');
console.log(user.city?.length ?? 0);`,
      output: `loading
done
City not given
0`,
    },
    {
      type: 'list',
      items: [
        { en: 'Angular signals work in a similar way: `signal<Status>(...)` is a box that tells the screen when its value changes.', gu: 'Angular signals આવી જ રીતે કામ કરે છે: `signal<Status>(...)` એક ડબ્બો છે જે value બદલાય ત્યારે screen ને જાણ કરે છે.' },
        { en: '`??` gives a spare value when the left side is `null` or `undefined`. `?.` reads a property only if the object exists.', gu: 'ડાબી બાજુ `null` કે `undefined` હોય ત્યારે `??` બીજી value આપે છે. `?.` object હોય તો જ property વાંચે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Keep `strict` mode on. New Angular projects already have it. The errors it shows are mistakes you would otherwise find later.',
        gu: '`strict` mode ચાલુ રાખો. નવા Angular projects માં તે પહેલેથી હોય છે. તે જે errors બતાવે છે તે ભૂલો નહીંતર પછી પકડાત.',
      },
    },
  ],
  questions: [],
};
