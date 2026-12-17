import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-api-data',
  title: { en: 'Typing API data and async code', gu: 'API data અને async code ના types' },
  summary: { en: 'Give types to async results and check outside data before you trust it.', gu: 'Async પરિણામોને types આપો અને બહારથી આવતા data પર ભરોસો કરતા પહેલાં ચકાસો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An `async` function returns a `Promise<T>`, where `T` is the value you get after `await`. Data from an API, a file or storage is a special case: TypeScript cannot know its shape, so you must **validate** it while the program runs.',
        gu: '`async` function `Promise<T>` return કરે છે, જ્યાં `T` એ `await` પછી મળતી value છે. API, file કે storage નો data ખાસ છે: TypeScript તેનો આકાર જાણી શકતું નથી, એટલે program ચાલતી વખતે તેને **validate** કરવો પડે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Types are erased when code is compiled. Writing `data as User` checks nothing. If the server renames a field, the program fails later, far from the real cause.',
        gu: 'Code compile થાય ત્યારે types ભૂંસાઈ જાય છે. `data as User` લખવાથી કંઈ ચકાસાતું નથી. Server કોઈ field નું નામ બદલે તો program પછીથી, સાચા કારણથી દૂર, fail થાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A courier box says "10 eggs". A wise shopkeeper does not trust the label: he opens the box and counts before putting them on the shelf.',
        gu: 'Courier ના box પર લખ્યું છે "10 ઈંડાં". સમજદાર દુકાનદાર label પર ભરોસો નથી કરતો: shelf પર મૂકતા પહેલાં box ખોલીને ગણે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '`response.json()` gives `Promise<any>`. Store the result as `unknown`, so you are forced to check it.', gu: '`response.json()` `Promise<any>` આપે છે. પરિણામ `unknown` તરીકે રાખો, જેથી ચકાસવું જ પડે.' },
        { en: 'A **type guard** returns `value is User`. After it returns `true`, the type is known.', gu: '**Type guard** `value is User` return કરે છે. તે `true` આપે પછી type જાણીતો થાય છે.' },
        { en: '`fetch` does not throw on status 404 or 500. Check `response.ok` yourself.', gu: 'Status 404 કે 500 પર `fetch` throw કરતું નથી. `response.ok` જાતે ચકાસો.' },
        { en: 'Schema libraries such as Zod can do the checking and create the type from one definition.', gu: 'Zod જેવી schema libraries એક જ વ્યાખ્યાથી ચકાસણી અને type બંને આપી શકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `as` as if it were a check.', gu: '`as` ને ચકાસણી સમજીને વાપરવું.' },
        { en: 'Forgetting `await`, so you work with a promise instead of the value.', gu: '`await` ભૂલવું, એટલે value ને બદલે promise સાથે કામ કરવું.' },
        { en: 'A type guard that checks only one field. The compiler believes the guard, even when it is wrong.', gu: 'ફક્ત એક field ચકાસતો type guard. Guard ખોટો હોય તો પણ compiler તેને માને છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A typed async function', gu: 'ઉદાહરણ 1: Typed async function' } },
    {
      type: 'p',
      text: {
        en: 'A timer stands in for a server, so the sample runs without a network.',
        gu: 'Server ની જગ્યાએ timer છે, એટલે sample network વગર ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `interface Product {
  id: number;
  name: string;
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getProduct(id: number): Promise<Product> {
  await wait(10);
  return { id, name: \`Product \${id}\` };
}

async function main(): Promise<void> {
  const one = await getProduct(1);
  console.log(one.name);

  const many = await Promise.all([getProduct(2), getProduct(3)]);
  console.log(many.map((p) => p.name).join(', '));
}

main();`,
      output: `Product 1
Product 2, Product 3`,
    },
    { type: 'h', text: { en: 'Example 2: Why as is dangerous', gu: 'ઉદાહરણ 2: as કેમ જોખમી છે' } },
    {
      type: 'p',
      text: {
        en: 'This compiles without any error, but the server sent `fullName` instead of `name`.',
        gu: 'આ કોઈ error વગર compile થાય છે, પણ server એ `name` ને બદલે `fullName` મોકલ્યું છે.',
      },
    },
    {
      type: 'code',
      code: `interface User {
  name: string;
}

const fromServer = '{ "fullName": "Asha Patel" }';
const user = JSON.parse(fromServer) as User;

console.log(user.name);

try {
  console.log(user.name.toUpperCase());
} catch (error) {
  console.log(error instanceof TypeError ? 'TypeError at run time' : error);
}`,
      output: `undefined
TypeError at run time`,
    },
    { type: 'h', text: { en: 'Example 3: unknown and a type guard', gu: 'ઉદાહરણ 3: unknown અને type guard' } },
    {
      type: 'p',
      text: {
        en: 'The guard checks each part before the value is used.',
        gu: 'Value વાપરતા પહેલાં guard દરેક ભાગ ચકાસે છે.',
      },
    },
    {
      type: 'code',
      code: `interface User {
  name: string;
  age: number;
}

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string' &&
    'age' in value &&
    typeof value.age === 'number'
  );
}

function describe(json: string): string {
  const data: unknown = JSON.parse(json);
  return isUser(data) ? \`\${data.name} (\${data.age})\` : 'Invalid user';
}

console.log(describe('{ "name": "Om", "age": 21 }'));
console.log(describe('{ "name": "Om", "age": "21" }'));
console.log(describe('null'));`,
      output: `Om (21)
Invalid user
Invalid user`,
    },
    { type: 'h', text: { en: 'Example 4: Validate a list and say what is wrong', gu: 'ઉદાહરણ 4: List validate કરો અને ભૂલ જણાવો' } },
    {
      type: 'p',
      text: {
        en: 'A parser either returns correct data or throws a clear message with the position of the bad item.',
        gu: 'Parser કાં તો સાચો data આપે છે, કાં ખોટી item ના સ્થાન સાથે સ્પષ્ટ message throw કરે છે.',
      },
    },
    {
      type: 'code',
      code: `interface Mark {
  subject: string;
  score: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseMarks(data: unknown): Mark[] {
  if (!Array.isArray(data)) {
    throw new Error('Expected a list');
  }

  return data.map((item: unknown, index): Mark => {
    if (!isRecord(item)) {
      throw new Error(\`Item \${index}: not an object\`);
    }
    const { subject, score } = item;
    if (typeof subject !== 'string') {
      throw new Error(\`Item \${index}: subject must be text\`);
    }
    if (typeof score !== 'number' || score < 0 || score > 100) {
      throw new Error(\`Item \${index}: score must be 0 to 100\`);
    }
    return { subject, score };
  });
}

console.log(parseMarks([{ subject: 'Maths', score: 88, extra: true }]));

try {
  parseMarks([{ subject: 'Maths', score: 88 }, { subject: 'Science', score: 140 }]);
} catch (error) {
  console.log((error as Error).message);
}`,
      output: `[ { subject: 'Maths', score: 88 } ]
Item 1: score must be 0 to 100`,
    },
    { type: 'h', text: { en: 'Example 5: A safe API call', gu: 'ઉદાહરણ 5: સુરક્ષિત API call' } },
    {
      type: 'p',
      text: {
        en: 'The result is a union of success and failure, so the caller must handle both. `fakeFetch` imitates `fetch`; in an app you would pass the real one.',
        gu: 'પરિણામ success અને failure નો union છે, એટલે બોલાવનારે બંને સંભાળવા પડે. `fakeFetch` `fetch` ની નકલ કરે છે; app માં સાચું `fetch` આપશો.',
      },
    },
    {
      type: 'code',
      code: `type Result<T> = { ok: true; data: T } | { ok: false; error: string };
type Fetcher = (url: string) => Promise<Response>;

interface City {
  name: string;
}

function isCity(value: unknown): value is City {
  return typeof value === 'object' && value !== null &&
    'name' in value && typeof value.name === 'string';
}

async function getCity(fetcher: Fetcher, url: string): Promise<Result<City>> {
  try {
    const response = await fetcher(url);
    if (!response.ok) {
      return { ok: false, error: \`HTTP \${response.status}\` };
    }
    const data: unknown = await response.json();
    return isCity(data) ? { ok: true, data } : { ok: false, error: 'Unexpected data' };
  } catch {
    return { ok: false, error: 'Request or JSON failed' };
  }
}

const fakeFetch: Fetcher = async (url) => {
  if (url.endsWith('/1')) return new Response('{ "name": "Surat" }');
  if (url.endsWith('/2')) return new Response('{ "title": "?" }');
  if (url.endsWith('/3')) return new Response('<html>');
  return new Response('', { status: 404 });
};

async function main() {
  for (const id of [1, 2, 3, 4]) {
    const result = await getCity(fakeFetch, \`https://example.com/cities/\${id}\`);
    console.log(id, result.ok ? result.data.name : result.error);
  }
}

main();`,
      output: `1 Surat
2 Unexpected data
3 Request or JSON failed
4 HTTP 404`,
    },
    {
      type: 'tip',
      text: {
        en: 'Validate at the edge, where data enters your program. Inside, the types can then be trusted.',
        gu: 'Data program માં પ્રવેશે ત્યાં જ validate કરો. પછી અંદર types પર ભરોસો કરી શકાય.',
      },
    },
  ],
  questions: [],
};
