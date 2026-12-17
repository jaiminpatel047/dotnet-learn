import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-variables',
  title: { en: 'Variables: let, const, var', gu: 'Variables: let, const, var' },
  summary: { en: 'Give values a name and know which keyword to use.', gu: 'Value ને નામ આપો અને કયો keyword વાપરવો તે જાણો.' },
  difficulty: 'Easy',
  minutes: 12,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **variable** is a name that points to a value. You create it once and then use the name instead of writing the value again.',
        gu: '**Variable** એટલે value તરફ ઇશારો કરતું નામ. તેને એક વાર બનાવો અને પછી value ફરી લખવાને બદલે નામ વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Programs work with values that change: a score, a cart total, the logged in user. A clear name such as `totalMarks` also explains what a number means.',
        gu: 'Programs બદલાતી values સાથે કામ કરે છે: score, cart નો કુલ, login થયેલો user. `totalMarks` જેવું સ્પષ્ટ નામ એ પણ સમજાવે છે કે સંખ્યા શેની છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A variable is like a labelled jar. With `let` you may empty the jar and fill it with something else. With `const` the label is glued to one jar for good, although you can still rearrange what is inside that jar.',
        gu: 'Variable નામપટ્ટી વાળી બરણી જેવું છે. `let` માં તમે બરણી ખાલી કરી બીજું ભરી શકો. `const` માં નામપટ્ટી એક જ બરણી પર કાયમ ચોંટેલી રહે છે, છતાં બરણીની અંદરની વસ્તુઓ ગોઠવી શકાય.',
      },
    },
    { type: 'h', text: { en: 'The three keywords', gu: 'ત્રણ keywords' } },
    {
      type: 'table',
      head: [
        { en: 'Keyword', gu: 'Keyword' },
        { en: 'Assign again?', gu: 'ફરી assign થાય?' },
        { en: 'Lives inside', gu: 'ક્યાં સુધી જીવે' },
        { en: 'Use it?', gu: 'વાપરવું?' },
      ],
      rows: [
        [{ en: '`const`', gu: '`const`' }, { en: 'No', gu: 'ના' }, { en: 'The block `{ }`', gu: 'Block `{ }`' }, { en: 'First choice', gu: 'પહેલી પસંદ' }],
        [{ en: '`let`', gu: '`let`' }, { en: 'Yes', gu: 'હા' }, { en: 'The block `{ }`', gu: 'Block `{ }`' }, { en: 'When the value changes', gu: 'Value બદલાય ત્યારે' }],
        [{ en: '`var`', gu: '`var`' }, { en: 'Yes', gu: 'હા' }, { en: 'The whole function', gu: 'આખું function' }, { en: 'Only in old code', gu: 'ફક્ત જૂના કોડમાં' }],
      ],
    },
    { type: 'h', text: { en: 'Naming rules', gu: 'નામ રાખવાના નિયમો' } },
    {
      type: 'list',
      items: [
        { en: 'Letters, digits, `_` and `$` are allowed. A name cannot start with a digit.', gu: 'અક્ષરો, અંકો, `_` અને `$` ચાલે. નામ અંકથી શરૂ ન થઈ શકે.' },
        { en: 'Names are case sensitive: `age` and `Age` are different.', gu: 'નામમાં capital-small નો ફરક છે: `age` અને `Age` અલગ છે.' },
        { en: 'Keywords such as `class` or `return` cannot be names.', gu: '`class` કે `return` જેવા keywords નામ તરીકે ન ચાલે.' },
        { en: 'The usual style is **camelCase**: `firstName`, `totalPrice`.', gu: 'સામાન્ય રીત **camelCase** છે: `firstName`, `totalPrice`.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking `const` makes an object unchangeable. It only blocks assigning the name again.', gu: '`const` object ને ન બદલાય તેવો બનાવે છે એમ માનવું. તે ફક્ત નામને ફરી assign થતું રોકે છે.' },
        { en: 'Forgetting the keyword, as in `total = 5`. In modules this is an error. In old scripts it silently creates a global variable.', gu: 'Keyword ભૂલી જવો, જેમ કે `total = 5`. Modules માં આ error છે. જૂની scripts માં તે ચૂપચાપ global variable બનાવે છે.' },
        { en: 'Declaring the same `let` name twice in one block. This is a `SyntaxError`.', gu: 'એક જ block માં સરખું `let` નામ બે વાર જાહેર કરવું. આ `SyntaxError` છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: let and const', gu: 'ઉદાહરણ 1: let અને const' } },
    {
      type: 'p',
      text: {
        en: 'The score changes, so it uses `let`. The player name does not, so it uses `const`.',
        gu: 'Score બદલાય છે એટલે `let`. ખેલાડીનું નામ બદલાતું નથી એટલે `const`.',
      },
    },
    {
      type: 'code',
      code: `const player = 'Ravi';
let score = 0;

score = 10;
score = score + 5;

console.log(player, score);`,
      output: `Ravi 15`,
    },
    { type: 'h', text: { en: 'Example 2: const cannot be assigned again', gu: 'ઉદાહરણ 2: const ફરી assign ન થાય' } },
    {
      type: 'p',
      text: {
        en: 'We use `try` and `catch` so that the program prints the error instead of stopping.',
        gu: 'Program અટકી ન જાય અને error print થાય તે માટે `try` અને `catch` વાપર્યા છે.',
      },
    },
    {
      type: 'code',
      code: `const country = 'India';

try {
  country = 'Nepal';
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}

console.log(country);`,
      output: `TypeError
Assignment to constant variable.
India`,
    },
    { type: 'h', text: { en: 'Example 3: const with an array and an object', gu: 'ઉદાહરણ 3: Array અને object સાથે const' } },
    {
      type: 'p',
      text: {
        en: 'The name keeps pointing to the same array and object, but their contents can change.',
        gu: 'નામ એ જ array અને object તરફ રહે છે, પણ તેમની અંદરની વસ્તુઓ બદલી શકાય છે.',
      },
    },
    {
      type: 'code',
      code: `const colours = ['red', 'green'];
colours.push('blue');
console.log(colours);

const student = { name: 'Asha', age: 20 };
student.age = 21;
console.log(student);`,
      output: `[ 'red', 'green', 'blue' ]
{ name: 'Asha', age: 21 }`,
    },
    { type: 'h', text: { en: 'Example 4: Block scope, and why var surprises', gu: 'ઉદાહરણ 4: Block scope, અને var કેમ ચોંકાવે છે' } },
    {
      type: 'p',
      text: {
        en: '`let` stays inside the `{ }` where it was made. `var` leaks out of the block.',
        gu: '`let` જે `{ }` માં બન્યું તેની અંદર જ રહે છે. `var` block ની બહાર નીકળી જાય છે.',
      },
    },
    {
      type: 'code',
      code: `if (true) {
  let insideLet = 'let';
  var insideVar = 'var';
  console.log('In block:', insideLet, insideVar);
}

console.log('Outside:', insideVar);
console.log('Outside:', typeof insideLet);`,
      output: `In block: let var
Outside: var
Outside: undefined`,
    },
    {
      type: 'p',
      text: {
        en: '`typeof` gives `undefined` for a name that does not exist here, so it does not throw.',
        gu: 'અહીં ન હોય તેવા નામ માટે `typeof` `undefined` આપે છે, એટલે error આવતી નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Cart total', gu: 'ઉદાહરણ 5: Cart નો કુલ' } },
    {
      type: 'p',
      text: {
        en: 'Fixed values such as the tax rate are `const`. Only the running total is `let`.',
        gu: 'Tax rate જેવી નક્કી values `const` છે. ફક્ત વધતો જતો કુલ `let` છે.',
      },
    },
    {
      type: 'code',
      code: `const TAX_PERCENT = 5;
const prices = [120, 80, 200];

let subtotal = 0;
for (const price of prices) {
  subtotal += price;
}

const tax = (subtotal * TAX_PERCENT) / 100;
const total = subtotal + tax;

console.log(\`Subtotal: \${subtotal}\`);
console.log(\`Tax: \${tax}\`);
console.log(\`Total: \${total}\`);`,
      output: `Subtotal: 400
Tax: 20
Total: 420`,
    },
    {
      type: 'tip',
      text: {
        en: 'Write `const` first. Change it to `let` only when you really need to assign again.',
        gu: 'પહેલાં `const` લખો. ફરી assign કરવાની ખરેખર જરૂર પડે ત્યારે જ `let` કરો.',
      },
    },
  ],
  questions: [],
};
