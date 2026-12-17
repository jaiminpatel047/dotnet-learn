import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-strings',
  title: { en: 'Strings', gu: 'Strings (લખાણ)' },
  summary: { en: 'Read, search, cut and format text.', gu: 'લખાણ વાંચો, શોધો, કાપો અને ગોઠવો.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **string** is text: a sequence of characters. Write it with single quotes, double quotes or backticks.',
        gu: '**String** એટલે લખાણ: અક્ષરોની હાર. તેને single quotes, double quotes કે backticks થી લખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Names, emails, messages, URLs and data from forms or servers are all text. Cleaning and checking text is daily work.',
        gu: 'નામ, email, message, URL અને form કે server માંથી આવતો data, બધું લખાણ છે. લખાણ સાફ કરવું અને તપાસવું રોજનું કામ છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A string is like a row of numbered beads on a thread. You can look at any bead or copy a part of the row, but you cannot swap one bead. You make a new row instead.',
        gu: 'String એટલે દોરામાં પરોવેલા નંબરવાળા મણકા. કોઈ પણ મણકો જોઈ શકો કે હારનો ભાગ નકલ કરી શકો, પણ એક મણકો બદલી ન શકો. તેના બદલે નવી હાર બનાવવી પડે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Positions start at `0`. `length` tells how many units the string has.', gu: 'સ્થાન `0` થી શરૂ થાય છે. `length` string માં કેટલા એકમ છે તે કહે છે.' },
        { en: 'Strings are **immutable**: every method returns a new string.', gu: 'Strings **immutable** છે: દરેક method નવી string આપે છે.' },
        { en: 'Backtick strings can hold `${...}` expressions and can span several lines.', gu: 'Backtick વાળી string માં `${...}` expressions મૂકી શકાય અને તે અનેક lines માં લખી શકાય.' },
        { en: 'Some characters, such as many emoji, count as 2 in `length`.', gu: 'ઘણા emoji જેવા કેટલાક અક્ષરો `length` માં 2 ગણાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Useful methods', gu: 'ઉપયોગી methods' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'Method' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`includes`, `startsWith`, `endsWith`', gu: '`includes`, `startsWith`, `endsWith`' }, { en: 'Answer yes or no.', gu: 'હા કે ના કહે છે.' }],
        [{ en: '`indexOf`', gu: '`indexOf`' }, { en: 'Position of a match, or `-1`.', gu: 'મળેલું સ્થાન, નહીં તો `-1`.' }],
        [{ en: '`slice`', gu: '`slice`' }, { en: 'Copy a part.', gu: 'એક ભાગની નકલ.' }],
        [{ en: '`trim`', gu: '`trim`' }, { en: 'Remove spaces at both ends.', gu: 'બંને છેડાની ખાલી જગ્યા કાઢે.' }],
        [{ en: '`split`', gu: '`split`' }, { en: 'Break into an array.', gu: 'Array માં ભાગ પાડે.' }],
        [{ en: '`replace`, `replaceAll`', gu: '`replace`, `replaceAll`' }, { en: 'Swap the first match or every match.', gu: 'પહેલો કે બધા match બદલે.' }],
        [{ en: '`padStart`', gu: '`padStart`' }, { en: 'Fill up to a length.', gu: 'નક્કી લંબાઈ સુધી ભરે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Calling `name.toUpperCase()` and expecting `name` to change. Save the result.', gu: '`name.toUpperCase()` થી `name` બદલાશે એમ માનવું. પરિણામ સાચવવું પડે.' },
        { en: 'Writing `if (text.indexOf("a"))`. A match at position `0` is falsy. Use `includes`.', gu: '`if (text.indexOf("a"))` લખવું. સ્થાન `0` પર મળેલો match falsy છે. `includes` વાપરો.' },
        { en: 'Comparing text without first making the case and spaces the same.', gu: 'Capital-small અને ખાલી જગ્યા સરખી કર્યા વગર લખાણ સરખાવવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Length and positions', gu: 'ઉદાહરણ 1: લંબાઈ અને સ્થાન' } },
    {
      type: 'p',
      text: {
        en: '`at(-1)` reads from the end.',
        gu: '`at(-1)` છેડેથી વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `const word = 'Gujarat';

console.log(word.length);
console.log(word[0]);
console.log(word.at(-1));
console.log(word.slice(0, 3));
console.log(word.slice(-3));`,
      output: `7
G
t
Guj
rat`,
    },
    { type: 'h', text: { en: 'Example 2: Search inside text', gu: 'ઉદાહરણ 2: લખાણમાં શોધો' } },
    {
      type: 'p',
      text: {
        en: 'Searching is case sensitive.',
        gu: 'શોધમાં capital-small નો ફરક ગણાય છે.',
      },
    },
    {
      type: 'code',
      code: `const file = 'report-2026.pdf';

console.log(file.includes('2026'));
console.log(file.startsWith('report'));
console.log(file.endsWith('.PDF'));
console.log(file.indexOf('-'));
console.log(file.indexOf('x'));`,
      output: `true
true
false
6
-1`,
    },
    { type: 'h', text: { en: 'Example 3: Clean and change text', gu: 'ઉદાહરણ 3: લખાણ સાફ કરો અને બદલો' } },
    {
      type: 'p',
      text: {
        en: 'Methods can be chained, one after another. The original stays as it was.',
        gu: 'Methods એક પછી એક જોડી શકાય. મૂળ લખાણ જેમ હતું તેમ રહે છે.',
      },
    },
    {
      type: 'code',
      code: `const raw = '  Hello World, Hello India  ';
const clean = raw.trim();

console.log(clean);
console.log(clean.toUpperCase());
console.log(clean.replace('Hello', 'Hi'));
console.log(clean.replaceAll('Hello', 'Hi'));
console.log(raw.length, clean.length);`,
      output: `Hello World, Hello India
HELLO WORLD, HELLO INDIA
Hi World, Hello India
Hi World, Hi India
28 24`,
    },
    { type: 'h', text: { en: 'Example 4: split, join and padStart', gu: 'ઉદાહરણ 4: split, join અને padStart' } },
    {
      type: 'p',
      text: {
        en: '`split` makes an array, and the array method `join` puts it back into a string.',
        gu: '`split` array બનાવે છે, અને array નું `join` તેને પાછી string બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `const csv = 'mango,banana,apple';
const fruits = csv.split(',');

console.log(fruits);
console.log(fruits.join(' | '));
console.log('2026-12-15'.split('-').reverse().join('/'));
console.log(String(7).padStart(4, '0'));`,
      output: `[ 'mango', 'banana', 'apple' ]
mango | banana | apple
15/12/2026
0007`,
    },
    { type: 'h', text: { en: 'Example 5: Tidy names and hide emails', gu: 'ઉદાહરણ 5: નામ સરખાં કરો અને email છુપાવો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic cleanup of form input: fix the spacing and capital letters, then show only the first letter of the email address.',
        gu: 'Form ના input ની વાસ્તવિક સફાઈ: ખાલી જગ્યા અને capital અક્ષર સુધારો, પછી email નો ફક્ત પહેલો અક્ષર બતાવો.',
      },
    },
    {
      type: 'code',
      code: `function titleCase(text) {
  return text
    .trim()
    .toLowerCase()
    .split(' ')
    .filter(part => part !== '')
    .map(part => part[0].toUpperCase() + part.slice(1))
    .join(' ');
}

function maskEmail(email) {
  const [user, domain] = email.split('@');
  return \`\${user[0]}\${'*'.repeat(user.length - 1)}@\${domain}\`;
}

console.log(titleCase('  aSHA    pATEL '));
console.log(maskEmail('ravi.shah@example.com'));`,
      output: `Asha Patel
r********@example.com`,
    },
    {
      type: 'tip',
      text: {
        en: 'For sorting or comparing names in a language-friendly way, use `a.localeCompare(b)` instead of `<`.',
        gu: 'ભાષા પ્રમાણે નામ ગોઠવવા કે સરખાવવા `<` ને બદલે `a.localeCompare(b)` વાપરો.',
      },
    },
  ],
  questions: [],
};
