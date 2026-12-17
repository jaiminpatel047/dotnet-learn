import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-operators',
  title: { en: 'Operators, == and ===', gu: 'Operators, == અને ===' },
  summary: { en: 'Calculate, compare and combine values, and learn why === is safer.', gu: 'Values ની ગણતરી, સરખામણી અને જોડાણ કરો, અને === કેમ વધુ સલામત છે તે શીખો.' },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **operator** is a symbol that does something with values, such as `+`, `>` or `&&`. A piece of code that produces a value is called an **expression**.',
        gu: '**Operator** એટલે values સાથે કંઈક કરતું ચિહ્ન, જેમ કે `+`, `>` કે `&&`. Value આપતા કોડના ટુકડાને **expression** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Totals, discounts, age limits and login checks are all built from operators.',
        gu: 'કુલ રકમ, discount, ઉંમરની મર્યાદા અને login તપાસ, બધું operators થી બને છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A ticket checker compares. A relaxed one accepts a photocopy because it "says the same thing" (`==`). A strict one wants the real ticket: same kind and same value (`===`).',
        gu: 'Ticket checker સરખામણી કરે છે. ઢીલો checker photocopy પણ ચલાવે, કારણ કે "લખાણ તો એ જ છે" (`==`). કડક checker અસલ ticket માંગે: પ્રકાર પણ એ જ અને value પણ એ જ (`===`).',
      },
    },
    { type: 'h', text: { en: 'The main groups', gu: 'મુખ્ય પ્રકારો' } },
    {
      type: 'table',
      head: [
        { en: 'Group', gu: 'પ્રકાર' },
        { en: 'Operators', gu: 'Operators' },
      ],
      rows: [
        [{ en: 'Maths', gu: 'ગણિત' }, { en: '`+ - * / % **`', gu: '`+ - * / % **`' }],
        [{ en: 'Assignment', gu: 'Assignment' }, { en: '`= += -= *= /= ??=`', gu: '`= += -= *= /= ??=`' }],
        [{ en: 'Comparison', gu: 'સરખામણી' }, { en: '`=== !== > < >= <=`', gu: '`=== !== > < >= <=`' }],
        [{ en: 'Logic', gu: 'Logic' }, { en: '`&& || !`', gu: '`&& || !`' }],
        [{ en: 'Missing values', gu: 'ખૂટતી values' }, { en: '`??` and `?.`', gu: '`??` અને `?.`' }],
        [{ en: 'Ternary', gu: 'Ternary' }, { en: '`condition ? a : b`', gu: '`condition ? a : b`' }],
      ],
    },
    { type: 'h', text: { en: '== and ===', gu: '== અને ===' } },
    {
      type: 'list',
      items: [
        { en: '`===` (strict equality) is `true` only when type and value both match.', gu: '`===` (strict equality) type અને value બંને મળે ત્યારે જ `true` છે.' },
        { en: '`==` (loose equality) first **converts** the values, following rules that are hard to remember.', gu: '`==` (loose equality) પહેલાં values ને **બદલે** છે, અને તેના નિયમો યાદ રાખવા અઘરા છે.' },
        { en: 'Objects and arrays are equal only if they are the **same** object, not merely alike.', gu: 'Objects અને arrays **એ જ** object હોય તો જ સરખા ગણાય, ફક્ત દેખાવે સરખા હોય તે ન ચાલે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Use `===` and `!==`. One common exception: `value == null` is `true` for both `null` and `undefined`.',
        gu: '`===` અને `!==` વાપરો. એક જાણીતો અપવાદ: `value == null` એ `null` અને `undefined` બંને માટે `true` છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `=` when you mean `===` inside an `if`. It assigns instead of comparing.', gu: '`if` માં `===` ની જગ્યાએ `=` લખવું. તે સરખાવવાને બદલે assign કરે છે.' },
        { en: 'Using `||` for a default when `0` or `""` are valid values. Use `??`.', gu: '`0` કે `""` સાચી value હોય ત્યાં default માટે `||` વાપરવું. `??` વાપરો.' },
        { en: 'Writing `10 < x < 20`. Write `x > 10 && x < 20`.', gu: '`10 < x < 20` લખવું. `x > 10 && x < 20` લખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Maths operators', gu: 'ઉદાહરણ 1: ગણિતના operators' } },
    {
      type: 'p',
      text: {
        en: '`%` gives the remainder and `**` means "to the power of".',
        gu: '`%` શેષ આપે છે અને `**` એટલે ઘાત.',
      },
    },
    {
      type: 'code',
      code: `console.log(17 + 5, 17 - 5, 17 * 5);
console.log(17 / 5);
console.log(Math.floor(17 / 5), 17 % 5);
console.log(2 ** 10);

let count = 10;
count += 5;
count++;
console.log(count);`,
      output: `22 12 85
3.4
3 2
1024
16`,
    },
    { type: 'h', text: { en: 'Example 2: Loose and strict equality', gu: 'ઉદાહરણ 2: Loose અને strict સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Read each line and guess the answer before you look at the output.',
        gu: 'Output જોતાં પહેલાં દરેક line નો જવાબ ધારો.',
      },
    },
    {
      type: 'code',
      code: `console.log(5 == '5', 5 === '5');
console.log(0 == '', 0 === '');
console.log(1 == true, 1 === true);
console.log(null == undefined, null === undefined);
console.log(null == 0);
console.log(NaN === NaN);
console.log([1] === [1]);`,
      output: `true false
true false
true false
true false
false
false
false`,
    },
    { type: 'h', text: { en: 'Example 3: Logic operators', gu: 'ઉદાહરણ 3: Logic operators' } },
    {
      type: 'p',
      text: {
        en: '`&&` needs both sides, `||` needs one side, and `!` flips the answer. `&&` and `||` stop as soon as the answer is known. This is called **short-circuiting**.',
        gu: '`&&` ને બંને બાજુ જોઈએ, `||` ને એક બાજુ, અને `!` જવાબ ઊલટાવે છે. જવાબ નક્કી થતાં જ `&&` અને `||` અટકી જાય છે. તેને **short-circuiting** કહે છે.',
      },
    },
    {
      type: 'code',
      code: `const age = 20;
const hasId = false;

console.log(age >= 18 && hasId);
console.log(age >= 18 || hasId);
console.log(!hasId);
console.log('' || 'Guest');
console.log('Asha' && 'Welcome');`,
      output: `false
true
true
Guest
Welcome`,
    },
    {
      type: 'p',
      text: {
        en: 'The last two lines show that `||` and `&&` return one of the values, not always `true` or `false`.',
        gu: 'છેલ્લી બે lines બતાવે છે કે `||` અને `&&` હંમેશા `true` કે `false` નહીં, બેમાંથી એક value પાછી આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: ?? and ?.', gu: 'ઉદાહરણ 4: ?? અને ?.' } },
    {
      type: 'p',
      text: {
        en: '`??` uses the right side only for `null` or `undefined`. `?.` stops safely when the left side is missing.',
        gu: '`??` ફક્ત `null` કે `undefined` હોય ત્યારે જમણી બાજુ વાપરે છે. `?.` ડાબી બાજુ ન હોય તો સલામત રીતે અટકે છે.',
      },
    },
    {
      type: 'code',
      code: `const settings = { volume: 0, theme: null };

console.log(settings.volume || 50);
console.log(settings.volume ?? 50);
console.log(settings.theme ?? 'light');

const user = { name: 'Kiran' };
console.log(user.address?.city);
console.log(user.address?.city ?? 'No city');`,
      output: `50
0
light
undefined
No city`,
    },
    { type: 'h', text: { en: 'Example 5: Ticket price', gu: 'ઉદાહરણ 5: Ticket નો ભાવ' } },
    {
      type: 'p',
      text: {
        en: 'Combine comparison, logic and the ternary operator to decide a price.',
        gu: 'ભાવ નક્કી કરવા સરખામણી, logic અને ternary operator ભેગા વાપરો.',
      },
    },
    {
      type: 'code',
      code: `const visitors = [
  { name: 'Meera', age: 9, isMember: false },
  { name: 'Ravi', age: 30, isMember: true },
  { name: 'Dada', age: 68, isMember: false },
];

for (const { name, age, isMember } of visitors) {
  const concession = age < 12 || age >= 60;
  let price = concession ? 100 : 200;

  if (isMember && !concession) {
    price -= 50;
  }

  console.log(\`\${name}: \${price}\`);
}`,
      output: `Meera: 100
Ravi: 150
Dada: 100`,
    },
  ],
  questions: [],
};
