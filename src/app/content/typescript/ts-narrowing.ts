import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-narrowing',
  title: { en: 'Narrowing and type guards', gu: 'Narrowing અને type guards' },
  summary: {
    en: 'Use ordinary checks to turn a wide type into an exact one that is safe to use.',
    gu: 'સામાન્ય તપાસથી પહોળા type ને વાપરવા માટે સલામત ચોક્કસ type માં ફેરવો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Narrowing** means going from a wide type such as `string | number` to one exact type inside a block of code. The check that makes it happen is called a **type guard**.',
        gu: '**Narrowing** એટલે code ના એક ભાગમાં `string | number` જેવા પહોળા type પરથી એક ચોક્કસ type પર આવવું. આ કરાવતી તપાસને **type guard** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'With a union, TypeScript lets you use only what every member has. To call `toUpperCase()`, you must first prove that the value is text.',
        gu: 'Union હોય ત્યારે TypeScript ફક્ત દરેક member માં હોય તે જ વાપરવા દે છે. `toUpperCase()` call કરવા પહેલાં સાબિત કરવું પડે કે value text છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a station gate the guard sees "a passenger". After checking the ticket, the guard knows it is an AC passenger and can guide them to the right coach.',
        gu: 'Station ના દરવાજે guard ને ફક્ત "મુસાફર" દેખાય છે. Ticket તપાસ્યા પછી તેને ખબર પડે કે આ AC નો મુસાફર છે, અને સાચા ડબ્બા તરફ મોકલી શકે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Type guard', gu: 'Type guard' },
        { en: 'Use it for', gu: 'શેના માટે' },
      ],
      rows: [
        [{ en: '`typeof x === "string"`', gu: '`typeof x === "string"`' }, { en: 'Text, numbers, booleans.', gu: 'Text, numbers, booleans.' }],
        [{ en: '`x instanceof Date`', gu: '`x instanceof Date`' }, { en: 'Objects made from a class.', gu: 'Class થી બનેલા objects.' }],
        [{ en: '`"wings" in x`', gu: '`"wings" in x`' }, { en: 'Objects with different properties.', gu: 'અલગ properties વાળા objects.' }],
        [{ en: '`Array.isArray(x)`', gu: '`Array.isArray(x)`' }, { en: 'Arrays.', gu: 'Arrays.' }],
        [{ en: '`x === null`, `if (x)`', gu: '`x === null`, `if (x)`' }, { en: 'Missing values.', gu: 'ખૂટતી values.' }],
        [{ en: '`x is Fish`', gu: '`x is Fish`' }, { en: 'Your own checking function.', gu: 'તમારું પોતાનું તપાસ function.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'TypeScript follows the flow of your `if`, `else`, `return` and `throw` statements. After you handle one case and return, the rest of the function knows that case is gone.',
        gu: 'TypeScript તમારા `if`, `else`, `return` અને `throw` નો પ્રવાહ અનુસરે છે. એક case સંભાળીને return કરો પછી બાકીના function ને ખબર હોય છે કે તે case હવે નથી.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Whenever a value can be more than one thing: union parameters, optional values, `unknown` data from a file or a server, and errors in `catch`.',
        gu: 'જ્યારે value એકથી વધુ પ્રકારની હોઈ શકે: union parameters, optional values, file કે server થી આવતો `unknown` data, અને `catch` માંની errors.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `if (count)` when `0` is a valid value. `0` and `""` are treated as false.', gu: '`0` માન્ય value હોય ત્યાં `if (count)` વાપરવું. `0` અને `""` false ગણાય છે.' },
        { en: 'Expecting `typeof null` to be `"null"`. It is `"object"`.', gu: '`typeof null` ને `"null"` ધારવું. તે `"object"` છે.' },
        { en: 'Forcing the type with `as` instead of checking. `as` changes nothing while the program runs.', gu: 'તપાસવાને બદલે `as` થી type ઠોકી બેસાડવો. Program ચાલે ત્યારે `as` કંઈ બદલતું નથી.' },
        { en: 'Writing a custom guard that checks less than it promises. TypeScript trusts you.', gu: 'વચન કરતાં ઓછું તપાસતું custom guard લખવું. TypeScript તમારા પર વિશ્વાસ કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: typeof', gu: 'ઉદાહરણ 1: typeof' } },
    {
      type: 'p',
      text: {
        en: 'After the `if` returns, only `number` is left.',
        gu: '`if` માંથી return થયા પછી ફક્ત `number` બાકી રહે છે.',
      },
    },
    {
      type: 'code',
      code: `function format(value: string | number): string {
  if (typeof value === 'string') {
    return value.trim().toUpperCase();
  }
  return value.toFixed(2);
}

console.log(format('  surat '));
console.log(format(12.5));`,
      output: `SURAT
12.50`,
    },
    { type: 'h', text: { en: 'Example 2: null and zero', gu: 'ઉદાહરણ 2: null અને શૂન્ય' } },
    {
      type: 'p',
      text: {
        en: 'We compare with `null` exactly, so that a score of `0` is not treated as missing.',
        gu: 'આપણે બરાબર `null` સાથે સરખાવીએ છીએ, જેથી `0` ગુણ ખૂટતા ન ગણાય.',
      },
    },
    {
      type: 'code',
      code: `function describe(score: number | null): string {
  if (score === null) {
    return 'Not attempted';
  }
  return \`Scored \${score}\`;
}

console.log(describe(18));
console.log(describe(0));
console.log(describe(null));`,
      output: `Scored 18
Scored 0
Not attempted`,
    },
    { type: 'h', text: { en: 'Example 3: in and instanceof', gu: 'ઉદાહરણ 3: in અને instanceof' } },
    {
      type: 'p',
      text: {
        en: '`in` asks whether an object has a property. `instanceof` asks whether an object was made from a class.',
        gu: '`in` પૂછે છે કે object માં કોઈ property છે કે નહીં. `instanceof` પૂછે છે કે object કોઈ class થી બન્યો છે કે નહીં.',
      },
    },
    {
      type: 'code',
      code: `type Email = { address: string };
type Sms = { phone: string };

function target(contact: Email | Sms): string {
  if ('address' in contact) {
    return \`Email to \${contact.address}\`;
  }
  return \`SMS to \${contact.phone}\`;
}

function year(input: Date | string): number {
  if (input instanceof Date) {
    return input.getFullYear();
  }
  return Number(input.slice(0, 4));
}

console.log(target({ address: 'info@example.com' }));
console.log(target({ phone: '0000000000' }));
console.log(year(new Date(2026, 0, 26)), year('2025-08-15'));`,
      output: `Email to info@example.com
SMS to 0000000000
2026 2025`,
    },
    { type: 'h', text: { en: 'Example 4: Your own type guard', gu: 'ઉદાહરણ 4: તમારું પોતાનું type guard' } },
    {
      type: 'p',
      text: {
        en: 'The return type `value is Product` tells TypeScript: when this returns `true`, treat the value as a `Product`.',
        gu: 'Return type `value is Product` TypeScript ને કહે છે: આ `true` આપે ત્યારે value ને `Product` ગણો.',
      },
    },
    {
      type: 'code',
      code: `interface Product {
  name: string;
  price: number;
}

function isProduct(value: unknown): value is Product {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string' &&
    'price' in value &&
    typeof value.price === 'number'
  );
}

const rows: unknown[] = JSON.parse('[{"name":"Pen","price":10},{"name":"Bad"},null]');

for (const row of rows) {
  if (isProduct(row)) {
    console.log(\`\${row.name} costs \${row.price}\`);
  } else {
    console.log('Skipped a bad row');
  }
}`,
      output: `Pen costs 10
Skipped a bad row
Skipped a bad row`,
    },
    { type: 'h', text: { en: 'Example 5: Handle every case', gu: 'ઉદાહરણ 5: દરેક case સંભાળો' } },
    {
      type: 'p',
      text: {
        en: 'In the last branch nothing should be left, so the value has the type `never`. If someone later adds a new method of payment, this line stops compiling and points at the forgotten case.',
        gu: 'છેલ્લી branch માં કંઈ બાકી ન રહેવું જોઈએ, એટલે value નો type `never` છે. પાછળથી કોઈ payment ની નવી રીત ઉમેરે તો આ line compile થતી અટકે છે અને ભૂલાયેલો case બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `type Method = 'cash' | 'card' | 'upi';

function fee(method: Method, amount: number): number {
  if (method === 'cash') return 0;
  if (method === 'card') return amount * 0.02;
  if (method === 'upi') return 0;

  const unreachable: never = method;
  throw new Error(\`Unknown method: \${unreachable}\`);
}

for (const method of ['cash', 'card', 'upi'] as const) {
  console.log(method, fee(method, 1000));
}`,
      output: `cash 0
card 20
upi 0`,
    },
    {
      type: 'tip',
      text: {
        en: 'Prefer a real check over `as`. A check protects the running program; `as` only quiets the compiler.',
        gu: '`as` કરતાં સાચી તપાસ પસંદ કરો. તપાસ ચાલતા program નું રક્ષણ કરે છે; `as` ફક્ત compiler ને ચૂપ કરે છે.',
      },
    },
  ],
  questions: [],
};
