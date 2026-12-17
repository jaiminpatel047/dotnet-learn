import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-event-loop',
  title: { en: 'The Event Loop', gu: 'Event Loop' },
  summary: {
    en: 'See how one thread decides what runs now and what runs later.',
    gu: 'એક thread હમણાં શું ચલાવવું અને પછી શું ચલાવવું તે કેવી રીતે નક્કી કરે છે તે જુઓ.',
  },
  difficulty: 'Hard',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'JavaScript runs your code on **one thread**, so it does one thing at a time. The **event loop** is the part that picks the next waiting job when the current code has finished.',
        gu: 'JavaScript તમારો કોડ **એક જ thread** પર ચલાવે છે, એટલે એક સમયે એક જ કામ કરે છે. **Event loop** એ ભાગ છે જે ચાલુ કોડ પૂરો થાય ત્યારે રાહ જોતું આગળનું કામ પસંદ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need to know it', gu: 'તે જાણવું કેમ જરૂરી છે' } },
    {
      type: 'p',
      text: {
        en: 'It explains why output appears in a surprising order, why a `setTimeout` of 0 is not immediate, and why a long loop freezes a web page.',
        gu: 'Output અણધાર્યા ક્રમમાં કેમ આવે છે, `setTimeout` 0 આપવા છતાં તરત કેમ ચાલતું નથી, અને લાંબી loop web page ને કેમ થીજાવી દે છે, તે આનાથી સમજાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'One clerk serves a bank counter. He finishes the person in front of him completely. Then he first clears the urgent slips on his desk, and only after that calls the next person from the queue.',
        gu: 'Bank ના counter પર એક જ clerk છે. તે સામેની વ્યક્તિનું કામ પૂરું કરે છે. પછી પહેલાં ટેબલ પરની તાત્કાલિક ચિઠ્ઠીઓ પતાવે છે, અને ત્યાર પછી જ લાઈનમાંથી આગળની વ્યક્તિને બોલાવે છે.',
      },
    },
    { type: 'h', text: { en: 'The order of work', gu: 'કામનો ક્રમ' } },
    {
      type: 'table',
      head: [
        { en: 'Priority', gu: 'ક્રમ' },
        { en: 'Place', gu: 'જગ્યા' },
        { en: 'What goes there', gu: 'ત્યાં શું જાય' },
      ],
      rows: [
        [{ en: '1', gu: '1' }, { en: 'Call stack', gu: 'Call stack' }, { en: 'The code that is running now.', gu: 'અત્યારે ચાલતો કોડ.' }],
        [{ en: '2', gu: '2' }, { en: 'Microtask queue', gu: 'Microtask queue' }, { en: '`then`, `catch`, code after `await`, `queueMicrotask`.', gu: '`then`, `catch`, `await` પછીનો કોડ, `queueMicrotask`.' }],
        [{ en: '3', gu: '3' }, { en: 'Task queue', gu: 'Task queue' }, { en: 'Timers, clicks, network messages.', gu: 'Timers, clicks, network messages.' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: 'First all the normal (synchronous) code runs to the end.', gu: 'પહેલાં બધો સામાન્ય (synchronous) કોડ પૂરો ચાલે છે.' },
        { en: 'Then **all** microtasks run, including new ones added while doing so.', gu: 'પછી **બધા** microtasks ચાલે છે, વચ્ચે ઉમેરાયેલા નવા પણ.' },
        { en: 'Then **one** task runs, and the microtasks are checked again.', gu: 'પછી **એક** task ચાલે છે, અને ફરી microtasks તપાસાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking `setTimeout(fn, 0)` runs `fn` at once. It waits for the current code and all microtasks.', gu: '`setTimeout(fn, 0)` `fn` ને તરત ચલાવે છે એમ માનવું. તે ચાલુ કોડ અને બધા microtasks ની રાહ જુએ છે.' },
        { en: 'Thinking `async` moves work to another thread. A heavy loop inside an `async` function still blocks.', gu: '`async` કામને બીજા thread પર લઈ જાય છે એમ માનવું. `async` function ની અંદરની ભારે loop પણ બધું રોકે છે.' },
        { en: 'Treating the timer delay as exact. It is the minimum wait, not a promise of the exact time.', gu: 'Timer ના delay ને ચોક્કસ માનવો. તે ઓછામાં ઓછી રાહ છે, ચોક્કસ સમયની ખાતરી નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The call stack', gu: 'ઉદાહરણ 1: Call stack' } },
    {
      type: 'p',
      text: {
        en: 'Functions pile up like plates. The last one added finishes first.',
        gu: 'Functions થાળીઓની જેમ ગોઠવાય છે. છેલ્લે ઉમેરાયેલું પહેલાં પૂરું થાય છે.',
      },
    },
    {
      type: 'code',
      code: `function inner() {
  console.log('inner runs');
}

function outer() {
  console.log('outer starts');
  inner();
  console.log('outer ends');
}

outer();`,
      output: `outer starts
inner runs
outer ends`,
    },
    { type: 'h', text: { en: 'Example 2: A timer of zero', gu: 'ઉદાહરણ 2: Zero નું timer' } },
    {
      type: 'p',
      text: {
        en: 'Even with 0 milliseconds, the callback waits in the task queue.',
        gu: '0 milliseconds હોય તો પણ callback task queue માં રાહ જુએ છે.',
      },
    },
    {
      type: 'code',
      code: `console.log('1. start');

setTimeout(() => console.log('3. timer'), 0);

console.log('2. end');`,
      output: `1. start
2. end
3. timer`,
    },
    { type: 'h', text: { en: 'Example 3: Microtask before task', gu: 'ઉદાહરણ 3: Task પહેલાં microtask' } },
    {
      type: 'p',
      text: {
        en: 'The timer is written first, but the promise callbacks still run before it.',
        gu: 'Timer પહેલું લખ્યું છે, છતાં promise ના callbacks તેની પહેલાં ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `setTimeout(() => console.log('timer'), 0);

Promise.resolve()
  .then(() => console.log('promise 1'))
  .then(() => console.log('promise 2'));

queueMicrotask(() => console.log('microtask'));

console.log('normal code');`,
      output: `normal code
promise 1
microtask
promise 2
timer`,
    },
    { type: 'h', text: { en: 'Example 4: Where await splits a function', gu: 'ઉદાહરણ 4: await function ને ક્યાં વહેંચે છે' } },
    {
      type: 'p',
      text: {
        en: 'Code before the first `await` runs at once. Code after it becomes a microtask.',
        gu: 'પહેલા `await` પહેલાંનો કોડ તરત ચાલે છે. તેના પછીનો કોડ microtask બને છે.',
      },
    },
    {
      type: 'code',
      code: `async function order() {
  console.log('B: inside, before await');
  await null;
  console.log('D: inside, after await');
}

console.log('A: before call');
order();
console.log('C: after call');`,
      output: `A: before call
B: inside, before await
C: after call
D: inside, after await`,
    },
    { type: 'h', text: { en: 'Example 5: Do not block the loop', gu: 'ઉદાહરણ 5: Loop ને રોકશો નહીં' } },
    {
      type: 'p',
      text: {
        en: 'A big job blocks the timer. Splitting it into pieces lets other work run in between.',
        gu: 'મોટું કામ timer ને રોકી રાખે છે. તેને ટુકડામાં વહેંચવાથી વચ્ચે બીજું કામ ચાલી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `const pause = () => new Promise((resolve) => setTimeout(resolve, 0));

setTimeout(() => console.log('  click handled'), 0);
console.log('blocking job');
for (let i = 0; i < 50_000_000; i++) {}
console.log('blocking job done');

await pause();

setTimeout(() => console.log('  click handled'), 0);
console.log('job in pieces');
for (let part = 1; part <= 3; part++) {
  console.log(\`part \${part}\`);
  await pause();
}`,
      output: `blocking job
blocking job done
  click handled
job in pieces
part 1
  click handled
part 2
part 3`,
    },
    {
      type: 'tip',
      text: {
        en: 'For really heavy calculation in a browser, use a **Web Worker**, which runs on a separate thread.',
        gu: 'Browser માં ખરેખર ભારે ગણતરી માટે **Web Worker** વાપરો, જે અલગ thread પર ચાલે છે.',
      },
    },
  ],
  questions: [],
};
