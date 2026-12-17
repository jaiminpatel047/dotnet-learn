import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-objects',
  title: { en: 'Objects', gu: 'Objects' },
  summary: { en: 'Group related values under named keys.', gu: 'સંબંધિત values ને નામવાળી keys નીચે ભેગી કરો.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **object** is a collection of **properties**. Each property is a key and a value. A property that holds a function is called a **method**.',
        gu: '**Object** એટલે **properties** નો સંગ્રહ. દરેક property એક key અને એક value છે. જે property માં function હોય તેને **method** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A student has a name, a roll number and marks. Keeping them together is clearer than three separate variables, and you can pass them around as one thing.',
        gu: 'વિદ્યાર્થીને નામ, roll number અને ગુણ હોય છે. ત્રણ અલગ variables કરતાં તેમને સાથે રાખવું સ્પષ્ટ છે, અને એક વસ્તુ તરીકે આપ-લે કરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An identity card: each label ("Name", "Date of birth") has its value next to it. You look things up by the label, not by position.',
        gu: 'ઓળખપત્ર: દરેક લેબલ ("નામ", "જન્મ તારીખ") ની સામે તેની value હોય છે. તમે સ્થાનથી નહીં, લેબલથી માહિતી શોધો છો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Task', gu: 'કામ' },
        { en: 'Code', gu: 'કોડ' },
      ],
      rows: [
        [{ en: 'Read or write by a fixed name', gu: 'નક્કી નામથી વાંચો કે લખો' }, { en: '`user.name`', gu: '`user.name`' }],
        [{ en: 'Name held in a variable', gu: 'નામ variable માં હોય' }, { en: '`user[key]`', gu: '`user[key]`' }],
        [{ en: 'Does the property exist?', gu: 'Property છે કે નહીં?' }, { en: '`Object.hasOwn(user, "name")`', gu: '`Object.hasOwn(user, "name")`' }],
        [{ en: 'Remove a property', gu: 'Property કાઢો' }, { en: '`delete user.name`', gu: '`delete user.name`' }],
        [{ en: 'List keys, values, pairs', gu: 'Keys, values, જોડીઓ' }, { en: '`Object.keys`, `Object.values`, `Object.entries`', gu: '`Object.keys`, `Object.values`, `Object.entries`' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Like arrays, objects are held by **reference**. Copying the variable does not copy the object.',
        gu: 'Arrays ની જેમ objects પણ **reference** થી રખાય છે. Variable ની નકલ કરવાથી object ની નકલ થતી નથી.',
      },
    },
    { type: 'h', text: { en: 'When to use', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use an object for one thing with known property names. Use an array for a list of things. For a lookup table with keys added at run time, a `Map` is often better.',
        gu: 'જાણીતી property વાળી એક વસ્તુ માટે object વાપરો. વસ્તુઓની યાદી માટે array. Program ચાલતાં keys ઉમેરાતી હોય તેવા lookup table માટે ઘણી વાર `Map` વધુ સારું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `user.key` when `key` is a variable. You need `user[key]`.', gu: '`key` variable હોય ત્યારે `user.key` લખવું. `user[key]` જોઈએ.' },
        { en: 'Reading a property of `undefined`, which throws. Use `?.` when a part may be missing.', gu: '`undefined` ની property વાંચવી, જેથી error આવે છે. કોઈ ભાગ ન હોય તેવું બને તો `?.` વાપરો.' },
        { en: 'Believing `Object.freeze` protects nested objects. It freezes only the first level.', gu: '`Object.freeze` અંદરના objects ને પણ બચાવે છે એમ માનવું. તે ફક્ત પહેલું સ્તર સ્થિર કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Create, read and change', gu: 'ઉદાહરણ 1: બનાવો, વાંચો અને બદલો' } },
    {
      type: 'p',
      text: {
        en: 'Properties can be added or removed at any time.',
        gu: 'Properties કોઈ પણ સમયે ઉમેરી કે કાઢી શકાય.',
      },
    },
    {
      type: 'code',
      code: `const book = { title: 'Panchatantra', pages: 200 };

console.log(book.title);
book.pages = 220;
book.language = 'Gujarati';
console.log(book);

delete book.language;
console.log(Object.hasOwn(book, 'language'), book.price);`,
      output: `Panchatantra
{ title: 'Panchatantra', pages: 220, language: 'Gujarati' }
false undefined`,
    },
    { type: 'h', text: { en: 'Example 2: Keys from variables and methods', gu: 'ઉદાહરણ 2: Variable થી key અને methods' } },
    {
      type: 'p',
      text: {
        en: 'Inside a normal method, `this` means the object before the dot.',
        gu: 'સામાન્ય method ની અંદર `this` એટલે dot ની પહેલાંનો object.',
      },
    },
    {
      type: 'code',
      code: `const field = 'city';
const person = {
  name: 'Asha',
  [field]: 'Navsari',
  introduce() {
    return \`\${this.name} from \${this.city}\`;
  },
};

console.log(person[field]);
console.log(person.introduce());`,
      output: `Navsari
Asha from Navsari`,
    },
    { type: 'h', text: { en: 'Example 3: Walk through an object', gu: 'ઉદાહરણ 3: આખા object પર ફરો' } },
    {
      type: 'p',
      text: {
        en: '`Object.entries` gives pairs, which are easy to loop over.',
        gu: '`Object.entries` જોડીઓ આપે છે, જેના પર loop ફેરવવી સહેલી છે.',
      },
    },
    {
      type: 'code',
      code: `const stock = { rice: 12, oil: 0, sugar: 7 };

console.log(Object.keys(stock));
console.log(Object.values(stock));

for (const [item, qty] of Object.entries(stock)) {
  console.log(\`\${item}: \${qty > 0 ? qty : 'out of stock'}\`);
}`,
      output: `[ 'rice', 'oil', 'sugar' ]
[ 12, 0, 7 ]
rice: 12
oil: out of stock
sugar: 7`,
    },
    { type: 'h', text: { en: 'Example 4: Reference, copy and freeze', gu: 'ઉદાહરણ 4: Reference, નકલ અને freeze' } },
    {
      type: 'p',
      text: {
        en: '`structuredClone` makes a **deep copy**, so nested objects are copied too.',
        gu: '`structuredClone` **deep copy** બનાવે છે, એટલે અંદરના objects ની પણ નકલ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `const home = { owner: 'Ravi', address: { city: 'Surat' } };

const alias = home;
const clone = structuredClone(home);

alias.owner = 'Meera';
clone.address.city = 'Bhavnagar';

console.log(home);
console.log(clone);

Object.freeze(home);
home.address.city = 'Jamnagar';
console.log(Object.isFrozen(home), home.address.city);`,
      output: `{ owner: 'Meera', address: { city: 'Surat' } }
{ owner: 'Ravi', address: { city: 'Bhavnagar' } }
true Jamnagar`,
    },
    { type: 'h', text: { en: 'Example 5: A list of objects', gu: 'ઉદાહરણ 5: Objects ની યાદી' } },
    {
      type: 'p',
      text: {
        en: 'Real data often looks like this. We group employees by department.',
        gu: 'સાચો data ઘણી વાર આવો દેખાય છે. આપણે કર્મચારીઓને department પ્રમાણે ગોઠવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `const employees = [
  { name: 'Asha', dept: 'Sales' },
  { name: 'Ravi', dept: 'IT' },
  { name: 'Meera', dept: 'Sales' },
  { name: 'Kiran' },
];

const byDept = {};

for (const employee of employees) {
  const dept = employee.dept ?? 'Unassigned';
  byDept[dept] ??= [];
  byDept[dept].push(employee.name);
}

console.log(byDept);
console.log(byDept.HR?.length ?? 0);`,
      output: `{ Sales: [ 'Asha', 'Meera' ], IT: [ 'Ravi' ], Unassigned: [ 'Kiran' ] }
0`,
    },
    {
      type: 'tip',
      text: {
        en: 'When the key and the variable have the same name, write it once: `{ name, age }` means `{ name: name, age: age }`.',
        gu: 'Key અને variable નું નામ સરખું હોય તો એક વાર લખો: `{ name, age }` એટલે `{ name: name, age: age }`.',
      },
    },
  ],
  questions: [],
};
