import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-scope-closures',
  title: { en: 'Scope, Hoisting and Closures', gu: 'Scope, Hoisting અને Closures' },
  summary: { en: 'Understand where a name can be seen and how a function remembers it.', gu: 'નામ ક્યાં દેખાય અને function તેને કેવી રીતે યાદ રાખે છે તે સમજો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: '**Scope** is the part of the code where a name can be used.', gu: '**Scope** એટલે કોડનો એ ભાગ જ્યાં નામ વાપરી શકાય.' },
        { en: '**Hoisting** means declarations are set up before the code starts running line by line.', gu: '**Hoisting** એટલે કોડ line પ્રમાણે ચાલવા માંડે તે પહેલાં declarations તૈયાર થઈ જાય છે.' },
        { en: 'A **closure** is a function together with the variables around it, which it keeps even after the outer function has finished.', gu: '**Closure** એટલે function અને તેની આસપાસના variables, જે બહારનું function પૂરું થયા પછી પણ તે સાચવી રાખે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Scope stops names in one part of a program from clashing with another. Closures let you keep private data, for example a counter that nobody else can change. Event handlers and timers depend on them.',
        gu: 'Scope program ના એક ભાગનાં નામ બીજા સાથે અથડાતાં રોકે છે. Closures થી ખાનગી data રાખી શકાય, જેમ કે એવો counter જેને બીજું કોઈ ન બદલી શકે. Event handlers અને timers તેના પર ટકેલા છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Family members can use things kept in the house, but people outside cannot. A closure is like a child who moves away but keeps a key to that house.',
        gu: 'ઘરની વસ્તુઓ ઘરના લોકો વાપરી શકે, બહારના નહીં. Closure એટલે બહાર રહેવા ગયેલું સંતાન, જેની પાસે એ ઘરની ચાવી હજુ છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Code can look **outward** to find a name: first in its own block, then in the outer function, then in the module or global scope. It cannot look inward.',
        gu: 'નામ શોધવા કોડ **બહારની તરફ** જુએ છે: પહેલાં પોતાના block માં, પછી બહારના function માં, પછી module કે global scope માં. તે અંદર ડોકિયું કરી શકતો નથી.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Declared with', gu: 'શેનાથી declare' },
        { en: 'Using it before its line', gu: 'તેની line પહેલાં વાપરો તો' },
      ],
      rows: [
        [{ en: '`function`', gu: '`function`' }, { en: 'Works.', gu: 'ચાલે છે.' }],
        [{ en: '`var`', gu: '`var`' }, { en: 'Gives `undefined`.', gu: '`undefined` મળે છે.' }],
        [{ en: '`let`, `const`, `class`', gu: '`let`, `const`, `class`' }, { en: 'Throws `ReferenceError`. This gap is the **temporal dead zone**.', gu: '`ReferenceError` આવે છે. આ ગાળાને **temporal dead zone** કહે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `var` in a loop with callbacks. All callbacks share one variable.', gu: 'Callbacks વાળી loop માં `var` વાપરવું. બધા callbacks એક જ variable વહેંચે છે.' },
        { en: 'Thinking a closure stores a copy. It keeps the variable itself, so it sees later changes.', gu: 'Closure નકલ સાચવે છે એમ માનવું. તે variable પોતે સાચવે છે, એટલે પછીના ફેરફાર પણ તેને દેખાય છે.' },
        { en: 'Putting everything in the global scope, where any code can overwrite it.', gu: 'બધું global scope માં મૂકવું, જ્યાં કોઈ પણ કોડ તેને બદલી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Inner can see outer', gu: 'ઉદાહરણ 1: અંદરનું બહાર જોઈ શકે' } },
    {
      type: 'p',
      text: {
        en: 'The function can read both names. The outside cannot read the inner one.',
        gu: 'Function બંને નામ વાંચી શકે છે. બહારથી અંદરનું નામ વાંચી શકાતું નથી.',
      },
    },
    {
      type: 'code',
      code: `const city = 'Rajkot';

function show() {
  const area = 'Kalawad Road';
  console.log(area + ', ' + city);
}

show();
console.log(typeof area);`,
      output: `Kalawad Road, Rajkot
undefined`,
    },
    { type: 'h', text: { en: 'Example 2: Hoisting', gu: 'ઉદાહરણ 2: Hoisting' } },
    {
      type: 'p',
      text: {
        en: 'All three names are used above the line where they are declared, with three different results.',
        gu: 'ત્રણેય નામ તેમની declare કરવાની line ની ઉપર વાપર્યાં છે, અને ત્રણ જુદાં પરિણામ મળે છે.',
      },
    },
    {
      type: 'code',
      code: `console.log(sayHello());
console.log(oldStyle);

try {
  console.log(newStyle);
} catch (error) {
  console.log(error.name);
}

function sayHello() {
  return 'Hello';
}
var oldStyle = 'var value';
let newStyle = 'let value';`,
      output: `Hello
undefined
ReferenceError`,
    },
    { type: 'h', text: { en: 'Example 3: A private counter', gu: 'ઉદાહરણ 3: ખાનગી counter' } },
    {
      type: 'p',
      text: {
        en: '`count` lives on after `makeCounter` returns. Each call to `makeCounter` creates a separate one.',
        gu: '`makeCounter` પૂરું થયા પછી પણ `count` જીવતું રહે છે. `makeCounter` ના દરેક call થી નવું અલગ `count` બને છે.',
      },
    },
    {
      type: 'code',
      code: `function makeCounter() {
  let count = 0;
  return () => {
    count++;
    return count;
  };
}

const first = makeCounter();
const second = makeCounter();

console.log(first());
console.log(first());
console.log(first());
console.log(second());`,
      output: `1
2
3
1`,
    },
    { type: 'h', text: { en: 'Example 4: var and let in a loop', gu: 'ઉદાહરણ 4: Loop માં var અને let' } },
    {
      type: 'p',
      text: {
        en: 'We save functions and call them later. With `var` they all see the final value. With `let` every round gets its own variable.',
        gu: 'આપણે functions સાચવી પછીથી call કરીએ છીએ. `var` માં બધાને છેલ્લી value દેખાય છે. `let` માં દરેક ચક્કરને પોતાનો variable મળે છે.',
      },
    },
    {
      type: 'code',
      code: `const withVar = [];
for (var i = 0; i < 3; i++) {
  withVar.push(() => i);
}

const withLet = [];
for (let j = 0; j < 3; j++) {
  withLet.push(() => j);
}

console.log(withVar.map(f => f()));
console.log(withLet.map(f => f()));`,
      output: `[ 3, 3, 3 ]
[ 0, 1, 2 ]`,
    },
    { type: 'h', text: { en: 'Example 5: A wallet with rules', gu: 'ઉદાહરણ 5: નિયમો વાળું wallet' } },
    {
      type: 'p',
      text: {
        en: 'The balance cannot be touched directly. The only way to change it is through the functions we return, and they can check the rules.',
        gu: 'Balance ને સીધું અડી શકાતું નથી. તેને બદલવાનો એક જ રસ્તો આપણે પાછાં આપેલાં functions છે, અને તે નિયમો તપાસી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `function createWallet(opening) {
  let balance = opening;

  return {
    add(amount) {
      if (amount <= 0) return 'Amount must be positive';
      balance += amount;
      return \`Added \${amount}\`;
    },
    spend(amount) {
      if (amount > balance) return 'Not enough money';
      balance -= amount;
      return \`Spent \${amount}\`;
    },
    getBalance: () => balance,
  };
}

const wallet = createWallet(100);
console.log(wallet.add(50));
console.log(wallet.spend(500));
console.log(wallet.spend(30));
console.log(wallet.getBalance());
console.log(wallet.balance);`,
      output: `Added 50
Not enough money
Spent 30
120
undefined`,
    },
    {
      type: 'tip',
      text: {
        en: 'If you can use `let` and `const` and declare names before using them, you will rarely have to think about hoisting.',
        gu: '`let` અને `const` વાપરો અને નામ વાપરતાં પહેલાં declare કરો, તો hoisting ની ચિંતા ભાગ્યે જ કરવી પડશે.',
      },
    },
  ],
  questions: [],
};
