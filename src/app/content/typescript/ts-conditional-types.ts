import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-conditional-types',
  title: { en: 'Conditional types and infer', gu: 'Conditional types અને infer' },
  summary: { en: 'Choose a type with an if-like rule, and pull a type out of another type with infer.', gu: 'if જેવા નિયમથી type પસંદ કરો, અને infer થી એક type માંથી બીજો type કાઢો.' },
  difficulty: 'Hard',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **conditional type** is written `T extends U ? X : Y`. Read it as "if `T` fits into `U`, the type is `X`, otherwise `Y`". The word `infer` lets you give a name to a part of `T` and use it in `X`.',
        gu: '**Conditional type** `T extends U ? X : Y` તરીકે લખાય છે. અર્થ: "`T` જો `U` માં બેસે તો type `X`, નહીંતર `Y`". `infer` શબ્દથી `T` ના એક ભાગને નામ આપીને `X` માં વાપરી શકાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes the output type depends on the input type: the item of an array, the value of a promise, the data of one kind of event. `ReturnType`, `Awaited`, `Exclude` and `NonNullable` are built from this idea.',
        gu: 'ક્યારેક output નો type input ના type પર આધાર રાખે છે: array ની item, promise ની value, કોઈ એક પ્રકારના event નો data. `ReturnType`, `Awaited`, `Exclude` અને `NonNullable` આ વિચાર પર બન્યા છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A sorting machine at a dairy says: "if it is a can, send it left, otherwise right". `infer` is like opening a gift box and saying "whatever is inside, I will call it `Gift`".',
        gu: 'Dairy નું sorting machine કહે છે: "can હોય તો ડાબે મોકલો, નહીંતર જમણે". `infer` એટલે ભેટનું box ખોલીને કહેવું: "અંદર જે પણ હોય તેને હું `Gift` કહીશ".',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'When `T` is a union and appears **alone** before `extends`, the rule runs once for each member and the results are joined. This is called **distribution**.', gu: '`T` union હોય અને `extends` પહેલાં **એકલો** હોય, ત્યારે નિયમ દરેક member પર અલગ ચાલે છે અને પરિણામ જોડાય છે. તેને **distribution** કહે છે.' },
        { en: 'Write `[T] extends [U]` to stop distribution.', gu: 'Distribution રોકવા `[T] extends [U]` લખો.' },
        { en: '`never` in a union disappears, so it is used to remove members.', gu: 'Union માં `never` ગાયબ થાય છે, એટલે members કાઢવા તે વપરાય છે.' },
        { en: '`infer` is allowed only in the part after `extends`.', gu: '`infer` ફક્ત `extends` પછીના ભાગમાં જ લખી શકાય.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use them mainly in shared helpers and libraries. In daily app code, a plain union or generic is usually easier to read.', gu: 'મુખ્યત્વે shared helpers અને libraries માં વાપરો. રોજના app code માં સાદો union કે generic વાંચવામાં સહેલો હોય છે.' },
        { en: 'Do not forget distribution: `Box<string | number>` may give `Box<string> | Box<number>`, not one mixed box.', gu: 'Distribution ભૂલશો નહીં: `Box<string | number>` એક મિશ્ર box ને બદલે `Box<string> | Box<number>` આપી શકે.' },
        { en: 'A conditional **return** type is hard to satisfy inside the function body. Function overloads are often simpler.', gu: 'Function ના body માં conditional **return** type સંતોષવો અઘરો છે. ઘણી વાર function overloads સહેલા પડે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A yes or no rule', gu: 'ઉદાહરણ 1: હા કે ના વાળો નિયમ' } },
    {
      type: 'p',
      text: {
        en: 'The type picks `\'text\'` or `\'other\'`. The variables prove what was chosen.',
        gu: 'Type `\'text\'` કે `\'other\'` પસંદ કરે છે. Variables બતાવે છે કે શું પસંદ થયું.',
      },
    },
    {
      type: 'code',
      code: `type Kind<T> = T extends string ? 'text' : 'other';

const a: Kind<'hello'> = 'text';
const b: Kind<42> = 'other';

console.log(a, b);

// const c: Kind<boolean> = 'text';  // TS2322: Type '"text"' is not assignable to type '"other"'.`,
      output: `text other`,
    },
    { type: 'h', text: { en: 'Example 2: Filtering a union', gu: 'ઉદાહરણ 2: Union ને filter કરવો' } },
    {
      type: 'p',
      text: {
        en: 'Because of distribution, each member is tested on its own, and the ones mapped to `never` drop out.',
        gu: 'Distribution ને લીધે દરેક member અલગ ચકાસાય છે, અને `never` મળેલા બહાર થઈ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `type WithoutNumbers<T> = T extends number ? never : T;

type Mixed = string | number | boolean;
type Clean = WithoutNumbers<Mixed>; // string | boolean

const values: Clean[] = ['yes', true];
console.log(values);

type ToArray<T> = T extends unknown ? T[] : never;
type ToOneArray<T> = [T] extends [unknown] ? T[] : never;

const separate: ToArray<string | number> = [1, 2];      // string[] | number[]
const mixed: ToOneArray<string | number> = [1, 'two'];  // (string | number)[]

console.log(separate, mixed);`,
      output: `[ 'yes', true ]
[ 1, 2 ] [ 1, 'two' ]`,
    },
    { type: 'h', text: { en: 'Example 3: infer the item of an array', gu: 'ઉદાહરણ 3: infer થી array ની item' } },
    {
      type: 'p',
      text: {
        en: '`(infer Item)[]` means "if this is an array of something, call that something `Item`".',
        gu: '`(infer Item)[]` એટલે "આ કોઈ વસ્તુનો array હોય તો તે વસ્તુને `Item` કહો".',
      },
    },
    {
      type: 'code',
      code: `type ItemOf<T> = T extends readonly (infer Item)[] ? Item : T;

function first<T extends readonly unknown[] | string>(value: T): ItemOf<T> {
  return (Array.isArray(value) ? value[0] : value) as ItemOf<T>;
}

const n = first([10, 20, 30]);   // number
const s = first('single');       // 'single'

console.log(n.toFixed(2));
console.log(s.toUpperCase());`,
      output: `10.00
SINGLE`,
    },
    { type: 'h', text: { en: 'Example 4: Unwrap nested promises', gu: 'ઉદાહરણ 4: Nested promises ખોલો' } },
    {
      type: 'p',
      text: {
        en: 'A conditional type can call itself. It keeps opening promises until a plain value is left.',
        gu: 'Conditional type પોતાને ફરી બોલાવી શકે છે. સાદી value બાકી રહે ત્યાં સુધી promises ખોલતો રહે છે.',
      },
    },
    {
      type: 'code',
      code: `type Unwrap<T> = T extends Promise<infer Value> ? Unwrap<Value> : T;

type Deep = Unwrap<Promise<Promise<number>>>; // number

type FirstArg<F> = F extends (first: infer A, ...rest: never[]) => unknown ? A : never;

function greet(person: { name: string }, times: number): string {
  return \`Hi \${person.name}! \`.repeat(times).trim();
}

const person: FirstArg<typeof greet> = { name: 'Tara' };

async function load(): Promise<Deep> {
  return 99;
}

console.log(greet(person, 2));
load().then((value) => console.log(value + 1));`,
      output: `Hi Tara! Hi Tara!
100`,
    },
    { type: 'h', text: { en: 'Example 5: A typed event sender', gu: 'ઉદાહરણ 5: Typed event sender' } },
    {
      type: 'p',
      text: {
        en: 'We find the data that belongs to an event name, so each name accepts only its own data.',
        gu: 'Event ના નામ સાથે જોડાયેલો data શોધીએ છીએ, જેથી દરેક નામ ફક્ત પોતાનો data સ્વીકારે.',
      },
    },
    {
      type: 'code',
      code: `type AppEvent =
  | { name: 'login'; data: { user: string } }
  | { name: 'sale'; data: { amount: number } }
  | { name: 'logout' };

type DataOf<E, N> = E extends { name: N; data: infer D } ? D : never;

type Name = AppEvent['name'];
type Args<N extends Name> =
  [DataOf<AppEvent, N>] extends [never] ? [] : [data: DataOf<AppEvent, N>];

const log: string[] = [];

function send<N extends Name>(name: N, ...args: Args<N>): void {
  log.push(args.length ? \`\${name} \${JSON.stringify(args[0])}\` : name);
}

send('login', { user: 'asha' });
send('sale', { amount: 450 });
send('logout');

console.log(log.join('\\n'));

// send('sale', { user: 'x' });  // TS2353: Object literal may only specify known properties, and 'user' does not exist in type
// send('logout', {});  // TS2554: Expected 1 arguments, but got 2.`,
      output: `login {"user":"asha"}
sale {"amount":450}
logout`,
    },
  ],
  questions: [],
};
