import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-storage',
  title: { en: 'localStorage, sessionStorage and Cookies', gu: 'localStorage, sessionStorage અને Cookies' },
  summary: {
    en: 'Keep small pieces of data in the browser and know what must never be stored there.',
    gu: 'Browser માં નાનો data સાચવો અને ત્યાં શું કદી ન રાખવું તે જાણો.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'The browser gives each website a small place to keep data on the user\'s device. The three common ways are **localStorage**, **sessionStorage** and **cookies**.',
        gu: 'Browser દરેક website ને user ના device પર data રાખવા નાની જગ્યા આપે છે. તેની ત્રણ સામાન્ય રીતો છે: **localStorage**, **sessionStorage** અને **cookies**.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Variables are lost when the page reloads. Storage remembers things such as the chosen theme, the language or a half-filled form.',
        gu: 'Page reload થાય ત્યારે variables ભૂંસાઈ જાય છે. Storage પસંદ કરેલી theme, ભાષા કે અડધું ભરેલું form જેવી વાતો યાદ રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '`localStorage` is a diary kept in your drawer: it stays. `sessionStorage` is a note on a slip that you throw away when you leave. A cookie is a visitor badge that you show at the reception every time you pass.',
        gu: '`localStorage` ખાનામાં રાખેલી ડાયરી છે: તે રહે છે. `sessionStorage` ચિઠ્ઠી પરની નોંધ છે, જે જતી વખતે ફેંકી દો છો. Cookie એ visitor badge છે, જે reception પરથી પસાર થતાં દરેક વખતે બતાવો છો.',
      },
    },
    { type: 'h', text: { en: 'The difference', gu: 'ફરક' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'localStorage', gu: 'localStorage' },
        { en: 'sessionStorage', gu: 'sessionStorage' },
        { en: 'Cookie', gu: 'Cookie' },
      ],
      rows: [
        [{ en: 'Lives', gu: 'ક્યાં સુધી' }, { en: 'Until removed', gu: 'કાઢો ત્યાં સુધી' }, { en: 'Until the tab closes', gu: 'Tab બંધ થાય ત્યાં સુધી' }, { en: 'Until it expires', gu: 'Expire થાય ત્યાં સુધી' }],
        [{ en: 'Size', gu: 'માપ' }, { en: 'A few MB', gu: 'થોડા MB' }, { en: 'A few MB', gu: 'થોડા MB' }, { en: 'About 4 KB each', gu: 'દરેક લગભગ 4 KB' }],
        [{ en: 'Sent to server', gu: 'Server ને મોકલાય' }, { en: 'No', gu: 'ના' }, { en: 'No', gu: 'ના' }, { en: 'Yes, with requests', gu: 'હા, requests સાથે' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Never store passwords, card numbers, API keys or other secrets in `localStorage`, `sessionStorage` or a cookie made by JavaScript. Any script on the page, including injected harmful code, can read them. A login cookie should be set by the server with `HttpOnly`, `Secure` and `SameSite`.',
        gu: 'Password, card number, API key કે બીજા secrets `localStorage`, `sessionStorage` કે JavaScript થી બનાવેલી cookie માં કદી ન રાખો. Page પરની કોઈ પણ script, ઘૂસાડેલો નુકસાનકારક કોડ પણ, તે વાંચી શકે. Login cookie server એ `HttpOnly`, `Secure` અને `SameSite` સાથે set કરવી જોઈએ.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'These samples need a browser, so no output is shown. Run them in the browser console and look under Application (or Storage) in the developer tools.',
        gu: 'આ samples માટે browser જોઈએ, એટલે output બતાવ્યું નથી. તેને browser console માં ચલાવો અને developer tools માં Application (અથવા Storage) નીચે જુઓ.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Saving an object directly. Only strings are stored, so you get `[object Object]`. Use `JSON.stringify`.', gu: 'Object સીધો સાચવવો. ફક્ત strings સચવાય છે, એટલે `[object Object]` મળે. `JSON.stringify` વાપરો.' },
        { en: 'Treating `"false"` as `false`. It is a non-empty string, so it counts as true.', gu: '`"false"` ને `false` માનવું. તે ખાલી નથી તેવું string છે, એટલે true ગણાય.' },
        { en: 'Trusting stored data. The user can edit it at any time.', gu: 'સાચવેલા data પર ભરોસો કરવો. User તેને ગમે ત્યારે બદલી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Save and read', gu: 'ઉદાહરણ 1: સાચવો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'The console shows `Asha`, then `null` after the value is removed.',
        gu: 'Console `Asha` બતાવે છે, અને value કાઢ્યા પછી `null`.',
      },
    },
    {
      type: 'code',
      code: `localStorage.setItem('studentName', 'Asha');
console.log(localStorage.getItem('studentName'));

localStorage.removeItem('studentName');
console.log(localStorage.getItem('studentName'));`,
    },
    { type: 'h', text: { en: 'Example 2: Remember the theme', gu: 'ઉદાહરણ 2: Theme યાદ રાખો' } },
    {
      type: 'p',
      text: {
        en: 'The button switches between light and dark. After a reload the last choice is still there.',
        gu: 'Button light અને dark વચ્ચે બદલે છે. Reload પછી પણ છેલ્લી પસંદગી રહે છે.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <style>body.dark { background: #222; color: #eee; }</style>
// HTML: <button id="theme">Change theme</button>

function apply(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
}

apply(localStorage.getItem('theme') ?? 'light');

document.querySelector('#theme').addEventListener('click', () => {
  const next = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  apply(next);
});`,
    },
    { type: 'h', text: { en: 'Example 3: Keep a form draft', gu: 'ઉદાહરણ 3: Form નો draft સાચવો' } },
    {
      type: 'p',
      text: {
        en: 'Type something and reload: the text is still in the box. Closing the tab forgets it.',
        gu: 'કંઈક લખીને reload કરો: લખાણ box માં જ રહે છે. Tab બંધ કરતાં ભૂંસાઈ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <textarea id="feedback"></textarea>

const box = document.querySelector('#feedback');

box.value = sessionStorage.getItem('draft') ?? '';

box.addEventListener('input', () => {
  sessionStorage.setItem('draft', box.value);
});`,
    },
    { type: 'h', text: { en: 'Example 4: Store a list safely', gu: 'ઉદાહરણ 4: List સલામત રીતે સાચવો' } },
    {
      type: 'p',
      text: {
        en: 'Small helpers convert to JSON and back. Broken data or a full storage does not crash the app.',
        gu: 'નાના helpers JSON માં અને પાછા ફેરવે છે. બગડેલો data કે ભરાયેલું storage app ને બંધ કરતું નથી.',
      },
    },
    {
      type: 'code',
      code: `function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

const cart = load('cart', []);
cart.push({ name: 'Notebook', count: 2 });
console.log(save('cart', cart), load('cart', []));`,
    },
    {
      type: 'p',
      text: {
        en: 'Each time you run it, the list in the console grows by one item.',
        gu: 'દરેક વખતે ચલાવતાં console માંની list માં એક item વધે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Cookies', gu: 'ઉદાહરણ 5: Cookies' } },
    {
      type: 'p',
      text: {
        en: 'A preference cookie for seven days. Open the page through a local server, because cookies do not work reliably from a file on disk.',
        gu: 'સાત દિવસ માટેની preference cookie. Page local server દ્વારા ખોલો, કારણ કે disk પરની file માંથી cookies ભરોસાપાત્ર રીતે ચાલતી નથી.',
      },
    },
    {
      type: 'code',
      code: `const sevenDays = 7 * 24 * 60 * 60;

document.cookie = \`lang=\${encodeURIComponent('gu')}; max-age=\${sevenDays}; path=/; SameSite=Lax\`;

function readCookie(name) {
  const pair = document.cookie
    .split('; ')
    .find((part) => part.startsWith(\`\${name}=\`));
  return pair ? decodeURIComponent(pair.slice(name.length + 1)) : null;
}

console.log(readCookie('lang'));

document.cookie = 'lang=; max-age=0; path=/';
console.log(readCookie('lang'));`,
    },
    {
      type: 'p',
      text: {
        en: 'The console shows `gu` and then `null`. JavaScript cannot see `HttpOnly` cookies at all, which is exactly why login cookies use it.',
        gu: 'Console `gu` અને પછી `null` બતાવે છે. JavaScript `HttpOnly` cookies જોઈ જ શકતું નથી, અને login cookies તે એટલે જ વાપરે છે.',
      },
    },
  ],
  questions: [],
};
