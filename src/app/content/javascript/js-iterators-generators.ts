import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-iterators-generators',
  title: { en: 'Iterators and Generators', gu: 'Iterators અને Generators' },
  summary: {
    en: 'Learn how for...of works and how to produce values one at a time.',
    gu: 'for...of કેવી રીતે કામ કરે છે અને values એક પછી એક કેવી રીતે બનાવવી તે શીખો.',
  },
  difficulty: 'Hard',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **iterator** is an object with a `next()` method that returns `{ value, done }`. A **generator** is a special function, written `function*`, that creates an iterator for you. It can pause at `yield` and continue later.',
        gu: '**Iterator** એ `next()` method વાળો object છે જે `{ value, done }` પાછું આપે છે. **Generator** એ `function*` તરીકે લખાતું ખાસ function છે, જે તમારા માટે iterator બનાવે છે. તે `yield` પર અટકી શકે છે અને પછીથી આગળ ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes you do not want to build the whole list first: it may be huge, or even endless. With a generator each value is made only when it is asked for. This is called **lazy** work.',
        gu: 'ક્યારેક આખી list પહેલાં બનાવવી નથી હોતી: તે બહુ મોટી કે અનંત પણ હોય. Generator માં દરેક value માગવામાં આવે ત્યારે જ બને છે. તેને **lazy** કામ કહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A token machine at a clinic does not print all tokens in the morning. It prints the next one only when you press the button, and it remembers the last number.',
        gu: 'દવાખાનાનું token machine સવારે બધા token છાપી નાખતું નથી. Button દબાવો ત્યારે જ આગળનો token છાપે છે, અને છેલ્લો નંબર યાદ રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'An object is **iterable** if it has a method named `Symbol.iterator` that returns an iterator.', gu: 'જે object પાસે iterator પાછું આપતી `Symbol.iterator` નામની method હોય તે **iterable** કહેવાય.' },
        { en: '`for...of`, spread `...` and destructuring call that method and keep calling `next()` until `done` is `true`.', gu: '`for...of`, spread `...` અને destructuring તે method call કરે છે અને `done` `true` થાય ત્યાં સુધી `next()` call કરતા રહે છે.' },
        { en: 'Arrays, strings, `Map` and `Set` are already iterable. Plain objects are not.', gu: 'Arrays, strings, `Map` અને `Set` પહેલેથી iterable છે. સાદા objects નથી.' },
      ],
    },
    { type: 'h', text: { en: 'When to use', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use a generator for large or endless sequences, for walking through tree-like data, and to make your own class work with `for...of`. For a small ready list, an array is simpler.',
        gu: 'મોટી કે અનંત sequences માટે, tree જેવા data માં ફરવા માટે, અને પોતાની class ને `for...of` સાથે ચલાવવા generator વાપરો. નાની તૈયાર list માટે array સરળ છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Spreading an endless generator, like `[...numbers()]`. It never finishes and runs out of memory.', gu: '`[...numbers()]` જેમ અનંત generator ને spread કરવું. તે કદી પૂરું થતું નથી અને memory ખૂટી જાય છે.' },
        { en: 'Using one generator object twice. After it is done, it stays empty.', gu: 'એક જ generator object બે વાર વાપરવો. પૂરો થયા પછી તે ખાલી જ રહે છે.' },
        { en: 'Expecting the body to run when you call the function. It starts only at the first `next()`.', gu: 'Function call કરતાં જ body ચાલશે એમ માનવું. તે પહેલા `next()` પર જ શરૂ થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Calling next by hand', gu: 'ઉદાહરણ 1: જાતે next call કરવું' } },
    {
      type: 'p',
      text: {
        en: 'This is what `for...of` does behind the scenes.',
        gu: 'પડદા પાછળ `for...of` આ જ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `const colors = ['red', 'green'];
const iterator = colors[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());`,
      output: `{ value: 'red', done: false }
{ value: 'green', done: false }
{ value: undefined, done: true }`,
    },
    { type: 'h', text: { en: 'Example 2: A first generator', gu: 'ઉદાહરણ 2: પહેલો generator' } },
    {
      type: 'p',
      text: {
        en: 'Watch the messages: the function runs only up to the next `yield` each time.',
        gu: 'Messages જુઓ: function દરેક વખતે આગળના `yield` સુધી જ ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `function* steps() {
  console.log('boil water');
  yield 1;
  console.log('add tea');
  yield 2;
  console.log('serve');
}

const tea = steps();
console.log('nothing has run yet');
console.log(tea.next().value);
console.log(tea.next().value);
console.log(tea.next().done);`,
      output: `nothing has run yet
boil water
1
add tea
2
serve
true`,
    },
    { type: 'h', text: { en: 'Example 3: An endless token machine', gu: 'ઉદાહરણ 3: અનંત token machine' } },
    {
      type: 'p',
      text: {
        en: 'An endless loop is safe here, because the generator pauses at every `yield`.',
        gu: 'અહીં અનંત loop સલામત છે, કારણ કે generator દરેક `yield` પર અટકે છે.',
      },
    },
    {
      type: 'code',
      code: `function* tokens() {
  let number = 1;
  while (true) {
    yield \`T-\${number++}\`;
  }
}

const machine = tokens();
console.log(machine.next().value);
console.log(machine.next().value);

for (const token of machine) {
  console.log(token);
  if (token === 'T-4') break;
}`,
      output: `T-1
T-2
T-3
T-4`,
    },
    { type: 'h', text: { en: 'Example 4: Making your class iterable', gu: 'ઉદાહરણ 4: પોતાની class ને iterable બનાવવી' } },
    {
      type: 'p',
      text: {
        en: 'A method written `*[Symbol.iterator]()` lets `for...of` and spread work on your object.',
        gu: '`*[Symbol.iterator]()` તરીકે લખેલી method થી તમારા object પર `for...of` અને spread કામ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `class Playlist {
  constructor() {
    this.songs = [];
  }

  add(song) {
    this.songs.push(song);
    return this;
  }

  *[Symbol.iterator]() {
    yield* this.songs;
  }
}

const list = new Playlist().add('Song A').add('Song B');

for (const song of list) {
  console.log(song);
}

console.log([...list]);
const [first] = list;
console.log(first);`,
      output: `Song A
Song B
[ 'Song A', 'Song B' ]
Song A`,
    },
    {
      type: 'p',
      text: {
        en: '`yield*` hands out all values of another iterable, one by one.',
        gu: '`yield*` બીજા iterable ની બધી values એક પછી એક આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A lazy pipeline with pages', gu: 'ઉદાહરણ 5: Pages વાળી lazy pipeline' } },
    {
      type: 'p',
      text: {
        en: 'We read students page by page and stop as soon as we have enough. Pages that are not needed are never read.',
        gu: 'આપણે વિદ્યાર્થીઓ page પ્રમાણે વાંચીએ છીએ અને પૂરતા મળતાં જ અટકીએ છીએ. જરૂર ન હોય તે pages કદી વંચાતા નથી.',
      },
    },
    {
      type: 'code',
      code: `const pages = [['Asha', 'Ravi'], ['Meera', 'Amit'], ['Kiran', 'Anu']];

function* students() {
  for (let i = 0; i < pages.length; i++) {
    console.log(\`reading page \${i + 1}\`);
    yield* pages[i];
  }
}

function* startingWith(source, letter) {
  for (const name of source) {
    if (name.startsWith(letter)) yield name;
  }
}

let found = 0;
for (const name of startingWith(students(), 'A')) {
  console.log(\`found \${name}\`);
  if (++found === 2) break;
}`,
      output: `reading page 1
found Asha
reading page 2
found Amit`,
    },
    {
      type: 'tip',
      text: {
        en: 'For data that arrives over time, such as network pages, JavaScript also has `async function*` with `for await...of`.',
        gu: 'Network pages જેવા સમય જતાં આવતા data માટે JavaScript માં `async function*` અને `for await...of` પણ છે.',
      },
    },
  ],
  questions: [],
};
