import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-conditions-loops',
  title: { en: 'Conditions and Loops', gu: 'Conditions અને Loops' },
  summary: { en: 'Make decisions and repeat work in JavaScript.', gu: 'JavaScript માં નિર્ણય લો અને કામ વારંવાર કરો.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **condition** chooses which code runs. A **loop** runs the same code many times. Together they control the path a program takes.',
        gu: '**Condition** નક્કી કરે છે કે કયો કોડ ચાલે. **Loop** એક જ કોડ ઘણી વાર ચલાવે છે. બંને મળીને program નો રસ્તો નક્કી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without them a program runs straight from top to bottom, once. It could not say "show an error if the field is empty" or "do this for every order".',
        gu: 'તેમના વગર program ઉપરથી નીચે સીધો એક જ વાર ચાલે. "Field ખાલી હોય તો error બતાવો" કે "દરેક order માટે આ કરો" કહી ન શકાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a traffic signal you decide: if red, stop, otherwise go. When you water plants you loop: repeat for each pot until none are left.',
        gu: 'Traffic signal પર તમે નિર્ણય લો છો: લાલ હોય તો અટકો, નહીં તો જાઓ. છોડને પાણી પાતી વખતે loop ચાલે છે: કૂંડાં પૂરાં થાય ત્યાં સુધી દરેકમાં પાણી રેડો.',
      },
    },
    { type: 'h', text: { en: 'What to use when', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Statement', gu: 'Statement' },
        { en: 'Use it when', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: '`if` / `else if` / `else`', gu: '`if` / `else if` / `else`' }, { en: 'Ranges and mixed checks.', gu: 'Range અને જુદી જુદી તપાસ.' }],
        [{ en: '`switch`', gu: '`switch`' }, { en: 'One value against many fixed options.', gu: 'એક value ને ઘણા નક્કી વિકલ્પો સાથે સરખાવવી.' }],
        [{ en: '`for`', gu: '`for`' }, { en: 'You need a counter.', gu: 'Counter જોઈતો હોય.' }],
        [{ en: '`for...of`', gu: '`for...of`' }, { en: 'Each value of an array or string.', gu: 'Array કે string ની દરેક value.' }],
        [{ en: '`for...in`', gu: '`for...in`' }, { en: 'Each key of an object.', gu: 'Object ની દરેક key.' }],
        [{ en: '`while`', gu: '`while`' }, { en: 'The number of rounds is not known.', gu: 'કેટલાં ચક્કર થશે તે ખબર ન હોય.' }],
        [{ en: '`do...while`', gu: '`do...while`' }, { en: 'The body must run at least once.', gu: 'કોડ ઓછામાં ઓછું એક વાર ચાલવો જોઈએ.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'The condition in `if` or `while` does not have to be a boolean. JavaScript treats it as **truthy** or **falsy**, so `if (name)` means "if name is not empty".',
        gu: '`if` કે `while` ની condition boolean જ હોય એવું જરૂરી નથી. JavaScript તેને **truthy** કે **falsy** ગણે છે, એટલે `if (name)` એટલે "name ખાલી ન હોય તો".',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `break` in a `switch`. The code falls through into the next case.', gu: '`switch` માં `break` ભૂલવો. કોડ આગળના case માં પણ ચાલ્યો જાય છે.' },
        { en: 'Using `for...in` on an array. It gives index strings, not values. Use `for...of`.', gu: 'Array પર `for...in` વાપરવું. તે values નહીં, index ની strings આપે છે. `for...of` વાપરો.' },
        { en: 'Never changing the loop variable, which makes an infinite loop.', gu: 'Loop નો variable કદી ન બદલવો, જેથી અનંત loop બને છે.' },
        { en: 'Using `<=` with `length`. The last index is `length - 1`.', gu: '`length` સાથે `<=` વાપરવું. છેલ્લો index `length - 1` છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: if and else if', gu: 'ઉદાહરણ 1: if અને else if' } },
    {
      type: 'p',
      text: {
        en: 'The checks run from the top, and only the first true branch runs.',
        gu: 'તપાસ ઉપરથી ચાલે છે, અને ફક્ત પહેલી true શાખા ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `const temperature = 31;

if (temperature >= 40) {
  console.log('Very hot');
} else if (temperature >= 30) {
  console.log('Warm');
} else {
  console.log('Pleasant');
}`,
      output: `Warm`,
    },
    { type: 'h', text: { en: 'Example 2: switch', gu: 'ઉદાહરણ 2: switch' } },
    {
      type: 'p',
      text: {
        en: 'Two cases written together share the same code. `switch` compares with `===`.',
        gu: 'સાથે લખેલા બે case એક જ કોડ વાપરે છે. `switch` `===` થી સરખાવે છે.',
      },
    },
    {
      type: 'code',
      code: `const day = 'Sunday';

switch (day) {
  case 'Saturday':
  case 'Sunday':
    console.log('Holiday');
    break;
  case 'Monday':
    console.log('Back to work');
    break;
  default:
    console.log('Working day');
}`,
      output: `Holiday`,
    },
    { type: 'h', text: { en: 'Example 3: for, for...of and for...in', gu: 'ઉદાહરણ 3: for, for...of અને for...in' } },
    {
      type: 'p',
      text: {
        en: 'Three kinds of `for` loop, each for a different job.',
        gu: 'ત્રણ પ્રકારની `for` loop, દરેકનું કામ અલગ.',
      },
    },
    {
      type: 'code',
      code: `for (let i = 1; i <= 3; i++) {
  console.log('Round', i);
}

for (const fruit of ['mango', 'banana']) {
  console.log('Fruit', fruit);
}

const marks = { maths: 90, science: 85 };
for (const subject in marks) {
  console.log(subject, marks[subject]);
}`,
      output: `Round 1
Round 2
Round 3
Fruit mango
Fruit banana
maths 90
science 85`,
    },
    { type: 'h', text: { en: 'Example 4: while, do...while, break and continue', gu: 'ઉદાહરણ 4: while, do...while, break અને continue' } },
    {
      type: 'p',
      text: {
        en: '`continue` skips one round. `break` leaves the loop completely.',
        gu: '`continue` એક ચક્કર છોડે છે. `break` loop માંથી પૂરેપૂરું બહાર નીકળે છે.',
      },
    },
    {
      type: 'code',
      code: `let n = 0;

while (true) {
  n++;
  if (n === 2) continue;
  if (n > 4) break;
  console.log(n);
}

let tries = 10;
do {
  console.log('do runs once, tries =', tries);
} while (tries < 5);`,
      output: `1
3
4
do runs once, tries = 10`,
    },
    { type: 'h', text: { en: 'Example 5: Attendance report', gu: 'ઉદાહરણ 5: હાજરીનો report' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: go through the class, count who is present and warn about low attendance.',
        gu: 'એક વાસ્તવિક કામ: આખા class પર ફરો, હાજર વિદ્યાર્થી ગણો અને ઓછી હાજરી માટે ચેતવણી આપો.',
      },
    },
    {
      type: 'code',
      code: `const students = [
  { name: 'Asha', present: true, percent: 92 },
  { name: 'Ravi', present: false, percent: 68 },
  { name: 'Meera', present: true, percent: 74 },
];

let presentCount = 0;

for (const student of students) {
  if (student.present) {
    presentCount++;
  }

  if (student.percent < 75) {
    console.log(\`Warning: \${student.name} has \${student.percent}%\`);
  }
}

console.log(\`Present today: \${presentCount} of \${students.length}\`);`,
      output: `Warning: Ravi has 68%
Warning: Meera has 74%
Present today: 2 of 3`,
    },
    {
      type: 'tip',
      text: {
        en: 'When an `if` sits deep inside other `if` blocks, handle the bad case first with `continue` or `return`. The rest of the code stays flat and readable.',
        gu: '`if` ઘણા `if` ની અંદર ઊંડે જતો હોય ત્યારે ખરાબ કિસ્સો પહેલાં `continue` કે `return` થી પતાવો. બાકીનો કોડ સીધો અને વાંચવામાં સહેલો રહે છે.',
      },
    },
  ],
  questions: [],
};
