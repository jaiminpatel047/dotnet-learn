import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-types',
  title: { en: 'Data Types and Conversion', gu: 'Data Types અને Conversion' },
  summary: { en: 'Know the kinds of values and how to turn one kind into another.', gu: 'Value ના પ્રકાર અને એક પ્રકારને બીજામાં બદલવાની રીત જાણો.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Every value has a **type**, which decides what you can do with it. In JavaScript the type belongs to the value, not to the variable, so one variable can hold a number now and text later.',
        gu: 'દરેક value ને એક **type** હોય છે, જે નક્કી કરે છે કે તેની સાથે શું થઈ શકે. JavaScript માં type value નો હોય છે, variable નો નહીં, એટલે એક જ variable હમણાં number અને પછી text રાખી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Text from an input box is always a string, even if the user typed digits. `"5" + 5` gives `"55"`, not `10`. Knowing types saves you from such bugs.',
        gu: 'Input box માંથી આવતું લખાણ હંમેશા string હોય છે, user એ અંકો લખ્યા હોય તો પણ. `"5" + 5` થી `10` નહીં, `"55"` મળે છે. Type જાણવાથી આવી ભૂલોથી બચાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A phone number is written with digits, but you never add two phone numbers. It is really text. A price is a number because you do add prices.',
        gu: 'Phone number અંકોથી લખાય છે, પણ બે phone number નો સરવાળો કોઈ કરતું નથી. તે ખરેખર text છે. ભાવ number છે કારણ કે ભાવનો સરવાળો થાય છે.',
      },
    },
    { type: 'h', text: { en: 'The types', gu: 'Types' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Example', gu: 'ઉદાહરણ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'string', gu: 'string' }, { en: '`"hello"`', gu: '`"hello"`' }, { en: 'Text.', gu: 'લખાણ.' }],
        [{ en: 'number', gu: 'number' }, { en: '`42`, `3.5`', gu: '`42`, `3.5`' }, { en: 'Whole and decimal numbers.', gu: 'પૂર્ણ અને દશાંશ સંખ્યા.' }],
        [{ en: 'bigint', gu: 'bigint' }, { en: '`10n`', gu: '`10n`' }, { en: 'Very large whole numbers.', gu: 'ખૂબ મોટી પૂર્ણ સંખ્યા.' }],
        [{ en: 'boolean', gu: 'boolean' }, { en: '`true`', gu: '`true`' }, { en: 'Yes or no.', gu: 'હા કે ના.' }],
        [{ en: 'undefined', gu: 'undefined' }, { en: '`let x;`', gu: '`let x;`' }, { en: 'No value given yet.', gu: 'હજુ value આપી નથી.' }],
        [{ en: 'null', gu: 'null' }, { en: '`null`', gu: '`null`' }, { en: 'Empty on purpose.', gu: 'જાણી જોઈને ખાલી.' }],
        [{ en: 'symbol', gu: 'symbol' }, { en: '`Symbol()`', gu: '`Symbol()`' }, { en: 'A unique key.', gu: 'અનોખી key.' }],
        [{ en: 'object', gu: 'object' }, { en: '`{}`, `[]`', gu: '`{}`, `[]`' }, { en: 'A group of values.', gu: 'Values નો સમૂહ.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'All types except `object` are **primitives**: they cannot be changed, and they are compared by value.',
        gu: '`object` સિવાયના બધા types **primitives** છે: તે બદલી શકાતા નથી, અને value પ્રમાણે સરખાવાય છે.',
      },
    },
    { type: 'h', text: { en: 'Conversion', gu: 'Conversion (type બદલવો)' } },
    {
      type: 'list',
      items: [
        { en: '**Explicit**: you ask for it with `Number()`, `String()` or `Boolean()`.', gu: '**Explicit**: તમે `Number()`, `String()` કે `Boolean()` થી માંગો છો.' },
        { en: '**Implicit** (coercion): JavaScript does it by itself, for example `"5" * 2`.', gu: '**Implicit** (coercion): JavaScript જાતે કરે છે, જેમ કે `"5" * 2`.' },
        { en: '**Falsy** values act as `false`: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Everything else is **truthy**.', gu: '**Falsy** values `false` જેવી વર્તે છે: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. બાકી બધું **truthy** છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Trusting `typeof null`. It says `"object"`, which is an old bug in the language.', gu: '`typeof null` પર ભરોસો કરવો. તે `"object"` કહે છે, જે ભાષાની જૂની ભૂલ છે.' },
        { en: 'Checking `value === NaN`. It is always `false`. Use `Number.isNaN(value)`.', gu: '`value === NaN` થી તપાસવું. તે હંમેશા `false` છે. `Number.isNaN(value)` વાપરો.' },
        { en: 'Expecting exact decimals. Numbers are stored in binary, so `0.1 + 0.2` is slightly off.', gu: 'દશાંશ સંખ્યા બિલકુલ ચોક્કસ હશે એમ માનવું. Numbers binary માં સચવાય છે, એટલે `0.1 + 0.2` માં નાનો ફરક આવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Ask with typeof', gu: 'ઉદાહરણ 1: typeof થી પૂછો' } },
    {
      type: 'p',
      text: {
        en: '`typeof` returns the name of the type as a string.',
        gu: '`typeof` type નું નામ string તરીકે આપે છે.',
      },
    },
    {
      type: 'code',
      code: `console.log(typeof 'Surat');
console.log(typeof 42);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof { a: 1 });
console.log(typeof [1, 2], Array.isArray([1, 2]));`,
      output: `string
number
boolean
undefined
object
object
object true`,
    },
    { type: 'h', text: { en: 'Example 2: String to number and back', gu: 'ઉદાહરણ 2: String થી number અને પાછું' } },
    {
      type: 'p',
      text: {
        en: '`Number()` needs the whole text to be a number. `parseInt()` reads digits from the start and stops at the first other character.',
        gu: '`Number()` ને આખું લખાણ સંખ્યા હોવું જોઈએ. `parseInt()` શરૂઆતથી અંકો વાંચે છે અને બીજું અક્ષર આવે ત્યાં અટકે છે.',
      },
    },
    {
      type: 'code',
      code: `console.log(Number('25') + 5);
console.log(Number('25px'));
console.log(parseInt('25px', 10));
console.log(parseFloat('3.75 kg'));
console.log(Number(''), Number(true), Number(null), Number(undefined));
console.log(String(100) + 1);`,
      output: `30
NaN
25
3.75
0 1 0 NaN
1001`,
    },
    { type: 'h', text: { en: 'Example 3: When JavaScript converts by itself', gu: 'ઉદાહરણ 3: JavaScript જાતે બદલે ત્યારે' } },
    {
      type: 'p',
      text: {
        en: 'With `+`, a string on either side means joining text. The other maths operators turn strings into numbers.',
        gu: '`+` માં કોઈ પણ બાજુ string હોય તો લખાણ જોડાય છે. ગણિતના બીજા operators string ને number બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `console.log('5' + 2);
console.log('5' - 2);
console.log('5' * '2');
console.log(1 + 2 + '3');
console.log('1' + 2 + 3);
console.log('abc' * 2);`,
      output: `52
3
10
33
123
NaN`,
    },
    { type: 'h', text: { en: 'Example 4: Truthy, falsy and decimals', gu: 'ઉદાહરણ 4: Truthy, falsy અને દશાંશ' } },
    {
      type: 'p',
      text: {
        en: 'Notice that the string `"0"` and an empty array are truthy.',
        gu: 'ધ્યાન આપો કે string `"0"` અને ખાલી array truthy છે.',
      },
    },
    {
      type: 'code',
      code: `console.log(Boolean(0), Boolean(''), Boolean(null));
console.log(Boolean('0'), Boolean(' '), Boolean([]));

const sum = 0.1 + 0.2;
console.log(sum);
console.log(Number(sum.toFixed(2)));`,
      output: `false false false
true true true
0.30000000000000004
0.3`,
    },
    { type: 'h', text: { en: 'Example 5: Check a form value', gu: 'ઉદાહરણ 5: Form ની value તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic check: the age arrives as text, so we trim it, convert it and reject anything that is not a whole number from 1 to 120.',
        gu: 'એક વાસ્તવિક તપાસ: ઉંમર text તરીકે આવે છે, એટલે તેને trim કરી, number બનાવી, 1 થી 120 ની પૂર્ણ સંખ્યા ન હોય તો નકારીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `const inputs = ['21', ' 35 ', '', 'abc', '2.5', '200'];

for (const input of inputs) {
  const text = input.trim();
  const age = Number(text);
  const valid = text !== '' && Number.isInteger(age) && age >= 1 && age <= 120;

  console.log(\`"\${input}" -> \${valid ? 'age ' + age : 'invalid'}\`);
}`,
      output: `"21" -> age 21
" 35 " -> age 35
"" -> invalid
"abc" -> invalid
"2.5" -> invalid
"200" -> invalid`,
    },
    {
      type: 'p',
      text: {
        en: 'The `text !== ""` check is needed because `Number("")` is `0`, not `NaN`.',
        gu: '`text !== ""` ની તપાસ જરૂરી છે કારણ કે `Number("")` `NaN` નહીં, `0` આપે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Convert at the edge of your program, as soon as input arrives. Inside the program, keep numbers as numbers.',
        gu: 'Input આવે કે તરત, program ના દરવાજે જ convert કરો. Program ની અંદર number ને number જ રાખો.',
      },
    },
  ],
  questions: [],
};
