import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-dom',
  title: { en: 'The DOM', gu: 'DOM' },
  summary: {
    en: 'Find, change, add and remove parts of a web page with JavaScript.',
    gu: 'JavaScript વડે web page ના ભાગ શોધો, બદલો, ઉમેરો અને કાઢો.',
  },
  difficulty: 'Easy',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'The **DOM** (Document Object Model) is the browser\'s live picture of your page as a tree of objects. Every tag becomes a **node** that JavaScript can read and change. When you change the tree, the screen changes.',
        gu: '**DOM** (Document Object Model) એ browser માં તમારા page નું objects ના tree તરીકેનું જીવંત ચિત્ર છે. દરેક tag એક **node** બને છે, જેને JavaScript વાંચી અને બદલી શકે. Tree બદલો એટલે screen બદલાય.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'HTML alone is fixed. With the DOM you can show a new message, add an item to a list or hide a form, all without loading the page again.',
        gu: 'એકલું HTML સ્થિર છે. DOM વડે તમે page ફરી load કર્યા વગર નવો સંદેશ બતાવી શકો, list માં item ઉમેરી શકો કે form છુપાવી શકો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'HTML is like the printed plan of a house. The DOM is the real house built from it. You can repaint a room or add a chair in the house without reprinting the plan.',
        gu: 'HTML એ ઘરના છાપેલા નકશા જેવું છે. DOM એ તેના પરથી બનેલું સાચું ઘર છે. નકશો ફરી છાપ્યા વગર તમે ઘરમાં રંગ બદલી શકો કે ખુરશી ઉમેરી શકો.',
      },
    },
    { type: 'h', text: { en: 'The tree', gu: 'Tree' } },
    {
      type: 'p',
      text: {
        en: 'A page with a heading and a list of two fruits looks like this: `document` holds `html`, which holds `head` and `body`. `body` holds `h1` and `ul`, and `ul` holds two `li` nodes.',
        gu: 'Heading અને બે ફળની list વાળું page આવું હોય છે: `document` માં `html`, તેમાં `head` અને `body`. `body` માં `h1` અને `ul`, અને `ul` માં બે `li` nodes.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Task', gu: 'કામ' },
        { en: 'Tool', gu: 'Tool' },
      ],
      rows: [
        [{ en: 'Find one element', gu: 'એક element શોધવું' }, { en: '`document.querySelector`', gu: '`document.querySelector`' }],
        [{ en: 'Find all matches', gu: 'બધા મળતા શોધવા' }, { en: '`document.querySelectorAll`', gu: '`document.querySelectorAll`' }],
        [{ en: 'Change text', gu: 'લખાણ બદલવું' }, { en: '`textContent`', gu: '`textContent`' }],
        [{ en: 'Change looks', gu: 'દેખાવ બદલવો' }, { en: '`classList`, `style`', gu: '`classList`, `style`' }],
        [{ en: 'Create and add', gu: 'બનાવવું અને ઉમેરવું' }, { en: '`createElement`, `append`', gu: '`createElement`, `append`' }],
        [{ en: 'Delete', gu: 'કાઢવું' }, { en: '`remove`', gu: '`remove`' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The samples need a browser, so no console output is shown. Put the HTML from the first comment in a page, load the script with `<script type="module">`, and compare the screen with the description.',
        gu: 'આ samples માટે browser જોઈએ, એટલે console output બતાવ્યું નથી. પહેલી comment માંનું HTML page માં મૂકો, script ને `<script type="module">` થી load કરો, અને screen ને વર્ણન સાથે સરખાવો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running the script before the elements exist. A module script waits for the page; a plain script in `head` does not.', gu: 'Elements બને તે પહેલાં script ચલાવવી. Module script page ની રાહ જુએ છે; `head` માંની સાદી script નહીં.' },
        { en: 'Putting user text into `innerHTML`. It can run harmful code (**XSS**). Use `textContent`.', gu: 'User નું લખાણ `innerHTML` માં મૂકવું. તેનાથી નુકસાનકારક કોડ ચાલી શકે (**XSS**). `textContent` વાપરો.' },
        { en: 'Forgetting that `querySelector` returns `null` when nothing matches.', gu: 'કશું ન મળે ત્યારે `querySelector` `null` પાછું આપે છે તે ભૂલી જવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Change some text', gu: 'ઉદાહરણ 1: લખાણ બદલો' } },
    {
      type: 'p',
      text: {
        en: 'The heading changes from "Hello" to "Welcome, Asha".',
        gu: 'Heading "Hello" માંથી "Welcome, Asha" બને છે.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <h1 id="title">Hello</h1>

const title = document.querySelector('#title');
title.textContent = 'Welcome, Asha';`,
    },
    { type: 'h', text: { en: 'Example 2: Style with classes', gu: 'ઉદાહરણ 2: Classes થી style' } },
    {
      type: 'p',
      text: {
        en: 'The failing marks turn red and bold. The passing marks stay as they were.',
        gu: 'નાપાસના ગુણ લાલ અને bold થાય છે. પાસના ગુણ જેમના તેમ રહે છે.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <style>.fail { color: red; font-weight: bold; }</style>
// HTML: <p class="mark">78</p> <p class="mark">30</p> <p class="mark">91</p>

const marks = document.querySelectorAll('.mark');

for (const mark of marks) {
  if (Number(mark.textContent) < 35) {
    mark.classList.add('fail');
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Keeping the colours in CSS and only switching classes is cleaner than setting `style` in JavaScript.',
        gu: 'રંગો CSS માં રાખીને ફક્ત classes બદલવી, JavaScript માં `style` મૂકવા કરતાં વધુ સુઘડ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Build a list from data', gu: 'ઉદાહરણ 3: Data પરથી list બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Three bullet points appear: Mango, Banana and Apple.',
        gu: 'ત્રણ bullet દેખાય છે: Mango, Banana અને Apple.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <ul id="fruits"></ul>

const fruits = ['Mango', 'Banana', 'Apple'];
const list = document.querySelector('#fruits');

const items = fruits.map((fruit) => {
  const item = document.createElement('li');
  item.textContent = fruit;
  return item;
});

list.replaceChildren(...items);`,
    },
    { type: 'h', text: { en: 'Example 4: Read a form value safely', gu: 'ઉદાહરણ 4: Form ની value સલામત રીતે વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'The text of the input appears below it as a greeting. Even if the input holds tags, they are shown as plain letters.',
        gu: 'Input નું લખાણ નીચે અભિવાદન તરીકે દેખાય છે. Input માં tags હોય તો પણ તે સાદા અક્ષરો તરીકે દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <input id="name" value="<b>Ravi</b>"> <p id="greeting"></p>

const input = document.querySelector('#name');
const greeting = document.querySelector('#greeting');

const name = input.value.trim();

greeting.textContent = name ? \`Hello, \${name}\` : 'Please type your name';`,
    },
    { type: 'h', text: { en: 'Example 5: A small cart table', gu: 'ઉદાહરણ 5: નાનું cart table' } },
    {
      type: 'p',
      text: {
        en: 'The page shows a row for each item and "Total: Rs.150" below. The item with count 0 is left out.',
        gu: 'Page દરેક item ની એક row અને નીચે "Total: Rs.150" બતાવે છે. 0 count વાળી item છોડી દેવાય છે.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <table><tbody id="rows"></tbody></table> <p id="total"></p>

const cart = [
  { name: 'Pen', price: 10, count: 3 },
  { name: 'Book', price: 120, count: 1 },
  { name: 'Eraser', price: 5, count: 0 },
];

function cell(text) {
  const td = document.createElement('td');
  td.textContent = text;
  return td;
}

const rows = document.querySelector('#rows');
let total = 0;

for (const { name, price, count } of cart) {
  if (count === 0) continue;

  const row = document.createElement('tr');
  row.dataset.name = name;
  row.append(cell(name), cell(count), cell(price * count));
  rows.append(row);
  total += price * count;
}

document.querySelector('#total').textContent = \`Total: Rs.\${total}\`;`,
    },
    {
      type: 'tip',
      text: {
        en: 'Frameworks such as Angular update the DOM for you, but knowing the DOM helps you understand what they do.',
        gu: 'Angular જેવા frameworks તમારા વતી DOM update કરે છે, પણ DOM જાણવાથી તે શું કરે છે તે સમજાય છે.',
      },
    },
  ],
  questions: [],
};
