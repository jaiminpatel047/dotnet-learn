import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-promises',
  title: { en: 'Callbacks and Promises', gu: 'Callbacks અને Promises' },
  summary: {
    en: 'Handle work that finishes later, first with callbacks and then with promises.',
    gu: 'પછીથી પૂરું થતું કામ પહેલાં callbacks અને પછી promises વડે સંભાળો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **callback** is a function that you give to other code so that it can call it later. A **promise** is an object that stands for a result that is not ready yet. It will either succeed with a value or fail with a reason.',
        gu: '**Callback** એટલે બીજા કોડને આપેલું function, જેને તે પછીથી call કરે. **Promise** એ હજી તૈયાર ન થયેલા પરિણામને રજૂ કરતો object છે. તે કાં તો value સાથે સફળ થશે અથવા કારણ સાથે નિષ્ફળ થશે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Calls to a server, timers and file reads take time. JavaScript does not stop and wait, because the page would freeze. It goes on with other work and runs your function when the result arrives.',
        gu: 'Server ના calls, timers અને file વાંચવામાં સમય લાગે છે. JavaScript અટકીને રાહ જોતું નથી, કારણ કે page થીજી જાય. તે બીજું કામ ચાલુ રાખે છે અને પરિણામ આવે ત્યારે તમારું function ચલાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a food counter you get a token. The token is not your food, but a promise of it. You can sit down, and later the token turns into food, or into "sorry, it is finished".',
        gu: 'ખાવાના counter પર તમને token મળે છે. Token ખાવાનું નથી, પણ ખાવાનાનું promise છે. તમે બેસી શકો, અને પછી token ના બદલામાં કાં તો ખાવાનું મળે, કાં તો "માફ કરશો, પૂરું થઈ ગયું".',
      },
    },
    { type: 'h', text: { en: 'The three states', gu: 'ત્રણ states' } },
    {
      type: 'table',
      head: [
        { en: 'State', gu: 'State' },
        { en: 'Meaning', gu: 'અર્થ' },
        { en: 'Handled by', gu: 'કોણ સંભાળે' },
      ],
      rows: [
        [{ en: 'pending', gu: 'pending' }, { en: 'Still working.', gu: 'કામ ચાલુ છે.' }, { en: 'Nothing yet.', gu: 'હજી કોઈ નહીં.' }],
        [{ en: 'fulfilled', gu: 'fulfilled' }, { en: 'Finished with a value.', gu: 'Value સાથે પૂરું.' }, { en: '`then`', gu: '`then`' }],
        [{ en: 'rejected', gu: 'rejected' }, { en: 'Failed with a reason.', gu: 'કારણ સાથે નિષ્ફળ.' }, { en: '`catch`', gu: '`catch`' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A promise changes state only once. `then` returns a new promise, so steps can be written as a **chain** instead of callbacks inside callbacks.',
        gu: 'Promise ની state ફક્ત એક જ વાર બદલાય છે. `then` નવું promise પાછું આપે છે, એટલે callback ની અંદર callback લખવાને બદલે પગલાં **chain** તરીકે લખી શકાય.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Helper', gu: 'Helper' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`Promise.all`', gu: '`Promise.all`' }, { en: 'Waits for all; fails as soon as one fails.', gu: 'બધાની રાહ જુએ; એક નિષ્ફળ થતાં જ નિષ્ફળ.' }],
        [{ en: '`Promise.allSettled`', gu: '`Promise.allSettled`' }, { en: 'Waits for all and reports each result.', gu: 'બધાની રાહ જુએ અને દરેકનું પરિણામ આપે.' }],
        [{ en: '`Promise.race`', gu: '`Promise.race`' }, { en: 'Takes whichever settles first.', gu: 'જે પહેલું પૂરું થાય તે લે.' }],
        [{ en: '`Promise.any`', gu: '`Promise.any`' }, { en: 'Takes the first success.', gu: 'પહેલી સફળતા લે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting to `return` inside `then`. The next step gets `undefined` and does not wait.', gu: '`then` ની અંદર `return` ભૂલી જવું. આગળના પગલાને `undefined` મળે છે અને તે રાહ જોતું નથી.' },
        { en: 'Leaving out `catch`. A rejected promise with no handler stops a Node.js program.', gu: '`catch` ન લખવું. Handler વગરનું rejected promise Node.js program બંધ કરી દે છે.' },
        { en: 'Expecting the value on the next line. It is only available inside `then`.', gu: 'આગળની line પર જ value મળશે એમ માનવું. તે ફક્ત `then` ની અંદર જ મળે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A callback', gu: 'ઉદાહરણ 1: Callback' } },
    {
      type: 'p',
      text: {
        en: '`setTimeout` calls our function after the given milliseconds. Notice the order of the output.',
        gu: '`setTimeout` આપેલી milliseconds પછી આપણું function call કરે છે. Output નો ક્રમ ધ્યાનથી જુઓ.',
      },
    },
    {
      type: 'code',
      code: `console.log('Order placed');

setTimeout(() => {
  console.log('Food is ready');
}, 100);

console.log('Reading a book while waiting');`,
      output: `Order placed
Reading a book while waiting
Food is ready`,
    },
    { type: 'h', text: { en: 'Example 2: Your first promise', gu: 'ઉદાહરણ 2: પહેલું promise' } },
    {
      type: 'p',
      text: {
        en: 'Call `resolve` for success and `reject` for failure.',
        gu: 'સફળતા માટે `resolve` અને નિષ્ફળતા માટે `reject` call કરો.',
      },
    },
    {
      type: 'code',
      code: `function buyTicket(seats) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (seats > 0) resolve(\`Ticket booked, \${seats - 1} seats left\`);
      else reject(new Error('House full'));
    }, 50);
  });
}

buyTicket(3)
  .then((message) => console.log(message))
  .catch((error) => console.log(error.message));

buyTicket(0)
  .then((message) => console.log(message))
  .catch((error) => console.log(error.message))
  .finally(() => console.log('Counter closed'));`,
      output: `Ticket booked, 2 seats left
House full
Counter closed`,
    },
    { type: 'h', text: { en: 'Example 3: A chain', gu: 'ઉદાહરણ 3: Chain' } },
    {
      type: 'p',
      text: {
        en: 'Each `then` receives what the previous one returned. One `catch` at the end covers all steps.',
        gu: 'દરેક `then` ને આગલાએ પાછું આપેલું મળે છે. છેલ્લે એક `catch` બધા પગલાંને આવરી લે છે.',
      },
    },
    {
      type: 'code',
      code: `const wait = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 20));

wait({ id: 7, name: 'Asha' })
  .then((user) => {
    console.log(\`User: \${user.name}\`);
    return wait([250, 100]);
  })
  .then((orders) => {
    console.log(\`Orders: \${orders.length}\`);
    return orders.reduce((sum, amount) => sum + amount, 0);
  })
  .then((total) => console.log(\`Total: \${total}\`))
  .catch((error) => console.log(error.message));`,
      output: `User: Asha
Orders: 2
Total: 350`,
    },
    { type: 'h', text: { en: 'Example 4: Many at once', gu: 'ઉદાહરણ 4: એક સાથે ઘણાં' } },
    {
      type: 'p',
      text: {
        en: '`Promise.all` runs the waits together and keeps the results in the order you listed them, not the order they finished.',
        gu: '`Promise.all` બધી રાહ એક સાથે ચલાવે છે અને પરિણામ પૂરા થવાના ક્રમમાં નહીં, તમે લખેલા ક્રમમાં રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `function load(name, ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(\`finished \${name}\`);
      resolve(name.toUpperCase());
    }, ms);
  });
}

Promise.all([load('profile', 90), load('orders', 30), load('offers', 60)])
  .then((results) => console.log(results));`,
      output: `finished orders
finished offers
finished profile
[ 'PROFILE', 'ORDERS', 'OFFERS' ]`,
    },
    { type: 'h', text: { en: 'Example 5: When some fail', gu: 'ઉદાહરણ 5: અમુક નિષ્ફળ થાય ત્યારે' } },
    {
      type: 'p',
      text: {
        en: 'A dashboard should show the parts that worked. `allSettled` never rejects, and we add a time limit with `race`.',
        gu: 'Dashboard માં જે ભાગ સફળ થયા તે દેખાવા જોઈએ. `allSettled` કદી reject થતું નથી, અને `race` વડે આપણે સમય મર્યાદા ઉમેરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `const after = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const fail = (ms, message) =>
  new Promise((resolve, reject) => setTimeout(() => reject(new Error(message)), ms));

const limit = (promise, ms) => Promise.race([promise, fail(ms, 'Too slow')]);

Promise.allSettled([
  limit(after(20, '12 students'), 100),
  limit(fail(30, 'Fees service is down'), 100),
  limit(after(300, 'Report'), 100),
]).then((results) => {
  for (const result of results) {
    console.log(result.status === 'fulfilled' ? result.value : result.reason.message);
  }
});`,
      output: `12 students
Fees service is down
Too slow`,
    },
    {
      type: 'tip',
      text: {
        en: 'A promise that loses a `race` is not cancelled. It keeps running; its result is simply ignored.',
        gu: '`race` માં હારેલું promise cancel થતું નથી. તે ચાલતું રહે છે; ફક્ત તેનું પરિણામ અવગણાય છે.',
      },
    },
  ],
  questions: [],
};
