import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-unions-literals',
  title: { en: 'Union and literal types', gu: 'Union અને literal types' },
  summary: {
    en: 'Allow a value to be one of several types, or one of a few exact values.',
    gu: 'Value ને અનેક types માંથી એક, અથવા થોડી ચોક્કસ values માંથી એક રહેવા દો.',
  },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **union type** says "this **or** that", written with `|`, as in `number | string`. A **literal type** is one exact value used as a type, such as `"left"` or `5`. Join literals with `|` and you get a short list of allowed values.',
        gu: '**Union type** કહે છે "આ **અથવા** તે", જે `|` થી લખાય છે, જેમ કે `number | string`. **Literal type** એટલે type તરીકે વપરાતી એક ચોક્કસ value, જેમ કે `"left"` અથવા `5`. Literals ને `|` થી જોડો એટલે માન્ય values ની નાની યાદી બને.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Real data is not always one type: a roll number may arrive as a number or as text. And a `string` is often too wide. A size should be `"small"` or `"large"`, not `"smal"`.',
        gu: 'સાચો data હંમેશા એક type નો હોતો નથી: roll number number તરીકે પણ આવે અને text તરીકે પણ. અને `string` ઘણી વાર વધારે પહોળો હોય છે. Size `"small"` અથવા `"large"` હોવી જોઈએ, `"smal"` નહીં.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A shop accepts cash **or** UPI: that is a union. A lift has buttons only for floors 0, 1, 2 and 3: those are literal values. You cannot press a floor that has no button.',
        gu: 'દુકાન cash **અથવા** UPI સ્વીકારે છે: આ union છે. Lift માં ફક્ત 0, 1, 2 અને 3 માળના button છે: આ literal values છે. જે માળનું button નથી તે દબાવી શકાય નહીં.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'With a union, you may use only what **all** the members share.', gu: 'Union માં તમે ફક્ત તે જ વાપરી શકો જે **બધા** members માં સામાન્ય હોય.' },
        { en: 'To use something that belongs to one member, check the value first. This is called **narrowing**.', gu: 'કોઈ એક member ની વસ્તુ વાપરવા પહેલાં value તપાસો. તેને **narrowing** કહે છે.' },
        { en: '`let` widens a value to `string`. `const`, or `as const`, keeps the exact literal.', gu: '`let` value ને પહોળો `string` type આપે છે. `const` અથવા `as const` ચોક્કસ literal જાળવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use literal unions for statuses, sizes, roles and directions. Use `| null` when "no value" is a real possibility, such as a search that finds nothing.',
        gu: 'Status, size, role અને દિશા માટે literal unions વાપરો. "કોઈ value નથી" ખરેખર શક્ય હોય ત્યારે `| null` વાપરો, જેમ કે search માં કંઈ ન મળે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Calling a string method on `number | string` without checking the type first.', gu: 'Type તપાસ્યા વગર `number | string` પર string method call કરવી.' },
        { en: 'Forgetting parentheses: `string | number[]` is different from `(string | number)[]`.', gu: 'કૌંસ ભૂલવા: `string | number[]` અને `(string | number)[]` અલગ છે.' },
        { en: 'Passing a `let` variable where a literal is expected. Its type is the wider `string`.', gu: 'Literal જોઈતો હોય ત્યાં `let` variable આપવો. તેનો type પહોળો `string` હોય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Number or text', gu: 'ઉદાહરણ 1: Number અથવા text' } },
    {
      type: 'p',
      text: {
        en: 'The function accepts both kinds, but nothing else.',
        gu: 'Function બંને પ્રકાર સ્વીકારે છે, પણ બીજું કંઈ નહીં.',
      },
    },
    {
      type: 'code',
      code: `function showRoll(roll: number | string): void {
  console.log(\`Roll number: \${roll}\`);
}

showRoll(12);
showRoll('B-07');

// showRoll(true);
// error TS2345: Argument of type 'boolean' is not assignable to parameter of type 'string | number'.`,
      output: `Roll number: 12
Roll number: B-07`,
    },
    { type: 'h', text: { en: 'Example 2: Only listed values', gu: 'ઉદાહરણ 2: ફક્ત યાદીમાંની values' } },
    {
      type: 'p',
      text: {
        en: 'A spelling mistake becomes a compile error instead of a silent bug.',
        gu: 'Spelling ની ભૂલ છૂપી bug બનવાને બદલે compile error બને છે.',
      },
    },
    {
      type: 'code',
      code: `type Size = 'small' | 'medium' | 'large';

function price(size: Size): number {
  if (size === 'small') return 40;
  if (size === 'medium') return 60;
  return 80;
}

console.log(price('small'), price('large'));

// price('huge');
// error TS2345: Argument of type '"huge"' is not assignable to parameter of type 'Size'.`,
      output: `40 80`,
    },
    { type: 'h', text: { en: 'Example 3: A value that may be missing', gu: 'ઉદાહરણ 3: Value ન પણ હોય' } },
    {
      type: 'p',
      text: {
        en: '`find` returns `undefined` when nothing matches, so the type says so and we must handle it.',
        gu: 'કંઈ ન મળે ત્યારે `find` `undefined` આપે છે, એટલે type પણ તે કહે છે અને આપણે તે સંભાળવું પડે.',
      },
    },
    {
      type: 'code',
      code: `const students = ['Asha', 'Bhavik', 'Charmi'];

function search(start: string): string | undefined {
  return students.find((student) => student.startsWith(start));
}

const found = search('Bh');
const missing = search('Z');

console.log(found?.toUpperCase());
console.log(missing ?? 'Not found');`,
      output: `BHAVIK
Not found`,
    },
    { type: 'h', text: { en: 'Example 4: Keep literals with as const', gu: 'ઉદાહરણ 4: as const થી literals જાળવો' } },
    {
      type: 'p',
      text: {
        en: '`as const` makes the array readonly and remembers each exact value. `(typeof ROLES)[number]` means "the type of any item of `ROLES`", so the list is written only once.',
        gu: '`as const` array ને readonly બનાવે છે અને દરેક ચોક્કસ value યાદ રાખે છે. `(typeof ROLES)[number]` એટલે "`ROLES` ની કોઈ પણ item નો type", એટલે યાદી એક જ વાર લખવી પડે.',
      },
    },
    {
      type: 'code',
      code: `const ROLES = ['admin', 'teacher', 'student'] as const;

type Role = (typeof ROLES)[number];

function welcome(role: Role): void {
  console.log(\`Welcome, \${role}\`);
}

for (const role of ROLES) {
  welcome(role);
}`,
      output: `Welcome, admin
Welcome, teacher
Welcome, student`,
    },
    { type: 'h', text: { en: 'Example 5: Delivery tracking', gu: 'ઉદાહરણ 5: Delivery tracking' } },
    {
      type: 'p',
      text: {
        en: '`Record<Status, string>` means an object with one text for **every** status. If you add a status and forget its message, the compiler tells you.',
        gu: '`Record<Status, string>` એટલે **દરેક** status માટે એક text વાળો object. નવો status ઉમેરીને તેનો message ભૂલો તો compiler તમને કહે છે.',
      },
    },
    {
      type: 'code',
      code: `type Status = 'placed' | 'packed' | 'delivered';

const messages: Record<Status, string> = {
  placed: 'We got your order',
  packed: 'Your order is packed',
  delivered: 'Enjoy your order',
};

const next: Record<Status, Status | null> = {
  placed: 'packed',
  packed: 'delivered',
  delivered: null,
};

let current: Status | null = 'placed';

while (current !== null) {
  console.log(\`\${current}: \${messages[current]}\`);
  current = next[current];
}`,
      output: `placed: We got your order
packed: Your order is packed
delivered: Enjoy your order`,
    },
    {
      type: 'tip',
      text: {
        en: 'A literal union is often a lighter choice than an `enum`: it adds no JavaScript code.',
        gu: 'Literal union ઘણી વાર `enum` કરતાં હળવો વિકલ્પ છે: તે કોઈ JavaScript code ઉમેરતું નથી.',
      },
    },
  ],
  questions: [],
};
