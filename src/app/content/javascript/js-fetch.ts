import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-fetch',
  title: { en: 'fetch and Calling APIs', gu: 'fetch અને APIs call કરવા' },
  summary: {
    en: 'Read and send data over HTTP with fetch, and handle failures properly.',
    gu: 'fetch વડે HTTP પર data મેળવો અને મોકલો, અને નિષ્ફળતા યોગ્ય રીતે સંભાળો.',
  },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`fetch` is the built-in function for sending HTTP requests. You give it a URL and it returns a promise of a **response**. It works in browsers and in modern Node.js.',
        gu: '`fetch` એ HTTP requests મોકલવાનું built-in function છે. તમે URL આપો અને તે **response** નું promise પાછું આપે છે. તે browsers અને આધુનિક Node.js માં ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Most apps keep their data on a server. To show a list of students or save an order, the page has to ask the server through an **API**, usually with JSON.',
        gu: 'મોટા ભાગની apps નો data server પર હોય છે. વિદ્યાર્થીઓની યાદી બતાવવા કે order સાચવવા page ને **API** દ્વારા server ને પૂછવું પડે છે, સામાન્ય રીતે JSON માં.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like ordering through a waiter. You say what you want, the waiter goes to the kitchen, and comes back with the dish or with "not available". Either way the waiter returned; you must check what he brought.',
        gu: 'આ waiter દ્વારા order આપવા જેવું છે. તમે શું જોઈએ તે કહો, waiter રસોડામાં જાય, અને વાનગી કે "નથી" લઈને પાછો આવે. બંને રીતે waiter પાછો આવ્યો; તે શું લાવ્યો તે તમારે તપાસવું પડે.',
      },
    },
    { type: 'h', text: { en: 'Parts of a request and response', gu: 'Request અને response ના ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`method`', gu: '`method`' }, { en: '`GET` reads, `POST` creates, `PUT` or `PATCH` changes, `DELETE` removes.', gu: '`GET` વાંચે, `POST` બનાવે, `PUT` કે `PATCH` બદલે, `DELETE` કાઢે.' }],
        [{ en: '`headers`', gu: '`headers`' }, { en: 'Extra information, such as `Content-Type`.', gu: 'વધારાની માહિતી, જેમ કે `Content-Type`.' }],
        [{ en: '`body`', gu: '`body`' }, { en: 'The data you send, often made with `JSON.stringify`.', gu: 'તમે મોકલો તે data, ઘણી વાર `JSON.stringify` થી બનાવેલો.' }],
        [{ en: '`response.ok`', gu: '`response.ok`' }, { en: '`true` for status 200 to 299.', gu: 'Status 200 થી 299 માટે `true`.' }],
        [{ en: '`response.json()`', gu: '`response.json()`' }, { en: 'Reads the body as JSON. It also returns a promise.', gu: 'Body ને JSON તરીકે વાંચે છે. તે પણ promise પાછું આપે છે.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'To keep the examples runnable without the internet, each one starts a tiny server on your own computer with Node.js. In a real app that part is replaced by the server of the API.',
        gu: 'ઉદાહરણો internet વગર ચાલે તે માટે, દરેક ઉદાહરણ Node.js વડે તમારા જ computer પર નાનું server શરૂ કરે છે. સાચી app માં તે ભાગની જગ્યાએ API નું server હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Expecting `fetch` to throw on 404 or 500. It does not; check `response.ok`.', gu: '404 કે 500 પર `fetch` error આપશે એમ માનવું. તે આપતું નથી; `response.ok` તપાસો.' },
        { en: 'Forgetting the second `await` on `response.json()`.', gu: '`response.json()` પરનું બીજું `await` ભૂલી જવું.' },
        { en: 'Putting a secret API key in browser code. Anyone can read it; keep secrets on your server.', gu: 'Browser ના કોડમાં secret API key મૂકવી. કોઈ પણ વાંચી શકે; secrets તમારા server પર રાખો.' },
        { en: 'Ignoring CORS. A browser blocks reading another site unless that server allows it.', gu: 'CORS અવગણવું. બીજી site નું server છૂટ ન આપે ત્યાં સુધી browser તે વાંચવા દેતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A simple GET', gu: 'ઉદાહરણ 1: સાદો GET' } },
    {
      type: 'p',
      text: {
        en: 'Start the server, request a page and read it as text.',
        gu: 'Server શરૂ કરો, page માગો અને તેને text તરીકે વાંચો.',
      },
    },
    {
      type: 'code',
      code: `import { createServer } from 'node:http';

const server = createServer((req, res) => res.end('Hello from the server'));
await new Promise((resolve) => server.listen(0, resolve));
const url = \`http://localhost:\${server.address().port}\`;

const response = await fetch(url);
console.log(response.status);
console.log(response.ok);
console.log(await response.text());

server.close();`,
      output: `200
true
Hello from the server`,
    },
    { type: 'h', text: { en: 'Example 2: Read JSON', gu: 'ઉદાહરણ 2: JSON વાંચો' } },
    {
      type: 'p',
      text: {
        en: '`response.json()` turns the body into a JavaScript array.',
        gu: '`response.json()` body ને JavaScript array માં ફેરવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { createServer } from 'node:http';

const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify([{ name: 'Asha', marks: 78 }, { name: 'Ravi', marks: 45 }]));
});
await new Promise((resolve) => server.listen(0, resolve));
const base = \`http://localhost:\${server.address().port}\`;

const response = await fetch(\`\${base}/students\`);
console.log(response.headers.get('content-type'));

const students = await response.json();
for (const student of students) {
  console.log(\`\${student.name}: \${student.marks}\`);
}

server.close();`,
      output: `application/json
Asha: 78
Ravi: 45`,
    },
    { type: 'h', text: { en: 'Example 3: Status codes', gu: 'ઉદાહરણ 3: Status codes' } },
    {
      type: 'p',
      text: {
        en: 'A missing page is still a successful `fetch`. A small helper turns bad statuses into errors.',
        gu: 'ન મળતું page પણ `fetch` માટે તો સફળ જ છે. નાનું helper ખરાબ status ને error માં ફેરવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { createServer } from 'node:http';

const server = createServer((req, res) => {
  res.statusCode = req.url === '/books' ? 200 : 404;
  res.end(res.statusCode === 200 ? '["Maths"]' : 'Not found');
});
await new Promise((resolve) => server.listen(0, resolve));
const base = \`http://localhost:\${server.address().port}\`;

async function getJson(path) {
  const response = await fetch(base + path);
  if (!response.ok) {
    throw new Error(\`Request failed with status \${response.status}\`);
  }
  return response.json();
}

for (const path of ['/books', '/pens']) {
  try {
    console.log(await getJson(path));
  } catch (error) {
    console.log(error.message);
  }
}

server.close();`,
      output: `[ 'Maths' ]
Request failed with status 404`,
    },
    { type: 'h', text: { en: 'Example 4: Send data with POST', gu: 'ઉદાહરણ 4: POST થી data મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'Set the method, the `Content-Type` header and a JSON string as the body.',
        gu: 'Method, `Content-Type` header અને body તરીકે JSON string આપો.',
      },
    },
    {
      type: 'code',
      code: `import { createServer } from 'node:http';

const server = createServer(async (req, res) => {
  let text = '';
  for await (const chunk of req) text += chunk;
  console.log(\`server got \${req.method} \${req.url} \${text}\`);
  res.statusCode = 201;
  res.end(JSON.stringify({ id: 101, ...JSON.parse(text) }));
});
await new Promise((resolve) => server.listen(0, resolve));
const base = \`http://localhost:\${server.address().port}\`;

const response = await fetch(\`\${base}/orders\`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ item: 'Notebook', count: 3 }),
});

console.log(response.status);
console.log(await response.json());

server.close();`,
      output: `server got POST /orders {"item":"Notebook","count":3}
201
{ id: 101, item: 'Notebook', count: 3 }`,
    },
    { type: 'h', text: { en: 'Example 5: Query values and a time limit', gu: 'ઉદાહરણ 5: Query values અને સમય મર્યાદા' } },
    {
      type: 'p',
      text: {
        en: '`URLSearchParams` encodes the search text safely. `AbortSignal.timeout` cancels a request that takes too long.',
        gu: '`URLSearchParams` search લખાણને સલામત રીતે encode કરે છે. `AbortSignal.timeout` બહુ સમય લેતી request cancel કરે છે.',
      },
    },
    {
      type: 'code',
      code: `import { createServer } from 'node:http';

const server = createServer((req, res) => {
  const delay = req.url.startsWith('/slow') ? 1000 : 0;
  setTimeout(() => res.end(\`you asked for \${req.url}\`), delay);
});
await new Promise((resolve) => server.listen(0, resolve));
const base = \`http://localhost:\${server.address().port}\`;

async function search(path, params) {
  const query = new URLSearchParams(params);
  try {
    const response = await fetch(\`\${base}\${path}?\${query}\`, {
      signal: AbortSignal.timeout(200),
    });
    return await response.text();
  } catch (error) {
    return error.name === 'TimeoutError' ? 'The server took too long' : 'Network problem';
  }
}

console.log(await search('/find', { q: 'tea & coffee', page: 2 }));
console.log(await search('/slow', { q: 'sugar' }));

server.close();
server.closeAllConnections();`,
      output: `you asked for /find?q=tea+%26+coffee&page=2
The server took too long`,
    },
    {
      type: 'tip',
      text: {
        en: 'In a real page always show three things to the user: loading, the data, or a clear error message.',
        gu: 'સાચા page માં user ને હંમેશા ત્રણ સ્થિતિ બતાવો: loading, data, અથવા સ્પષ્ટ error સંદેશ.',
      },
    },
  ],
  questions: [],
};
