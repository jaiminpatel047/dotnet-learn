import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-errors',
  title: { en: 'Error Handling', gu: 'Error Handling (ભૂલ સંભાળવી)' },
  summary: {
    en: 'Catch problems with try and catch, and report them clearly.',
    gu: 'try અને catch વડે સમસ્યા પકડો અને તેને સ્પષ્ટ રીતે જણાવો.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **error** (or exception) is a signal that something went wrong. When it is **thrown**, normal flow stops and JavaScript looks for a `catch` that can take it. If there is none, the program ends with a message.',
        gu: '**Error** (અથવા exception) એ કંઈક ખોટું થયાનો સંકેત છે. તે **throw** થાય ત્યારે સામાન્ય ક્રમ અટકે છે અને JavaScript તેને પકડી શકે તેવો `catch` શોધે છે. ન મળે તો program સંદેશ સાથે બંધ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Users type wrong values, files are missing and networks fail. Good error handling keeps the app running, shows a helpful message and leaves enough detail for the developer.',
        gu: 'Users ખોટી values લખે છે, files મળતી નથી અને network બંધ થાય છે. સારું error handling app ને ચાલુ રાખે છે, ઉપયોગી સંદેશ બતાવે છે અને developer માટે પૂરતી વિગત રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A circus performer works with a safety net below. `try` is the performance, `catch` is the net, and `finally` is switching off the lights, which happens whether or not anyone fell.',
        gu: 'Circus નો કલાકાર નીચે safety net રાખીને ખેલ કરે છે. `try` એ ખેલ છે, `catch` એ net છે, અને `finally` એ lights બંધ કરવી, જે કોઈ પડે કે ન પડે તોય થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Built-in error types', gu: 'Built-in error પ્રકારો' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'પ્રકાર' },
        { en: 'Typical cause', gu: 'સામાન્ય કારણ' },
      ],
      rows: [
        [{ en: '`TypeError`', gu: '`TypeError`' }, { en: 'Using a value the wrong way, such as reading a property of `undefined`.', gu: 'Value નો ખોટો ઉપયોગ, જેમ કે `undefined` ની property વાંચવી.' }],
        [{ en: '`ReferenceError`', gu: '`ReferenceError`' }, { en: 'A name that does not exist.', gu: 'અસ્તિત્વમાં ન હોય તેવું નામ.' }],
        [{ en: '`SyntaxError`', gu: '`SyntaxError`' }, { en: 'Badly written code or bad JSON text.', gu: 'ખોટો લખાયેલો કોડ કે ખોટું JSON લખાણ.' }],
        [{ en: '`RangeError`', gu: '`RangeError`' }, { en: 'A number outside the allowed range.', gu: 'મંજૂર મર્યાદા બહારની સંખ્યા.' }],
      ],
    },
    { type: 'h', text: { en: 'When to catch', gu: 'Catch ક્યારે કરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Catch when you can do something useful: show a message, use a default value, or try again.', gu: 'તમે કંઈક ઉપયોગી કરી શકો ત્યારે catch કરો: સંદેશ બતાવો, default value વાપરો કે ફરી પ્રયાસ કરો.' },
        { en: 'If you cannot handle it, let it go up to code that can.', gu: 'સંભાળી ન શકો તો તેને સંભાળી શકે તેવા ઉપરના કોડ સુધી જવા દો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'An empty `catch` block. The problem is hidden and very hard to find later.', gu: 'ખાલી `catch` block. સમસ્યા છુપાઈ જાય છે અને પછી શોધવી બહુ અઘરી બને છે.' },
        { en: 'Throwing a string, like `throw "bad"`. Throw an `Error` so that you get a stack trace.', gu: '`throw "bad"` જેવું string throw કરવું. Stack trace મળે તે માટે `Error` throw કરો.' },
        { en: 'Showing the technical stack trace to end users.', gu: 'End users ને technical stack trace બતાવવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: try and catch', gu: 'ઉદાહરણ 1: try અને catch' } },
    {
      type: 'p',
      text: {
        en: 'Reading a property of `undefined` throws. The code after the `try` block still runs.',
        gu: '`undefined` ની property વાંચતાં error આવે છે. `try` block પછીનો કોડ છતાં ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `let user;

try {
  console.log(user.name);
  console.log('this line is skipped');
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}

console.log('program continues');`,
      output: `TypeError
Cannot read properties of undefined (reading 'name')
program continues`,
    },
    { type: 'h', text: { en: 'Example 2: throw and finally', gu: 'ઉદાહરણ 2: throw અને finally' } },
    {
      type: 'p',
      text: {
        en: 'You can throw your own error. `finally` runs on success and on failure.',
        gu: 'તમે પોતાની error throw કરી શકો. `finally` સફળતા અને નિષ્ફળતા બંનેમાં ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `function divide(a, b) {
  if (b === 0) {
    throw new RangeError('Cannot divide by zero');
  }
  return a / b;
}

for (const b of [2, 0]) {
  try {
    console.log(divide(10, b));
  } catch (error) {
    console.log(\`\${error.name}: \${error.message}\`);
  } finally {
    console.log(\`done with b = \${b}\`);
  }
}`,
      output: `5
done with b = 2
RangeError: Cannot divide by zero
done with b = 0`,
    },
    { type: 'h', text: { en: 'Example 3: A safe JSON reader', gu: 'ઉદાહરણ 3: સલામત JSON reader' } },
    {
      type: 'p',
      text: {
        en: '`JSON.parse` throws on bad text. We return a default value, and re-throw anything we did not expect.',
        gu: 'ખોટા લખાણ પર `JSON.parse` error આપે છે. આપણે default value પાછી આપીએ છીએ, અને ન ધારેલી error ને ફરી throw કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `function readSettings(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return { theme: 'light' };
    }
    throw error;
  }
}

console.log(readSettings('{"theme":"dark"}'));
console.log(readSettings('{theme: dark}'));`,
      output: `{ theme: 'dark' }
{ theme: 'light' }`,
    },
    { type: 'h', text: { en: 'Example 4: Your own error class', gu: 'ઉદાહરણ 4: પોતાની error class' } },
    {
      type: 'p',
      text: {
        en: 'A custom class carries extra details, here the name of the wrong field.',
        gu: 'પોતાની class વધારાની વિગત સાથે રાખે છે, અહીં ખોટા field નું નામ.',
      },
    },
    {
      type: 'code',
      code: `class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

function register({ name, age }) {
  if (!name) throw new ValidationError('name', 'Name is required');
  if (age < 5) throw new ValidationError('age', 'Age must be 5 or more');
  return \`Registered \${name}\`;
}

const forms = [{ name: 'Asha', age: 10 }, { name: '', age: 8 }, { name: 'Om', age: 3 }];

for (const form of forms) {
  try {
    console.log(register(form));
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;
    console.log(\`\${error.field}: \${error.message}\`);
  }
}`,
      output: `Registered Asha
name: Name is required
age: Age must be 5 or more`,
    },
    { type: 'h', text: { en: 'Example 5: Keeping the original cause', gu: 'ઉદાહરણ 5: મૂળ કારણ સાચવવું' } },
    {
      type: 'p',
      text: {
        en: 'A lower-level error is wrapped in a clearer one. The `cause` option keeps the original for the developer.',
        gu: 'નીચલા સ્તરની error ને વધુ સ્પષ્ટ error માં લપેટીએ છીએ. `cause` option developer માટે મૂળ error સાચવે છે.',
      },
    },
    {
      type: 'code',
      code: `function loadOrder(text) {
  try {
    const order = JSON.parse(text);
    return order.items.length;
  } catch (error) {
    throw new Error('Could not load the order', { cause: error });
  }
}

try {
  console.log(loadOrder('{"items":[1,2,3]}'));
  console.log(loadOrder('{}'));
} catch (error) {
  console.log(error.message);
  console.log(\`Cause: \${error.cause.name}\`);
}`,
      output: `3
Could not load the order
Cause: TypeError`,
    },
    {
      type: 'tip',
      text: {
        en: '`try` and `catch` cannot catch an error that happens later inside a timer callback. For async code, use `await` inside `try`.',
        gu: 'પછીથી timer callback માં થતી error ને `try` અને `catch` પકડી શકતા નથી. Async કોડ માટે `try` ની અંદર `await` વાપરો.',
      },
    },
  ],
  questions: [],
};
