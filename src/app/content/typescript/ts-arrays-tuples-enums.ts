import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-arrays-tuples-enums',
  title: { en: 'Arrays, tuples and enums', gu: 'Arrays, tuples અને enums' },
  summary: {
    en: 'Type lists of values, fixed-size pairs and named sets of choices.',
    gu: 'Values ની યાદી, નક્કી લંબાઈની જોડીઓ અને નામવાળા વિકલ્પોના સમૂહને type આપો.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: 'An **array** is a list of values of the same type, written `number[]` or `Array<number>`.', gu: '**Array** એટલે એક જ type ની values ની યાદી, જે `number[]` અથવા `Array<number>` તરીકે લખાય છે.' },
        { en: 'A **tuple** is an array with a fixed length, where each position has its own type, such as `[string, number]`.', gu: '**Tuple** એટલે નક્કી લંબાઈનું array, જેમાં દરેક સ્થાનનો પોતાનો type હોય છે, જેમ કે `[string, number]`.' },
        { en: 'An **enum** is a named set of constants, such as `Size.Small`, `Size.Large`.', gu: '**Enum** એટલે નામવાળા constants નો સમૂહ, જેમ કે `Size.Small`, `Size.Large`.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A typed array stops a wrong item from entering the list. A tuple keeps a small group of related values in the right order. An enum replaces unclear numbers like `2` with readable names.',
        gu: 'Type વાળું array યાદીમાં ખોટી item આવતી રોકે છે. Tuple સંબંધિત થોડી values ને સાચા ક્રમમાં રાખે છે. Enum `2` જેવા અસ્પષ્ટ numbers ની જગ્યાએ વાંચી શકાય તેવા નામ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An array is an egg tray: many places, only eggs. A tuple is an address on an envelope: name first, PIN code last. An enum is the buttons of a fan: you can choose only the speeds that exist.',
        gu: 'Array એટલે ઈંડાની tray: ઘણી જગ્યા, ફક્ત ઈંડા. Tuple એટલે envelope પરનું સરનામું: નામ પહેલાં, PIN code છેલ્લે. Enum એટલે પંખાના button: જે speed છે તે જ પસંદ થઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'How they work and when to use them', gu: 'કેવી રીતે કામ કરે અને ક્યારે વાપરવા' } },
    {
      type: 'table',
      head: [
        { en: 'Need', gu: 'જરૂર' },
        { en: 'Choose', gu: 'પસંદ કરો' },
      ],
      rows: [
        [{ en: 'Any number of similar items.', gu: 'એક જેવી ગમે તેટલી items.' }, { en: 'Array', gu: 'Array' }],
        [{ en: 'Exactly two or three values that belong together.', gu: 'સાથે રહેતી બરાબર બે કે ત્રણ values.' }, { en: 'Tuple', gu: 'Tuple' }],
        [{ en: 'A fixed set of named choices.', gu: 'નામવાળા વિકલ્પોનો નક્કી સમૂહ.' }, { en: 'Enum, or a union of literals', gu: 'Enum, અથવા literals નું union' }],
        [{ en: 'A list that must not be changed.', gu: 'ન બદલાવી જોઈએ તેવી યાદી.' }, { en: '`readonly string[]`', gu: '`readonly string[]`' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'An `enum` is one of the few TypeScript features that creates **real JavaScript** code. Because of that, Node.js cannot run it by only removing types. Many teams use a union of text values instead, which you will meet later.',
        gu: '`enum` TypeScript ની એવી થોડી સુવિધાઓમાંથી એક છે જે **સાચો JavaScript** code બનાવે છે. તેથી Node.js ફક્ત types કાઢીને તેને ચલાવી શકતું નથી. ઘણી teams તેને બદલે text values નું union વાપરે છે, જે તમે આગળ શીખશો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `const items = [];` and expecting a clear type. Write `const items: string[] = [];`.', gu: '`const items = [];` લખીને સ્પષ્ટ type ની આશા રાખવી. `const items: string[] = [];` લખો.' },
        { en: 'Assuming `list[10]` always exists. For a short array it is `undefined` while running.', gu: '`list[10]` હંમેશા હશે એમ માનવું. નાના array માં ચાલતી વખતે તે `undefined` હોય છે.' },
        { en: 'Using `push` on a tuple. TypeScript allows it, so mark the tuple `readonly` if its size must stay fixed.', gu: 'Tuple પર `push` વાપરવું. TypeScript તે થવા દે છે, એટલે લંબાઈ નક્કી રાખવી હોય તો tuple ને `readonly` બનાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A typed array', gu: 'ઉદાહરણ 1: Type વાળું array' } },
    {
      type: 'p',
      text: {
        en: 'Only numbers may be added to this list.',
        gu: 'આ યાદીમાં ફક્ત numbers ઉમેરી શકાય.',
      },
    },
    {
      type: 'code',
      code: `const temperatures: number[] = [31, 34, 29];

temperatures.push(36);
console.log(temperatures);
console.log(Math.max(...temperatures));

// temperatures.push('hot');
// error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.`,
      output: `[ 31, 34, 29, 36 ]
36`,
    },
    { type: 'h', text: { en: 'Example 2: A readonly array', gu: 'ઉદાહરણ 2: Readonly array' } },
    {
      type: 'p',
      text: {
        en: '`readonly` allows reading but not changing. Methods such as `map` still work because they create a new array.',
        gu: '`readonly` વાંચવા દે છે પણ બદલવા દેતું નથી. `map` જેવી methods ચાલે છે, કારણ કે તે નવું array બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `const days: readonly string[] = ['Mon', 'Tue', 'Wed'];

console.log(days.map((day) => day.toUpperCase()).join(' '));
console.log(days.length);

// days.push('Thu');
// error TS2339: Property 'push' does not exist on type 'readonly string[]'.`,
      output: `MON TUE WED
3`,
    },
    { type: 'h', text: { en: 'Example 3: Tuples', gu: 'ઉદાહરણ 3: Tuples' } },
    {
      type: 'p',
      text: {
        en: 'A tuple can be taken apart into separate variables. This is called **destructuring**. The labels `x` and `y` only help the reader.',
        gu: 'Tuple ને છૂટા variables માં વહેંચી શકાય છે. તેને **destructuring** કહે છે. `x` અને `y` labels ફક્ત વાંચનારને મદદ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `type Point = [x: number, y: number];

const home: Point = [12, 7];
const [x, y] = home;
console.log(\`x=\${x}, y=\${y}\`);

function minMax(values: number[]): [number, number] {
  return [Math.min(...values), Math.max(...values)];
}

const [low, high] = minMax([8, 3, 15, 6]);
console.log(low, high);`,
      output: `x=12, y=7
3 15`,
    },
    { type: 'h', text: { en: 'Example 4: A numeric and a text enum', gu: 'ઉદાહરણ 4: Numeric અને text enum' } },
    {
      type: 'p',
      text: {
        en: 'Without a value, enum members are numbered from 0. You can also give each member a text value, which is easier to read in logs.',
        gu: 'Value ન આપો તો enum ના members ને 0 થી નંબર મળે છે. દરેક member ને text value પણ આપી શકાય, જે logs માં વાંચવી સહેલી છે.',
      },
    },
    {
      type: 'code',
      code: `enum Priority {
  Low,
  Medium,
  High,
}

enum Payment {
  Cash = 'CASH',
  Upi = 'UPI',
}

console.log(Priority.Low, Priority.High);
console.log(Priority[1]);
console.log(Payment.Upi);`,
      output: `0 2
Medium
UPI`,
    },
    { type: 'h', text: { en: 'Example 5: An order list', gu: 'ઉદાહરણ 5: Order ની યાદી' } },
    {
      type: 'p',
      text: {
        en: 'All three together: an array of tuples, and an enum for the order status.',
        gu: 'ત્રણેય સાથે: tuples નું array, અને order ના status માટે enum.',
      },
    },
    {
      type: 'code',
      code: `enum OrderStatus {
  Pending = 'Pending',
  Delivered = 'Delivered',
}

type Order = [item: string, amount: number, status: OrderStatus];

const orders: Order[] = [
  ['Tiffin', 120, OrderStatus.Delivered],
  ['Juice', 60, OrderStatus.Pending],
  ['Thali', 180, OrderStatus.Delivered],
];

let collected = 0;

for (const [item, amount, status] of orders) {
  console.log(\`\${item}: \${amount} (\${status})\`);
  if (status === OrderStatus.Delivered) {
    collected += amount;
  }
}

console.log(\`Collected: \${collected}\`);`,
      output: `Tiffin: 120 (Delivered)
Juice: 60 (Pending)
Thali: 180 (Delivered)
Collected: 300`,
    },
    {
      type: 'tip',
      text: {
        en: 'If a tuple grows beyond three values, use an object with named properties. It is much easier to read.',
        gu: 'Tuple ત્રણથી વધુ values નું થાય તો નામવાળી properties વાળો object વાપરો. તે વાંચવો ઘણો સહેલો છે.',
      },
    },
  ],
  questions: [],
};
