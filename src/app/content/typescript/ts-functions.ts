import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-functions',
  title: { en: 'Typing functions', gu: 'Functions ને type આપવા' },
  summary: {
    en: 'Give parameters and return values types, including optional, default, rest and callback parameters.',
    gu: 'Parameters અને return values ને type આપો, જેમાં optional, default, rest અને callback parameters પણ આવે.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Typing a function means saying what goes **in** (the parameters) and what comes **out** (the return type). The form is `function name(a: Type): ReturnType`.',
        gu: 'Function ને type આપવો એટલે કહેવું કે અંદર શું **જાય** છે (parameters) અને બહાર શું **આવે** છે (return type). તેનું રૂપ છે `function name(a: Type): ReturnType`.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'TypeScript cannot guess a parameter from nothing. With types, every caller is checked: the wrong kind of argument, too few or too many arguments, and misuse of the result are all reported.',
        gu: 'TypeScript કંઈ વગર parameter નો અંદાજ કરી શકતું નથી. Types હોય તો દરેક call તપાસાય છે: ખોટા પ્રકારનો argument, ઓછા કે વધારે arguments, અને પરિણામનો ખોટો ઉપયોગ, બધું પકડાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A juice machine has a clear promise: put in fruit, get juice. The parameter types are the slot that accepts only fruit, and the return type is the glass you are sure to get.',
        gu: 'Juice machine નું વચન સ્પષ્ટ છે: ફળ નાખો, juice લો. Parameter types એ ફક્ત ફળ સ્વીકારતું ખાનું છે, અને return type એ તમને ચોક્કસ મળવાનો glass છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Form', gu: 'રૂપ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`b?: string`', gu: '`b?: string`' }, { en: 'Optional. Inside the function it may be `undefined`.', gu: 'મરજિયાત. Function ની અંદર તે `undefined` હોઈ શકે.' }],
        [{ en: '`b = 10`', gu: '`b = 10`' }, { en: 'Default value, used when nothing is passed.', gu: 'Default value, કંઈ ન અપાય ત્યારે વપરાય.' }],
        [{ en: '`...rest: number[]`', gu: '`...rest: number[]`' }, { en: 'Any number of extra arguments as an array.', gu: 'ગમે તેટલા વધારાના arguments, array તરીકે.' }],
        [{ en: '`: void`', gu: '`: void`' }, { en: 'Returns nothing useful.', gu: 'કંઈ ઉપયોગી પાછું આપતું નથી.' }],
        [{ en: '`: never`', gu: '`: never`' }, { en: 'Never returns, for example it always throws.', gu: 'કદી પાછું આવતું નથી, જેમ કે હંમેશા throw કરે.' }],
        [{ en: '`(x: number) => string`', gu: '`(x: number) => string`' }, { en: 'The type of a function itself.', gu: 'Function નો પોતાનો type.' }],
      ],
    },
    { type: 'h', text: { en: 'When to write types', gu: 'Types ક્યારે લખવા' } },
    {
      type: 'p',
      text: {
        en: 'Always type the parameters. The return type can be inferred, but writing it on important functions makes mistakes appear inside the function, not far away in the caller.',
        gu: 'Parameters ને હંમેશા type આપો. Return type નો અંદાજ થઈ શકે છે, પણ મહત્વના functions પર તે લખવાથી ભૂલ દૂર caller માં નહીં, function ની અંદર જ દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Putting an optional parameter before a required one. Optional parameters come last.', gu: 'ફરજિયાત parameter પહેલાં optional parameter મૂકવો. Optional parameters છેલ્લે આવે.' },
        { en: 'Forgetting to `return` on one path. With a declared return type, `tsc` reports it.', gu: 'કોઈ એક રસ્તે `return` કરવાનું ભૂલવું. Return type લખ્યો હોય તો `tsc` તે બતાવે છે.' },
        { en: 'Typing a callback as `Function`. It accepts any call, so write the real signature.', gu: 'Callback નો type `Function` લખવો. તે કોઈ પણ call સ્વીકારે છે, એટલે સાચી signature લખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Parameters and return type', gu: 'ઉદાહરણ 1: Parameters અને return type' } },
    {
      type: 'p',
      text: {
        en: 'The number and type of arguments are both checked.',
        gu: 'Arguments ની સંખ્યા અને type બંને તપાસાય છે.',
      },
    },
    {
      type: 'code',
      code: `function area(width: number, height: number): number {
  return width * height;
}

console.log(area(6, 4));

// area(6);
// error TS2554: Expected 2 arguments, but got 1.`,
      output: `24`,
    },
    { type: 'h', text: { en: 'Example 2: Optional and default values', gu: 'ઉદાહરણ 2: Optional અને default values' } },
    {
      type: 'p',
      text: {
        en: '`quantity` has a default, so its type is inferred as `number`. `note` may be left out.',
        gu: '`quantity` ને default value છે, એટલે તેનો type `number` સમજાય છે. `note` છોડી શકાય.',
      },
    },
    {
      type: 'code',
      code: `function order(item: string, quantity = 1, note?: string): string {
  const base = \`\${quantity} x \${item}\`;
  return note ? \`\${base} (\${note})\` : base;
}

console.log(order('Dosa'));
console.log(order('Idli', 3));
console.log(order('Tea', 2, 'less sugar'));`,
      output: `1 x Dosa
3 x Idli
2 x Tea (less sugar)`,
    },
    { type: 'h', text: { en: 'Example 3: Rest parameters and void', gu: 'ઉદાહરણ 3: Rest parameters અને void' } },
    {
      type: 'p',
      text: {
        en: '`...scores` collects all remaining arguments into one array.',
        gu: '`...scores` બાકીના બધા arguments એક array માં ભેગા કરે છે.',
      },
    },
    {
      type: 'code',
      code: `function report(player: string, ...scores: number[]): void {
  const total = scores.reduce((sum, score) => sum + score, 0);
  console.log(\`\${player}: \${scores.length} matches, \${total} runs\`);
}

report('Jay', 34, 12, 50);
report('Om');`,
      output: `Jay: 3 matches, 96 runs
Om: 0 matches, 0 runs`,
    },
    { type: 'h', text: { en: 'Example 4: A function as a parameter', gu: 'ઉદાહરણ 4: Parameter તરીકે function' } },
    {
      type: 'p',
      text: {
        en: 'A **callback** is a function you pass to another function. Giving its type a name keeps the code readable. The arrow functions below need no parameter types, because TypeScript takes them from `Discount`.',
        gu: '**Callback** એટલે બીજા function ને અપાતું function. તેના type ને નામ આપવાથી code વાંચવો સહેલો રહે છે. નીચેના arrow functions માં parameter types લખવા પડતા નથી, કારણ કે TypeScript તે `Discount` પરથી લે છે.',
      },
    },
    {
      type: 'code',
      code: `type Discount = (amount: number) => number;

const festival: Discount = (amount) => amount * 0.8;
const flat: Discount = (amount) => amount - 50;

function checkout(amount: number, discount: Discount): number {
  return discount(amount);
}

console.log(checkout(500, festival));
console.log(checkout(500, flat));
console.log(checkout(500, (amount) => amount));`,
      output: `400
450
500`,
    },
    { type: 'h', text: { en: 'Example 5: Overloads', gu: 'ઉદાહરણ 5: Overloads' } },
    {
      type: 'p',
      text: {
        en: '**Overloads** describe a function that returns a different type for a different input. The first two lines are what callers see. The third is the real body.',
        gu: '**Overloads** એવા function નું વર્ણન કરે છે જે અલગ input માટે અલગ type પાછો આપે છે. પહેલી બે lines caller ને દેખાય છે. ત્રીજી સાચો body છે.',
      },
    },
    {
      type: 'code',
      code: `function double(value: number): number;
function double(value: string): string;
function double(value: number | string): number | string {
  if (typeof value === 'number') {
    return value * 2;
  }
  return value + value;
}

const marks = double(21);
const cheer = double('go ');

console.log(marks.toFixed(1));
console.log(cheer.trim());`,
      output: `42.0
go go`,
    },
    {
      type: 'tip',
      text: {
        en: 'If a function needs more than three parameters, pass one object with named properties. Calls become much clearer.',
        gu: 'Function ને ત્રણથી વધુ parameters જોઈએ તો નામવાળી properties વાળો એક object આપો. Calls ઘણા સ્પષ્ટ બને છે.',
      },
    },
  ],
  questions: [],
};
