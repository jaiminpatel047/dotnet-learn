import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-arrays',
  title: { en: 'Arrays', gu: 'Arrays' },
  summary: { en: 'Keep many values in order and work with them.', gu: 'ઘણી values ક્રમમાં રાખો અને તેમની સાથે કામ કરો.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **array** is an ordered list of values held under one name. Each value has a position called an **index**, starting at `0`.',
        gu: '**Array** એટલે એક નામ નીચે રાખેલી values ની ક્રમવાર યાદી. દરેક value નું એક સ્થાન હોય છે, જેને **index** કહે છે, અને તે `0` થી શરૂ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Fifty students would need fifty variables. One array holds them all, can grow, and can be looped over.',
        gu: 'પચાસ વિદ્યાર્થી માટે પચાસ variables જોઈએ. એક array બધાને રાખે છે, વધી શકે છે અને તેના પર loop ફેરવી શકાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A queue at a ticket window has an order. New people join at the back, and the person at the front is served first.',
        gu: 'Ticket બારી પરની લાઇનનો એક ક્રમ હોય છે. નવા લોકો પાછળ જોડાય છે અને આગળવાળાનો વારો પહેલાં આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Add and remove', gu: 'ઉમેરો અને કાઢો' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'Method' },
        { en: 'What it does', gu: 'શું કરે છે' },
        { en: 'Changes the array?', gu: 'Array બદલાય?' },
      ],
      rows: [
        [{ en: '`push` / `pop`', gu: '`push` / `pop`' }, { en: 'Add or remove at the end.', gu: 'છેડે ઉમેરે કે કાઢે.' }, { en: 'Yes', gu: 'હા' }],
        [{ en: '`unshift` / `shift`', gu: '`unshift` / `shift`' }, { en: 'Add or remove at the start.', gu: 'શરૂઆતમાં ઉમેરે કે કાઢે.' }, { en: 'Yes', gu: 'હા' }],
        [{ en: '`splice`', gu: '`splice`' }, { en: 'Remove or insert in the middle.', gu: 'વચ્ચેથી કાઢે કે ઉમેરે.' }, { en: 'Yes', gu: 'હા' }],
        [{ en: '`slice`', gu: '`slice`' }, { en: 'Copy a part.', gu: 'એક ભાગની નકલ.' }, { en: 'No', gu: 'ના' }],
        [{ en: '`concat`', gu: '`concat`' }, { en: 'Join arrays.', gu: 'Arrays જોડે.' }, { en: 'No', gu: 'ના' }],
        [{ en: '`indexOf` / `includes`', gu: '`indexOf` / `includes`' }, { en: 'Search.', gu: 'શોધે.' }, { en: 'No', gu: 'ના' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'A variable does not hold the array itself, it holds a **reference** to it. Assigning it to another name gives two names for one array.',
        gu: 'Variable માં array પોતે નથી હોતો, તેનો **reference** (સરનામું) હોય છે. બીજા નામને આપો તો એક જ array નાં બે નામ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Reading `list[list.length]` for the last item. It is `undefined`. Use `list.at(-1)`.', gu: 'છેલ્લી item માટે `list[list.length]` વાંચવું. તે `undefined` છે. `list.at(-1)` વાપરો.' },
        { en: 'Confusing `slice` (copy) with `splice` (change).', gu: '`slice` (નકલ) અને `splice` (ફેરફાર) માં ગૂંચવાવું.' },
        { en: 'Comparing arrays with `===`. It checks whether they are the same array, not the same content.', gu: 'Arrays ને `===` થી સરખાવવા. તે એ જ array છે કે નહીં તે તપાસે છે, અંદરની વસ્તુઓ નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Create and read', gu: 'ઉદાહરણ 1: બનાવો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Reading a position that does not exist gives `undefined`, not an error.',
        gu: 'ન હોય તેવું સ્થાન વાંચતાં error નહીં, `undefined` મળે છે.',
      },
    },
    {
      type: 'code',
      code: `const cities = ['Surat', 'Vadodara', 'Bhuj'];

console.log(cities.length);
console.log(cities[0]);
console.log(cities.at(-1));
console.log(cities[10]);

cities[1] = 'Anand';
console.log(cities);`,
      output: `3
Surat
Bhuj
undefined
[ 'Surat', 'Anand', 'Bhuj' ]`,
    },
    { type: 'h', text: { en: 'Example 2: Both ends of the list', gu: 'ઉદાહરણ 2: યાદીના બંને છેડા' } },
    {
      type: 'p',
      text: {
        en: '`pop` and `shift` also return the item they removed.',
        gu: '`pop` અને `shift` કાઢેલી item પાછી પણ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `const queue = ['Ravi', 'Meera'];

queue.push('Kiran');
queue.unshift('Asha');
console.log(queue);

const served = queue.shift();
const left = queue.pop();
console.log(served, left);
console.log(queue);`,
      output: `[ 'Asha', 'Ravi', 'Meera', 'Kiran' ]
Asha Kiran
[ 'Ravi', 'Meera' ]`,
    },
    { type: 'h', text: { en: 'Example 3: splice and slice', gu: 'ઉદાહરણ 3: splice અને slice' } },
    {
      type: 'p',
      text: {
        en: '`splice(start, deleteCount, ...newItems)` edits the array. `slice(start, end)` copies and stops before `end`.',
        gu: '`splice(start, deleteCount, ...newItems)` array માં ફેરફાર કરે છે. `slice(start, end)` નકલ કરે છે અને `end` પહેલાં અટકે છે.',
      },
    },
    {
      type: 'code',
      code: `const letters = ['a', 'b', 'c', 'd', 'e'];

console.log(letters.slice(1, 3));

const removed = letters.splice(1, 2, 'X');
console.log(removed);
console.log(letters);
console.log(letters.indexOf('d'), letters.includes('b'));`,
      output: `[ 'b', 'c' ]
[ 'b', 'c' ]
[ 'a', 'X', 'd', 'e' ]
2 false`,
    },
    { type: 'h', text: { en: 'Example 4: Reference and copy', gu: 'ઉદાહરણ 4: Reference અને નકલ' } },
    {
      type: 'p',
      text: {
        en: '`[...original]` makes a new array with the same items.',
        gu: '`[...original]` એ જ items વાળો નવો array બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `const original = [1, 2, 3];
const sameArray = original;
const copy = [...original];

sameArray.push(4);
copy.push(99);

console.log(original);
console.log(copy);
console.log(original === sameArray, original === copy);`,
      output: `[ 1, 2, 3, 4 ]
[ 1, 2, 3, 99 ]
true false`,
    },
    { type: 'h', text: { en: 'Example 5: A to-do list', gu: 'ઉદાહરણ 5: કામની યાદી' } },
    {
      type: 'p',
      text: {
        en: 'Add tasks, finish one by name and print what remains. `Array.from` builds a new array, here a list of numbered lines.',
        gu: 'કામ ઉમેરો, નામથી એક પૂરું કરો અને બાકીનાં print કરો. `Array.from` નવો array બનાવે છે, અહીં નંબરવાળી lines ની યાદી.',
      },
    },
    {
      type: 'code',
      code: `const tasks = [];

function addTask(title) {
  if (tasks.includes(title)) return;
  tasks.push(title);
}

function finishTask(title) {
  const index = tasks.indexOf(title);
  if (index !== -1) {
    tasks.splice(index, 1);
  }
}

addTask('Buy milk');
addTask('Pay bill');
addTask('Buy milk');
addTask('Call Asha');
finishTask('Pay bill');
finishTask('Not in list');

const lines = Array.from(tasks, (task, i) => \`\${i + 1}. \${task}\`);
console.log(lines.join('\\n'));`,
      output: `1. Buy milk
2. Call Asha`,
    },
    {
      type: 'tip',
      text: {
        en: 'Always check for `-1` before `splice`. `splice(-1, 1)` removes the last item, which is a very quiet bug.',
        gu: '`splice` પહેલાં હંમેશા `-1` તપાસો. `splice(-1, 1)` છેલ્લી item કાઢી નાખે છે, અને આ ભૂલ ચૂપચાપ થાય છે.',
      },
    },
  ],
  questions: [],
};
