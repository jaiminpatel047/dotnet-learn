import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-discriminated-unions',
  title: { en: 'Discriminated unions and exhaustive checks', gu: 'Discriminated unions અને exhaustive checks' },
  summary: { en: 'Model "one of several cases" safely and let the compiler find the case you forgot.', gu: '"અનેકમાંથી એક" સ્થિતિને સુરક્ષિત રીતે લખો અને ભૂલાયેલો case compiler પાસે શોધાવો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **discriminated union** is a union of object types that all share one property with a different literal value, such as `kind: \'circle\'`. That property is the **discriminant** (tag). Checking it tells TypeScript which object you have.',
        gu: '**Discriminated union** એ object types નો union છે, જેમાં બધામાં એક સમાન property અલગ literal value સાથે હોય છે, જેમ કે `kind: \'circle\'`. આ property ને **discriminant** (tag) કહે છે. તેને ચકાસતાં TypeScript જાણે છે કે કયો object છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One big type with many optional properties allows nonsense, such as a failed request that also has data. With a union, each case holds only its own properties, so wrong combinations cannot be written.',
        gu: 'ઘણી optional properties વાળો એક મોટો type અર્થહીન data પણ ચલાવે છે, જેમ કે fail થયેલી request જેમાં data પણ હોય. Union માં દરેક case પાસે ફક્ત પોતાની properties હોય છે, એટલે ખોટાં જોડાણ લખી જ ન શકાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a parcel counter every parcel has a label: "letter", "box" or "fragile". The clerk reads the label first, then knows what to do. An **exhaustive check** is the supervisor who shouts when a new label arrives and no one knows how to handle it.',
        gu: 'Parcel counter પર દરેક parcel પર label હોય છે: "letter", "box" કે "fragile". Clerk પહેલાં label વાંચે છે, પછી શું કરવું તે જાણે છે. **Exhaustive check** એ એવો supervisor છે, જે નવું label આવે અને કોઈને સંભાળતાં ન આવડે તો બૂમ પાડે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Inside `if (s.kind === \'circle\')` or a `case`, TypeScript **narrows** the type to that one member.', gu: '`if (s.kind === \'circle\')` કે `case` ની અંદર TypeScript type ને તે એક member સુધી **narrow** કરે છે.' },
        { en: 'After all cases are handled, nothing is left. The leftover type is `never`, which means "cannot happen".', gu: 'બધા cases સંભાળ્યા પછી કંઈ બાકી રહેતું નથી. બાકીનો type `never` છે, એટલે "બની જ ન શકે".' },
        { en: 'Assigning the leftover to a `never` variable fails to compile if a case is missing. That is the exhaustive check.', gu: 'કોઈ case બાકી હોય તો બાકીની value `never` variable માં મૂકતાં compile fail થાય છે. આ જ exhaustive check છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for request states, payment methods, messages, events and actions.', gu: 'Request ની સ્થિતિ, payment ના પ્રકાર, messages, events અને actions માટે વાપરો.' },
        { en: 'The tag must be a **literal** type. If it is typed as `string`, narrowing does not work.', gu: 'Tag **literal** type હોવો જોઈએ. `string` type હોય તો narrowing થતું નથી.' },
        { en: 'A `default` that silently returns something hides new cases. Use a `never` check there.', gu: 'ચૂપચાપ કંઈક return કરતું `default` નવા cases છુપાવે છે. ત્યાં `never` check મૂકો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Two shapes with a tag', gu: 'ઉદાહરણ 1: Tag વાળા બે આકાર' } },
    {
      type: 'p',
      text: {
        en: 'An `if` on the tag is enough to reach the right properties.',
        gu: 'સાચી properties સુધી પહોંચવા tag પરનું એક `if` પૂરતું છે.',
      },
    },
    {
      type: 'code',
      code: `type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number };

function area(shape: Shape): number {
  if (shape.kind === 'circle') {
    return 3.14 * shape.radius * shape.radius;
  }
  return shape.side * shape.side;
}

console.log(area({ kind: 'circle', radius: 10 }));
console.log(area({ kind: 'square', side: 5 }));`,
      output: `314
25`,
    },
    { type: 'h', text: { en: 'Example 2: switch narrows each case', gu: 'ઉદાહરણ 2: switch દરેક case ને narrow કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Each `case` can use only the properties of that payment method.',
        gu: 'દરેક `case` ફક્ત તે payment method ની properties વાપરી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `type Payment =
  | { method: 'cash'; amount: number }
  | { method: 'upi'; amount: number; upiId: string }
  | { method: 'card'; amount: number; lastFour: string };

function receipt(p: Payment): string {
  switch (p.method) {
    case 'cash':
      return \`Cash Rs \${p.amount}\`;
    case 'upi':
      return \`UPI Rs \${p.amount} from \${p.upiId}\`;
    case 'card':
      return \`Card ending \${p.lastFour}: Rs \${p.amount}\`;
  }
}

console.log(receipt({ method: 'cash', amount: 50 }));
console.log(receipt({ method: 'upi', amount: 120, upiId: 'asha@bank' }));

// receipt({ method: 'cash', amount: 50, upiId: 'x' });  // TS2353: Object literal may only specify known properties, and 'upiId' does not exist in type`,
      output: `Cash Rs 50
UPI Rs 120 from asha@bank`,
    },
    { type: 'h', text: { en: 'Example 3: The never check', gu: 'ઉદાહરણ 3: never check' } },
    {
      type: 'p',
      text: {
        en: 'Add `\'yellow\'` to `Light` without adding a case, and the line in `default` stops compiling with the error `TS2345: Argument of type \'"yellow"\' is not assignable to parameter of type \'never\'.`',
        gu: '`Light` માં case ઉમેર્યા વગર `\'yellow\'` ઉમેરો તો `default` વાળી line `TS2345: Argument of type \'"yellow"\' is not assignable to parameter of type \'never\'.` error સાથે compile થતી અટકે છે.',
      },
    },
    {
      type: 'code',
      code: `type Light = 'red' | 'green';

function assertNever(value: never): never {
  throw new Error(\`Unhandled case: \${JSON.stringify(value)}\`);
}

function action(light: Light): string {
  switch (light) {
    case 'red':
      return 'Stop';
    case 'green':
      return 'Go';
    default:
      return assertNever(light);
  }
}

console.log(action('red'), action('green'));

try {
  action('yellow' as Light);
} catch (error) {
  console.log((error as Error).message);
}`,
      output: `Stop Go
Unhandled case: "yellow"`,
    },
    {
      type: 'p',
      text: {
        en: 'The `throw` also protects you at run time, when bad data comes from outside and skips the type check.',
        gu: 'બહારથી ખોટો data આવે અને type check ને ચૂકવે ત્યારે `throw` run time માં પણ બચાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Screen state of a request', gu: 'ઉદાહરણ 4: Request ની screen state' } },
    {
      type: 'p',
      text: {
        en: 'Data exists only in the success state, and a message only in the error state.',
        gu: 'Data ફક્ત success state માં છે, અને message ફક્ત error state માં.',
      },
    },
    {
      type: 'code',
      code: `type LoadState =
  | { status: 'loading' }
  | { status: 'success'; items: string[] }
  | { status: 'error'; message: string };

function render(state: LoadState): string {
  switch (state.status) {
    case 'loading':
      return 'Please wait...';
    case 'success':
      return state.items.length ? state.items.join(', ') : 'No items';
    case 'error':
      return \`Error: \${state.message}\`;
  }
}

const states: LoadState[] = [
  { status: 'loading' },
  { status: 'success', items: ['Tea', 'Coffee'] },
  { status: 'error', message: 'Server is busy' },
];

for (const state of states) {
  console.log(render(state));
}`,
      output: `Please wait...
Tea, Coffee
Error: Server is busy`,
    },
    { type: 'h', text: { en: 'Example 5: A shopping cart with actions', gu: 'ઉદાહરણ 5: Actions વાળી shopping cart' } },
    {
      type: 'p',
      text: {
        en: 'Every change is described by an action object. One function applies it and returns a new cart. State libraries use this idea.',
        gu: 'દરેક ફેરફાર એક action object થી લખાય છે. એક function તેને લાગુ કરીને નવી cart આપે છે. State libraries આ જ વિચાર વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `type Cart = Record<string, number>;

type Action =
  | { type: 'add'; item: string; qty: number }
  | { type: 'remove'; item: string }
  | { type: 'clear' };

function reduce(cart: Cart, action: Action): Cart {
  switch (action.type) {
    case 'add':
      return { ...cart, [action.item]: (cart[action.item] ?? 0) + action.qty };
    case 'remove': {
      const next = { ...cart };
      delete next[action.item];
      return next;
    }
    case 'clear':
      return {};
    default: {
      const missed: never = action;
      return missed;
    }
  }
}

const actions: Action[] = [
  { type: 'add', item: 'pen', qty: 2 },
  { type: 'add', item: 'book', qty: 1 },
  { type: 'add', item: 'pen', qty: 3 },
  { type: 'remove', item: 'book' },
];

console.log(actions.reduce(reduce, {}));
console.log(reduce({ pen: 5 }, { type: 'clear' }));`,
      output: `{ pen: 5 }
{}`,
    },
  ],
  questions: [],
};
