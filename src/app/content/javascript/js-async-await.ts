import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-async-await',
  title: { en: 'async and await', gu: 'async અને await' },
  summary: {
    en: 'Write asynchronous code that reads from top to bottom.',
    gu: 'ઉપરથી નીચે વંચાય તેવો asynchronous કોડ લખો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`async` and `await` are a friendlier way to use promises. An `async` function always returns a promise. Inside it, `await` pauses that function until a promise is finished and then gives you the value.',
        gu: '`async` અને `await` એ promises વાપરવાની સરળ રીત છે. `async` function હંમેશા promise પાછું આપે છે. તેની અંદર `await` promise પૂરું થાય ત્યાં સુધી તે function ને અટકાવે છે અને પછી value આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Long `then` chains become hard to follow, especially with conditions and loops. With `await` you can use normal `if`, `for` and `try`, just like in ordinary code.',
        gu: 'લાંબી `then` chains સમજવી અઘરી બને છે, ખાસ કરીને conditions અને loops સાથે. `await` થી તમે સામાન્ય કોડની જેમ જ `if`, `for` અને `try` વાપરી શકો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'While cooking you put the dal in the pressure cooker and wait for the whistles. That recipe pauses at that step, but the rest of the house carries on. `await` pauses one function, not the whole program.',
        gu: 'રસોઈમાં તમે cooker માં દાળ મૂકીને સીટીની રાહ જુઓ છો. તે વાનગી એ પગલે અટકે છે, પણ ઘરનું બાકીનું કામ ચાલુ રહે છે. `await` એક function ને અટકાવે છે, આખા program ને નહીં.',
      },
    },
    { type: 'h', text: { en: 'Rules to remember', gu: 'યાદ રાખવાના નિયમો' } },
    {
      type: 'list',
      items: [
        { en: '`await` works inside an `async` function and at the top level of a module.', gu: '`await` `async` function ની અંદર અને module ના સૌથી ઉપરના સ્તરે ચાલે છે.' },
        { en: '`return value` in an `async` function resolves its promise; `throw` rejects it.', gu: '`async` function માં `return value` તેનું promise resolve કરે છે; `throw` તેને reject કરે છે.' },
        { en: 'Use `try` and `catch` to handle a rejected promise that you await.', gu: 'Await કરેલું promise reject થાય તો `try` અને `catch` થી સંભાળો.' },
        { en: 'Independent tasks should be started together and awaited with `Promise.all`.', gu: 'એકબીજા પર આધાર ન રાખતાં કામ સાથે શરૂ કરો અને `Promise.all` વડે await કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `await`. You get a promise object, not the value.', gu: '`await` ભૂલી જવું. તમને value નહીં, promise object મળે છે.' },
        { en: 'Awaiting independent tasks one by one, which makes the total time much longer.', gu: 'સ્વતંત્ર કામોને એક પછી એક await કરવાં, જેથી કુલ સમય ઘણો વધી જાય.' },
        { en: 'Using `await` inside `forEach`. It does not wait. Use `for...of` instead.', gu: '`forEach` ની અંદર `await` વાપરવું. તે રાહ જોતું નથી. તેના બદલે `for...of` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The first await', gu: 'ઉદાહરણ 1: પહેલું await' } },
    {
      type: 'p',
      text: {
        en: 'The function pauses for a moment and then continues on the next line.',
        gu: 'Function થોડી વાર અટકે છે અને પછી આગળની line થી ચાલુ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function makeTea() {
  console.log('Water on the stove');
  await wait(100);
  console.log('Tea is ready');
}

makeTea();
console.log('Meanwhile, getting the cups');`,
      output: `Water on the stove
Meanwhile, getting the cups
Tea is ready`,
    },
    { type: 'h', text: { en: 'Example 2: An async function returns a promise', gu: 'ઉદાહરણ 2: async function promise પાછું આપે છે' } },
    {
      type: 'p',
      text: {
        en: 'Without `await` you hold the promise itself.',
        gu: '`await` વગર તમારા હાથમાં promise પોતે આવે છે.',
      },
    },
    {
      type: 'code',
      code: `async function getMarks() {
  return 91;
}

const result = getMarks();
console.log(result);
console.log(result instanceof Promise);
console.log(await getMarks());
console.log((await getMarks()) + 9);`,
      output: `Promise { 91 }
true
91
100`,
    },
    { type: 'h', text: { en: 'Example 3: try and catch', gu: 'ઉદાહરણ 3: try અને catch' } },
    {
      type: 'p',
      text: {
        en: 'A rejected promise becomes a normal error that `catch` can take.',
        gu: 'Reject થયેલું promise સામાન્ય error બને છે, જેને `catch` પકડી શકે.',
      },
    },
    {
      type: 'code',
      code: `async function findStudent(id) {
  const students = { 1: 'Asha', 2: 'Ravi' };
  if (!students[id]) {
    throw new Error(\`No student with id \${id}\`);
  }
  return students[id];
}

async function show(id) {
  try {
    console.log(await findStudent(id));
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log('search over');
  }
}

await show(2);
await show(5);`,
      output: `Ravi
search over
No student with id 5
search over`,
    },
    { type: 'h', text: { en: 'Example 4: One by one or together', gu: 'ઉદાહરણ 4: એક પછી એક કે સાથે' } },
    {
      type: 'p',
      text: {
        en: 'The log of starts and ends shows the difference. In the second run all three tasks start before any one ends.',
        gu: 'Start અને end ની નોંધ ફરક બતાવે છે. બીજી વખતે કોઈ એક પૂરું થાય તે પહેલાં ત્રણેય કામ શરૂ થઈ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `async function task(name, ms) {
  console.log(\`start \${name}\`);
  await new Promise((resolve) => setTimeout(resolve, ms));
  console.log(\`end \${name}\`);
}

console.log('One by one');
await task('A', 30);
await task('B', 20);

console.log('Together');
await Promise.all([task('C', 60), task('D', 20), task('E', 40)]);`,
      output: `One by one
start A
end A
start B
end B
Together
start C
start D
start E
end D
end E
end C`,
    },
    { type: 'h', text: { en: 'Example 5: Retry a shaky call', gu: 'ઉદાહરણ 5: અસ્થિર call ફરી અજમાવવો' } },
    {
      type: 'p',
      text: {
        en: 'A loop with `await` tries again a few times, waiting a little longer each time. The fake service works on the third try.',
        gu: '`await` વાળી loop થોડી વાર ફરી પ્રયાસ કરે છે અને દરેક વખતે થોડી વધુ રાહ જુએ છે. આ નકલી service ત્રીજા પ્રયાસે કામ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let calls = 0;

async function sendSms() {
  calls++;
  if (calls < 3) throw new Error('network busy');
  return 'SMS sent';
}

async function withRetry(action, attempts) {
  for (let i = 1; i <= attempts; i++) {
    try {
      return await action();
    } catch (error) {
      console.log(\`try \${i} failed: \${error.message}\`);
      if (i === attempts) throw error;
      await wait(i * 20);
    }
  }
}

console.log(await withRetry(sendSms, 5));`,
      output: `try 1 failed: network busy
try 2 failed: network busy
SMS sent`,
    },
    {
      type: 'tip',
      text: {
        en: 'Write `return await` inside `try`. With only `return`, a later rejection skips your `catch`.',
        gu: '`try` ની અંદર `return await` લખો. ફક્ત `return` લખશો તો પછીથી થતું rejection તમારા `catch` માં નહીં આવે.',
      },
    },
  ],
  questions: [],
};
