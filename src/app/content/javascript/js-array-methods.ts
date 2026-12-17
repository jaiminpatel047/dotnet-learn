import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-array-methods',
  title: { en: 'map, filter, reduce and sort', gu: 'map, filter, reduce અને sort' },
  summary: { en: 'Transform, select, total and order data without writing loops by hand.', gu: 'હાથે loop લખ્યા વગર data બદલો, પસંદ કરો, સરવાળો કરો અને ગોઠવો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'These are array methods that take a **callback** function. The method does the looping, and your function says what to do with each item.',
        gu: 'આ array ની એવી methods છે જે **callback** function લે છે. Loop method ફેરવે છે, અને દરેક item સાથે શું કરવું તે તમારું function કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The code says **what** you want ("prices of items in stock") instead of **how** to walk through the list. That is shorter and has fewer counter bugs.',
        gu: 'List પર **કેવી રીતે** ફરવું તેના બદલે તમારે **શું** જોઈએ છે ("stock માં હોય તે items ના ભાવ") તે કોડ કહે છે. કોડ ટૂંકો થાય છે અને counter ની ભૂલો ઘટે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a kitchen: peeling every potato is `map`, throwing away the bad ones is `filter`, and cooking them all into one dish is `reduce`.',
        gu: 'રસોડામાં: દરેક બટાટું છોલવું એ `map`, ખરાબ બટાટાં કાઢી નાખવાં એ `filter`, અને બધાંમાંથી એક શાક બનાવવું એ `reduce`.',
      },
    },
    { type: 'h', text: { en: 'The methods', gu: 'Methods' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'Method' },
        { en: 'Returns', gu: 'શું આપે છે' },
      ],
      rows: [
        [{ en: '`map`', gu: '`map`' }, { en: 'A new array of the same length.', gu: 'એટલી જ લંબાઈનો નવો array.' }],
        [{ en: '`filter`', gu: '`filter`' }, { en: 'A new array with the items that passed.', gu: 'પાસ થયેલી items વાળો નવો array.' }],
        [{ en: '`reduce`', gu: '`reduce`' }, { en: 'One value built from all items.', gu: 'બધી items માંથી બનેલી એક value.' }],
        [{ en: '`find`', gu: '`find`' }, { en: 'The first matching item, or `undefined`.', gu: 'પહેલી મળતી item, નહીં તો `undefined`.' }],
        [{ en: '`some` / `every`', gu: '`some` / `every`' }, { en: '`true` or `false`.', gu: '`true` કે `false`.' }],
        [{ en: '`forEach`', gu: '`forEach`' }, { en: 'Nothing. It only runs your code.', gu: 'કંઈ નહીં. ફક્ત તમારો કોડ ચલાવે છે.' }],
        [{ en: '`sort` / `toSorted`', gu: '`sort` / `toSorted`' }, { en: '`sort` changes the array, `toSorted` returns a sorted copy.', gu: '`sort` array ને જ બદલે છે, `toSorted` ગોઠવેલી નકલ આપે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'The compare function', gu: 'Compare function' } },
    {
      type: 'p',
      text: {
        en: 'For `sort`, your function receives two items `a` and `b`. A negative result puts `a` first, a positive result puts `b` first, and `0` keeps their order.',
        gu: '`sort` માં તમારા function ને બે items `a` અને `b` મળે છે. Negative જવાબ `a` ને પહેલાં મૂકે, positive જવાબ `b` ને પહેલાં, અને `0` તેમનો ક્રમ જાળવે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Sorting numbers without a compare function. They are then sorted as text.', gu: 'Compare function વગર numbers ગોઠવવા. ત્યારે તે લખાણ તરીકે ગોઠવાય છે.' },
        { en: 'Forgetting the starting value of `reduce`. An empty array then throws an error.', gu: '`reduce` ની શરૂઆતની value ભૂલવી. ત્યારે ખાલી array પર error આવે છે.' },
        { en: 'Using `map` only to loop, and ignoring its result. Use `for...of` or `forEach`.', gu: 'ફક્ત loop ફેરવવા `map` વાપરવું અને પરિણામ અવગણવું. `for...of` કે `forEach` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: map', gu: 'ઉદાહરણ 1: map' } },
    {
      type: 'p',
      text: {
        en: 'Every item is turned into something new. The original array is unchanged.',
        gu: 'દરેક item માંથી કંઈક નવું બને છે. મૂળ array બદલાતો નથી.',
      },
    },
    {
      type: 'code',
      code: `const prices = [100, 250, 40];

const withTax = prices.map(price => price * 1.18);
const labels = prices.map((price, i) => \`#\${i + 1}: Rs. \${price}\`);

console.log(withTax);
console.log(labels);
console.log(prices);`,
      output: `[ 118, 295, 47.199999999999996 ]
[ '#1: Rs. 100', '#2: Rs. 250', '#3: Rs. 40' ]
[ 100, 250, 40 ]`,
    },
    { type: 'h', text: { en: 'Example 2: filter, find, some and every', gu: 'ઉદાહરણ 2: filter, find, some અને every' } },
    {
      type: 'p',
      text: {
        en: 'The callback answers a yes or no question about each item.',
        gu: 'Callback દરેક item વિશે હા કે ના નો જવાબ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `const marks = [82, 28, 95, 33, 67];

console.log(marks.filter(m => m >= 35));
console.log(marks.find(m => m < 35));
console.log(marks.find(m => m > 100));
console.log(marks.some(m => m > 90));
console.log(marks.every(m => m >= 35));`,
      output: `[ 82, 95, 67 ]
28
undefined
true
false`,
    },
    { type: 'h', text: { en: 'Example 3: reduce', gu: 'ઉદાહરણ 3: reduce' } },
    {
      type: 'p',
      text: {
        en: 'The first argument of the callback is the **accumulator**, the result so far. The second argument of `reduce` is where it starts.',
        gu: 'Callback નું પહેલું argument **accumulator** છે, એટલે અત્યાર સુધીનું પરિણામ. `reduce` નું બીજું argument તેની શરૂઆતની value છે.',
      },
    },
    {
      type: 'code',
      code: `const amounts = [50, 20, 30];

const total = amounts.reduce((sum, value) => sum + value, 0);
const biggest = amounts.reduce((max, value) => Math.max(max, value), 0);

const votes = ['yes', 'no', 'yes', 'yes'];
const count = votes.reduce((result, vote) => {
  result[vote] = (result[vote] ?? 0) + 1;
  return result;
}, {});

console.log(total, biggest);
console.log(count);`,
      output: `100 50
{ yes: 3, no: 1 }`,
    },
    { type: 'h', text: { en: 'Example 4: sort', gu: 'ઉદાહરણ 4: sort' } },
    {
      type: 'p',
      text: {
        en: 'See how sorting without a compare function puts `100` before `25`.',
        gu: 'જુઓ કે compare function વગર ગોઠવતાં `100` `25` ની પહેલાં આવે છે.',
      },
    },
    {
      type: 'code',
      code: `const numbers = [25, 100, 3];

console.log(numbers.toSorted());
console.log(numbers.toSorted((a, b) => a - b));
console.log(numbers.toSorted((a, b) => b - a));
console.log(numbers);

const names = ['Ravi', 'asha', 'Meera'];
names.sort((a, b) => a.localeCompare(b));
console.log(names);`,
      output: `[ 100, 25, 3 ]
[ 3, 25, 100 ]
[ 100, 25, 3 ]
[ 25, 100, 3 ]
[ 'asha', 'Meera', 'Ravi' ]`,
    },
    { type: 'h', text: { en: 'Example 5: Chain them on real data', gu: 'ઉદાહરણ 5: સાચા data પર જોડીને વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'Take paid orders, sort them by amount, format each one and add up the money.',
        gu: 'ચૂકવાયેલા orders લો, રકમ પ્રમાણે ગોઠવો, દરેકને format કરો અને કુલ રકમ શોધો.',
      },
    },
    {
      type: 'code',
      code: `const orders = [
  { id: 1, customer: 'Asha', amount: 450, paid: true },
  { id: 2, customer: 'Ravi', amount: 900, paid: false },
  { id: 3, customer: 'Meera', amount: 700, paid: true },
  { id: 4, customer: 'Kiran', amount: 150, paid: true },
];

const paid = orders.filter(order => order.paid);

const report = paid
  .toSorted((a, b) => b.amount - a.amount)
  .map(order => \`\${order.customer} paid \${order.amount}\`);

const received = paid.reduce((sum, order) => sum + order.amount, 0);

console.log(report);
console.log('Received:', received);`,
      output: `[ 'Meera paid 700', 'Asha paid 450', 'Kiran paid 150' ]
Received: 1300`,
    },
    {
      type: 'tip',
      text: {
        en: 'If a `reduce` becomes hard to read, a plain `for...of` loop is a perfectly good choice.',
        gu: '`reduce` વાંચવું અઘરું થાય તો સાદી `for...of` loop પણ એકદમ સારો વિકલ્પ છે.',
      },
    },
  ],
  questions: [],
};
