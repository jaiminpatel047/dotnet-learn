import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-keyof-typeof',
  title: { en: 'keyof, typeof and indexed access', gu: 'keyof, typeof અને indexed access' },
  summary: { en: 'Read types out of values and other types, so you write each fact only once.', gu: 'Values અને બીજા types માંથી types વાંચો, જેથી દરેક વાત એક જ વાર લખવી પડે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: '`typeof value` in a type position gives the **type of a variable** or function.', gu: 'Type ની જગ્યાએ `typeof value` કોઈ **variable** કે function **નો type** આપે છે.' },
        { en: '`keyof T` gives a union of the **property names** of `T`.', gu: '`keyof T` એ `T` નાં **property નામો** નો union આપે છે.' },
        { en: '`T[K]` is **indexed access**: the type of property `K` inside `T`.', gu: '`T[K]` એ **indexed access** છે: `T` ની અંદરની `K` property નો type.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If you write an object and then write its type again by hand, the two can drift apart. These operators derive the type from one source, so a change is picked up everywhere.',
        gu: 'Object લખ્યા પછી તેનો type ફરી હાથે લખો તો બંને અલગ પડી શકે. આ operators એક જ સ્રોતમાંથી type બનાવે છે, એટલે ફેરફાર બધે પહોંચે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A school timetable is on the notice board. `keyof` is reading the list of day names at the top. `T[K]` is looking under "Monday" to see what is there. `typeof` is making a blank format by looking at a filled timetable.',
        gu: 'Notice board પર શાળાનું timetable છે. `keyof` એટલે ઉપર લખેલા વારનાં નામ વાંચવા. `T[K]` એટલે "સોમવાર" નીચે શું છે તે જોવું. `typeof` એટલે ભરેલું timetable જોઈને કોરો નમૂનો બનાવવો.',
      },
    },
    { type: 'h', text: { en: 'How they fit together', gu: 'તે કેવી રીતે જોડાય છે' } },
    {
      type: 'code',
      code: `const car = { brand: 'Tata', seats: 5 };

type Car = typeof car;          // { brand: string; seats: number }
type CarKey = keyof Car;        // 'brand' | 'seats'
type Seats = Car['seats'];      // number
type CarValue = Car[CarKey];    // string | number`,
    },
    {
      type: 'tip',
      text: {
        en: 'JavaScript also has a `typeof` that runs in the program and returns a string such as `"number"`. The type `typeof` is different: it disappears after compiling.',
        gu: 'JavaScript માં પણ `typeof` છે, જે program માં ચાલે છે અને `"number"` જેવી string આપે છે. Type વાળું `typeof` અલગ છે: compile પછી તે રહેતું નથી.',
      },
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવા અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use them for config objects, lists of allowed values, and generic helpers that take a property name.', gu: 'Config objects, માન્ય values ની યાદી અને property નું નામ લેતા generic helpers માટે વાપરો.' },
        { en: 'Writing `keyof car` is wrong because `car` is a value. Write `keyof typeof car`.', gu: '`keyof car` લખવું ખોટું છે કારણ કે `car` value છે. `keyof typeof car` લખો.' },
        { en: 'Without `as const`, a value like `\'red\'` in an array or object becomes plain `string`, and you lose the exact values.', gu: '`as const` વગર array કે object માંની `\'red\'` જેવી value સાદી `string` બની જાય છે, અને ચોક્કસ values ખોવાય છે.' },
        { en: '`Object.keys()` returns `string[]`, not `(keyof T)[]`, because an object may have extra properties at run time.', gu: '`Object.keys()` `(keyof T)[]` નહીં પણ `string[]` આપે છે, કારણ કે run time માં object માં વધારાની properties હોઈ શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Copy a shape with typeof', gu: 'ઉદાહરણ 1: typeof થી આકારની નકલ' } },
    {
      type: 'p',
      text: {
        en: 'The defaults object is the only place where the shape is written.',
        gu: 'આકાર ફક્ત defaults object માં જ લખ્યો છે.',
      },
    },
    {
      type: 'code',
      code: `const defaults = {
  language: 'gu',
  pageSize: 10,
  darkMode: false,
};

type Preferences = typeof defaults;

const mine: Preferences = { language: 'en', pageSize: 25, darkMode: true };

console.log(mine);

// const bad: Preferences = { ...defaults, pageSize: 'ten' };  // TS2322: Type 'string' is not assignable to type 'number'.`,
      output: `{ language: 'en', pageSize: 25, darkMode: true }`,
    },
    { type: 'h', text: { en: 'Example 2: Only real property names with keyof', gu: 'ઉદાહરણ 2: keyof થી ફક્ત સાચાં property નામ' } },
    {
      type: 'p',
      text: {
        en: 'The function accepts only names that exist in `Book`.',
        gu: 'Function ફક્ત `Book` માં હોય તેવાં નામ જ સ્વીકારે છે.',
      },
    },
    {
      type: 'code',
      code: `interface Book {
  title: string;
  author: string;
  pages: number;
}

type BookKey = keyof Book;

const headings: Record<BookKey, string> = {
  title: 'Title',
  author: 'Written by',
  pages: 'Pages',
};

function describe(book: Book, key: BookKey): string {
  return \`\${headings[key]}: \${book[key]}\`;
}

const book: Book = { title: 'Gujarat Travel', author: 'Meera', pages: 120 };

console.log(describe(book, 'author'));
console.log(describe(book, 'pages'));

// describe(book, 'price');  // TS2345: Argument of type '"price"' is not assignable to parameter of type 'keyof Book'.`,
      output: `Written by: Meera
Pages: 120`,
    },
    { type: 'h', text: { en: 'Example 3: A generic getter', gu: 'ઉદાહરણ 3: Generic getter' } },
    {
      type: 'p',
      text: {
        en: '`K extends keyof T` links the key to the object, and the return type `T[K]` follows the key you pass.',
        gu: '`K extends keyof T` key ને object સાથે જોડે છે, અને return type `T[K]` તમે આપેલી key પ્રમાણે બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const players = [
  { name: 'Kiran', runs: 54 },
  { name: 'Dev', runs: 31 },
];

const names = pluck(players, 'name');   // string[]
const runs = pluck(players, 'runs');    // number[]

console.log(names.join(', '));
console.log(runs.reduce((sum, r) => sum + r, 0));`,
      output: `Kiran, Dev
85`,
    },
    { type: 'h', text: { en: 'Example 4: Indexed access into nested types', gu: 'ઉદાહરણ 4: Nested types માં indexed access' } },
    {
      type: 'p',
      text: {
        en: 'You can reach into a big type and reuse one part. `[number]` means "the type of an array item".',
        gu: 'મોટા type ની અંદર જઈને એક ભાગ ફરી વાપરી શકાય. `[number]` એટલે "array ની item નો type".',
      },
    },
    {
      type: 'code',
      code: `interface Invoice {
  id: string;
  customer: { name: string; phone: string };
  lines: { item: string; qty: number; price: number }[];
}

type Customer = Invoice['customer'];
type Line = Invoice['lines'][number];

function lineTotal(line: Line): number {
  return line.qty * line.price;
}

const customer: Customer = { name: 'Nisha', phone: '<phone>' };
const line: Line = { item: 'Notebook', qty: 4, price: 30 };

console.log(customer.name, lineTotal(line));`,
      output: `Nisha 120`,
    },
    { type: 'h', text: { en: 'Example 5: A list of values becomes a type', gu: 'ઉદાહરણ 5: Values ની યાદી type બને છે' } },
    {
      type: 'p',
      text: {
        en: '`as const` keeps the exact strings. Then `typeof` and `[number]` turn the array into a union, and the same array is also usable while the program runs.',
        gu: '`as const` ચોક્કસ strings સાચવે છે. પછી `typeof` અને `[number]` array ને union બનાવે છે, અને એ જ array program ચાલતી વખતે પણ વપરાય છે.',
      },
    },
    {
      type: 'code',
      code: `const SIZES = ['small', 'medium', 'large'] as const;
type Size = (typeof SIZES)[number];

const PRICES = { small: 40, medium: 60, large: 90 } as const;
type Price = (typeof PRICES)[keyof typeof PRICES]; // 40 | 60 | 90

function isSize(text: string): text is Size {
  return (SIZES as readonly string[]).includes(text);
}

function order(text: string): string {
  if (!isSize(text)) {
    return \`No size called \${text}\`;
  }
  const price: Price = PRICES[text];
  return \`\${text} chai: Rs \${price}\`;
}

console.log(order('medium'));
console.log(order('huge'));`,
      output: `medium chai: Rs 60
No size called huge`,
    },
    {
      type: 'p',
      text: {
        en: 'Add `\'extra\'` to `SIZES` and the compiler will point at `PRICES[text]` until you add its price.',
        gu: '`SIZES` માં `\'extra\'` ઉમેરો તો તેનો ભાવ ન ઉમેરો ત્યાં સુધી compiler `PRICES[text]` પર error બતાવશે.',
      },
    },
  ],
  questions: [],
};
