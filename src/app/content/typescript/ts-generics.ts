import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-generics',
  title: { en: 'Generics', gu: 'Generics' },
  summary: {
    en: 'Write one function or type that works with many types without losing type safety.',
    gu: 'Type safety ગુમાવ્યા વગર અનેક types સાથે ચાલતું એક function અથવા type લખો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **generic** is code with a blank for a type. The blank is called a **type parameter** and is usually written `<T>`. It is filled in when the code is used, often by TypeScript itself.',
        gu: '**Generic** એટલે type માટે ખાલી જગ્યા વાળો code. આ ખાલી જગ્યાને **type parameter** કહે છે અને સામાન્ય રીતે `<T>` લખાય છે. Code વપરાય ત્યારે તે ભરાય છે, ઘણી વાર TypeScript જાતે ભરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A function that returns the last item of a list should work for numbers, names and students. Writing three copies is wasteful, and using `any` forgets what came out. A generic keeps **one** copy and **remembers** the type.',
        gu: 'યાદીની છેલ્લી item આપતું function numbers, નામ અને વિદ્યાર્થીઓ બધા માટે ચાલવું જોઈએ. ત્રણ નકલ લખવી બગાડ છે, અને `any` વાપરો તો બહાર શું આવ્યું તે ભૂલાઈ જાય. Generic **એક** જ નકલ રાખે છે અને type **યાદ રાખે** છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A steel dabba can hold pickle, sweets or spices. It is one design. Once you put sweets in and close the lid with a "sweets" sticker, everyone knows what will come out.',
        gu: 'Steel ના ડબ્બામાં અથાણું, મીઠાઈ કે મસાલો રાખી શકાય. ડિઝાઇન એક જ છે. મીઠાઈ ભરીને "મીઠાઈ" નું sticker લગાવો એટલે બધાને ખબર કે અંદરથી શું નીકળશે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Syntax', gu: 'Syntax' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`function f<T>(x: T): T`', gu: '`function f<T>(x: T): T`' }, { en: 'Returns the same type it receives.', gu: 'જે type મળે તે જ પાછો આપે.' }],
        [{ en: '`interface Box<T>`', gu: '`interface Box<T>`' }, { en: 'A type with a blank.', gu: 'ખાલી જગ્યા વાળો type.' }],
        [{ en: '`<T extends { id: number }>`', gu: '`<T extends { id: number }>`' }, { en: '**Constraint**: `T` must have at least this.', gu: '**Constraint**: `T` માં ઓછામાં ઓછું આટલું હોવું જોઈએ.' }],
        [{ en: '`<K extends keyof T>`', gu: '`<K extends keyof T>`' }, { en: '`K` must be a property name of `T`.', gu: '`K` એ `T` ની property નું નામ હોવું જોઈએ.' }],
        [{ en: '`<T = string>`', gu: '`<T = string>`' }, { en: 'Default when no type is given.', gu: 'Type ન અપાય ત્યારે default.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use a generic when the same logic serves many types **and** the types are connected, for example "what goes in is what comes out". You already use them: `Array<T>`, `Promise<T>`, `Map<K, V>`.',
        gu: 'એક જ logic અનેક types માટે ચાલે **અને** types એકબીજા સાથે જોડાયેલા હોય ત્યારે generic વાપરો, જેમ કે "જે અંદર જાય તે જ બહાર આવે". તમે તે વાપરો જ છો: `Array<T>`, `Promise<T>`, `Map<K, V>`.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `T` only once in a signature. Then it connects nothing and you do not need it.', gu: 'Signature માં `T` ફક્ત એક જ વાર વાપરવો. તો તે કંઈ જોડતો નથી અને જરૂર નથી.' },
        { en: 'Reading a property such as `item.length` without a constraint. `T` could be anything.', gu: 'Constraint વગર `item.length` જેવી property વાંચવી. `T` કંઈ પણ હોઈ શકે.' },
        { en: 'Writing `<number>` at every call. Let TypeScript infer it, unless it has nothing to infer from.', gu: 'દરેક call પર `<number>` લખવું. અંદાજ માટે કંઈ ન હોય તે સિવાય TypeScript ને સમજવા દો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One function, many types', gu: 'ઉદાહરણ 1: એક function, અનેક types' } },
    {
      type: 'p',
      text: {
        en: 'TypeScript infers `T` from the argument, so the result keeps its real type.',
        gu: 'TypeScript argument પરથી `T` સમજે છે, એટલે પરિણામનો સાચો type જળવાય છે.',
      },
    },
    {
      type: 'code',
      code: `function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

const score = last([45, 80, 67]);
const friend = last(['Tina', 'Yash']);

console.log(score?.toFixed(1));
console.log(friend?.toUpperCase());
console.log(last([]));`,
      output: `67.0
YASH
undefined`,
    },
    { type: 'h', text: { en: 'Example 2: A constraint', gu: 'ઉદાહરણ 2: Constraint' } },
    {
      type: 'p',
      text: {
        en: 'We accept any type, as long as it has a `length`.',
        gu: '`length` ધરાવતો કોઈ પણ type સ્વીકારીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `function longer<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

console.log(longer('mango', 'fig'));
console.log(longer([1, 2], [3, 4, 5]));

// longer(10, 20);
// error TS2345: Argument of type 'number' is not assignable to parameter of type '{ length: number; }'.`,
      output: `mango
[ 3, 4, 5 ]`,
    },
    { type: 'h', text: { en: 'Example 3: Safe property names', gu: 'ઉદાહરણ 3: સલામત property નામ' } },
    {
      type: 'p',
      text: {
        en: '`keyof T` is the list of property names of `T`. The result type `T[K]` is the type of that exact property.',
        gu: '`keyof T` એટલે `T` ની property નામોની યાદી. પરિણામનો type `T[K]` એ તે ચોક્કસ property નો type છે.',
      },
    },
    {
      type: 'code',
      code: `function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

const phones = [
  { model: 'A1', price: 9000 },
  { model: 'B2', price: 14000 },
];

console.log(pluck(phones, 'model'));
console.log(pluck(phones, 'price'));

// pluck(phones, 'color');
// error TS2345: Argument of type '"color"' is not assignable to parameter of type '"model" | "price"'.`,
      output: `[ 'A1', 'B2' ]
[ 9000, 14000 ]`,
    },
    { type: 'h', text: { en: 'Example 4: A generic class', gu: 'ઉદાહરણ 4: Generic class' } },
    {
      type: 'p',
      text: {
        en: 'A **queue** serves the first item first. The same class can hold names, numbers or anything else, but one queue holds only one kind.',
        gu: '**Queue** માં પહેલી item પહેલી નીકળે છે. એક જ class નામ, numbers કે બીજું કંઈ પણ રાખી શકે, પણ એક queue એક જ પ્રકાર રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `class Queue<T> {
  private items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  next(): T | undefined {
    return this.items.shift();
  }

  get size(): number {
    return this.items.length;
  }
}

const tokens = new Queue<string>();
tokens.add('Token A');
tokens.add('Token B');

console.log(tokens.next());
console.log(tokens.size);

// tokens.add(3);
// error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.`,
      output: `Token A
1`,
    },
    { type: 'h', text: { en: 'Example 5: One reply shape for every request', gu: 'ઉદાહરણ 5: દરેક request માટે એક જ જવાબનો આકાર' } },
    {
      type: 'p',
      text: {
        en: 'Applications often wrap every server reply the same way. Only the `data` part changes, so it becomes the type parameter.',
        gu: 'Applications ઘણી વાર server ના દરેક જવાબને એક જ રીતે વીંટાળે છે. ફક્ત `data` ભાગ બદલાય છે, એટલે તે type parameter બને છે.',
      },
    },
    {
      type: 'code',
      code: `interface ApiResult<T> {
  ok: boolean;
  data: T | null;
  message: string;
}

function success<T>(data: T): ApiResult<T> {
  return { ok: true, data, message: 'Done' };
}

function failure<T = never>(message: string): ApiResult<T> {
  return { ok: false, data: null, message };
}

interface City {
  name: string;
}

const found: ApiResult<City[]> = success([{ name: 'Bhuj' }, { name: 'Anand' }]);
const missing: ApiResult<City> = failure('City not found');

console.log(found.data?.map((city) => city.name).join(', '));
console.log(missing.ok, missing.message);`,
      output: `Bhuj, Anand
false City not found`,
    },
    {
      type: 'tip',
      text: {
        en: 'Use clear names when there are several type parameters, such as `TKey` and `TValue`.',
        gu: 'એકથી વધુ type parameters હોય ત્યારે `TKey` અને `TValue` જેવા સ્પષ્ટ નામ વાપરો.',
      },
    },
  ],
  questions: [],
};
