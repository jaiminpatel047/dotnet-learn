import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-destructuring-spread',
  title: { en: 'Destructuring, Spread and Rest', gu: 'Destructuring, Spread અને Rest' },
  summary: { en: 'Unpack, copy and collect values with very little code.', gu: 'બહુ થોડા કોડથી values છૂટી પાડો, નકલ કરો અને ભેગી કરો.' },
  difficulty: 'Medium',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: '**Destructuring** takes values out of an array or object into variables.', gu: '**Destructuring** array કે object માંથી values કાઢી variables માં મૂકે છે.' },
        { en: '**Spread** (`...`) opens up an array or object into its parts.', gu: '**Spread** (`...`) array કે object ને તેના ભાગોમાં ખોલે છે.' },
        { en: '**Rest** (also `...`) gathers the remaining parts into one array or object.', gu: '**Rest** (તે પણ `...`) બાકીના ભાગોને એક array કે object માં ભેગા કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'They remove repeated lines such as `const name = user.name;` and make it easy to build an updated copy without changing the original. Angular and React code uses them everywhere.',
        gu: 'તે `const name = user.name;` જેવી વારંવારની lines ઘટાડે છે અને મૂળને બદલ્યા વગર સુધારેલી નકલ બનાવવી સહેલી કરે છે. Angular અને React ના કોડમાં તે બધે વપરાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Unpacking a shopping bag: you take out the milk and bread by name (destructuring), and everything else stays together in the bag (rest). Tipping two bags into one is spread.',
        gu: 'ખરીદીની થેલી ખાલી કરવી: દૂધ અને bread નામથી કાઢો (destructuring), બાકી બધું થેલીમાં સાથે રહે (rest). બે થેલીનો સામાન એકમાં ઠાલવવો એ spread.',
      },
    },
    { type: 'h', text: { en: 'Spread or rest?', gu: 'Spread કે rest?' } },
    {
      type: 'table',
      head: [
        { en: 'Where `...` appears', gu: '`...` ક્યાં લખાયું છે' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'In a new array, object or function call', gu: 'નવા array, object કે function call માં' }, { en: 'Spread: open it up.', gu: 'Spread: ખોલો.' }],
        [{ en: 'In a pattern on the left of `=`', gu: '`=` ની ડાબી બાજુની pattern માં' }, { en: 'Rest: collect the others.', gu: 'Rest: બાકીનું ભેગું કરો.' }],
        [{ en: 'In a parameter list', gu: 'Parameter list માં' }, { en: 'Rest: collect the arguments.', gu: 'Rest: arguments ભેગા કરો.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Arrays are matched by **position** with `[ ]`. Objects are matched by **property name** with `{ }`. A default value is used when the part is `undefined`.',
        gu: 'Arrays `[ ]` થી **સ્થાન** પ્રમાણે મેળવાય છે. Objects `{ }` થી **property ના નામ** પ્રમાણે. જે ભાગ `undefined` હોય ત્યાં default value વપરાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking spread makes a deep copy. Nested objects are still shared.', gu: 'Spread deep copy બનાવે છે એમ માનવું. અંદરના objects હજુ પણ સહિયારા રહે છે.' },
        { en: 'Putting a rest element before other names. It must be last.', gu: 'Rest ને બીજાં નામોની પહેલાં મૂકવું. તે છેલ્લે જ હોવું જોઈએ.' },
        { en: 'Destructuring `null` or `undefined`, which throws. Give a fallback such as `?? {}`.', gu: '`null` કે `undefined` ને destructure કરવું, જેથી error આવે છે. `?? {}` જેવો વિકલ્પ આપો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Array destructuring', gu: 'ઉદાહરણ 1: Array destructuring' } },
    {
      type: 'p',
      text: {
        en: 'You can skip a position with an empty comma and swap two variables in one line.',
        gu: 'ખાલી comma થી સ્થાન છોડી શકાય અને એક line માં બે variables અદલબદલ કરી શકાય.',
      },
    },
    {
      type: 'code',
      code: `const winners = ['Asha', 'Ravi', 'Meera'];
const [gold, , bronze] = winners;
console.log(gold, bronze);

let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b);`,
      output: `Asha Meera
2 1`,
    },
    { type: 'h', text: { en: 'Example 2: Object destructuring', gu: 'ઉદાહરણ 2: Object destructuring' } },
    {
      type: 'p',
      text: {
        en: '`city: town` means "read `city`, call the variable `town`".',
        gu: '`city: town` એટલે "`city` વાંચો અને variable નું નામ `town` રાખો".',
      },
    },
    {
      type: 'code',
      code: `const user = { name: 'Kiran', city: 'Morbi', address: { pin: '000000' } };

const { name, city: town, role = 'student', address: { pin } } = user;

console.log(name, town, role, pin);`,
      output: `Kiran Morbi student 000000`,
    },
    { type: 'h', text: { en: 'Example 3: Spread to copy and join', gu: 'ઉદાહરણ 3: Spread થી નકલ અને જોડાણ' } },
    {
      type: 'p',
      text: {
        en: 'In objects, a later property wins over an earlier one with the same name.',
        gu: 'Object માં સરખા નામ વાળી પછીની property પહેલાંની property ની જગ્યા લે છે.',
      },
    },
    {
      type: 'code',
      code: `const veg = ['potato', 'onion'];
const fruit = ['mango'];
console.log([...veg, ...fruit, 'ginger']);

const defaults = { theme: 'light', size: 14 };
const chosen = { size: 18 };
console.log({ ...defaults, ...chosen });

console.log(Math.max(...[4, 19, 7]));`,
      output: `[ 'potato', 'onion', 'mango', 'ginger' ]
{ theme: 'light', size: 18 }
19`,
    },
    { type: 'h', text: { en: 'Example 4: Rest', gu: 'ઉદાહરણ 4: Rest' } },
    {
      type: 'p',
      text: {
        en: 'Rest collects what is left. It is a neat way to remove a property from a copy, for example a password before showing a user.',
        gu: 'Rest બાકી રહેલું ભેગું કરે છે. નકલમાંથી property કાઢવાની આ સરસ રીત છે, જેમ કે user બતાવતાં પહેલાં password.',
      },
    },
    {
      type: 'code',
      code: `const [first, ...others] = [10, 20, 30];
console.log(first, others);

const account = { id: 7, email: 'asha@example.com', password: '<hidden>' };
const { password, ...safe } = account;
console.log(safe);

function total(label, ...numbers) {
  const sum = numbers.reduce((s, n) => s + n, 0);
  return \`\${label}: \${sum}\`;
}
console.log(total('Total', 5, 10, 15));`,
      output: `10 [ 20, 30 ]
{ id: 7, email: 'asha@example.com' }
Total: 30`,
    },
    { type: 'h', text: { en: 'Example 5: Update a cart without changing it', gu: 'ઉદાહરણ 5: Cart બદલ્યા વગર update કરો' } },
    {
      type: 'p',
      text: {
        en: 'Return a new cart and a new object for the changed item only. Parameters are destructured right in the function header.',
        gu: 'નવો cart આપો, અને ફક્ત બદલાયેલી item માટે નવો object. Parameters ને function ના header માં જ destructure કર્યા છે.',
      },
    },
    {
      type: 'code',
      code: `const cart = [
  { id: 1, name: 'Pen', qty: 2 },
  { id: 2, name: 'Book', qty: 1 },
];

const changeQty = (items, id, qty) =>
  items.map(item => (item.id === id ? { ...item, qty } : item));

const describe = ({ name, qty }) => \`\${name} x \${qty}\`;

const updated = changeQty(cart, 2, 5);

console.log(cart.map(describe));
console.log(updated.map(describe));
console.log(updated[0] === cart[0], updated[1] === cart[1]);`,
      output: `[ 'Pen x 2', 'Book x 1' ]
[ 'Pen x 2', 'Book x 5' ]
true false`,
    },
    {
      type: 'tip',
      text: {
        en: 'If a destructuring line needs a second look to understand, split it into two simple lines.',
        gu: 'Destructuring ની line સમજવા બે વાર વાંચવી પડે તો તેને બે સાદી lines માં વહેંચો.',
      },
    },
  ],
  questions: [],
};
