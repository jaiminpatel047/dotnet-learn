import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-events',
  title: { en: 'Events and Delegation', gu: 'Events અને Delegation' },
  summary: {
    en: 'React to clicks and typing, and handle many elements with one listener.',
    gu: 'Click અને typing પર પ્રતિક્રિયા આપો, અને એક જ listener થી ઘણા elements સંભાળો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **event** is a message that something happened: a click, a key press, a form submit. An **event listener** is your function that the browser calls when it happens.',
        gu: '**Event** એ કંઈક થયાનો સંદેશ છે: click, key press, form submit. **Event listener** એ તમારું function છે, જેને તે બને ત્યારે browser call કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without events a page can only be looked at. Events let it answer the user.',
        gu: 'Events વગર page ફક્ત જોઈ શકાય. Events થી તે user ને જવાબ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A doorbell: you do not keep opening the door to check. You wait, and when the bell rings you act. With **delegation**, one watchman at the society gate handles visitors for all flats, instead of one watchman per door.',
        gu: 'Doorbell: તમે વારંવાર દરવાજો ખોલીને જોતા નથી. રાહ જુઓ છો, અને bell વાગે ત્યારે ઊઠો છો. **Delegation** એટલે દરેક દરવાજે અલગ ચોકીદારને બદલે society ના gate પર એક ચોકીદાર બધા flats ના મહેમાનો સંભાળે.',
      },
    },
    { type: 'h', text: { en: 'How it works: bubbling', gu: 'તે કેવી રીતે કામ કરે છે: bubbling' } },
    {
      type: 'p',
      text: {
        en: 'A click on a button also reaches its parent, then the parent of that, up to `document`. This is called **bubbling**. So a listener on a parent can hear clicks of all its children, even ones added later.',
        gu: 'Button પરનો click તેના parent સુધી, પછી તેના parent સુધી, એમ `document` સુધી પહોંચે છે. તેને **bubbling** કહે છે. એટલે parent પરનો listener બધા children ના click સાંભળી શકે, પછીથી ઉમેરાયેલાના પણ.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'On the event object', gu: 'Event object પર' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`target`', gu: '`target`' }, { en: 'The element where it actually happened.', gu: 'જ્યાં ખરેખર ઘટના બની તે element.' }],
        [{ en: '`currentTarget`', gu: '`currentTarget`' }, { en: 'The element whose listener is running.', gu: 'જેનો listener ચાલે છે તે element.' }],
        [{ en: '`preventDefault()`', gu: '`preventDefault()`' }, { en: 'Stops the browser\'s own action, such as reloading on submit.', gu: 'Browser નું પોતાનું કામ રોકે છે, જેમ કે submit પર reload.' }],
        [{ en: '`stopPropagation()`', gu: '`stopPropagation()`' }, { en: 'Stops the event from bubbling further.', gu: 'Event ને આગળ bubble થતું રોકે છે.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The samples need a browser, so no output is shown. Each one says what you will see.',
        gu: 'આ samples માટે browser જોઈએ, એટલે output બતાવ્યું નથી. દરેકમાં શું દેખાશે તે લખ્યું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `addEventListener("click", save())`. This calls `save` at once. Pass `save` without brackets.', gu: '`addEventListener("click", save())` લખવું. તે `save` ને તરત call કરે છે. કૌંસ વગર `save` આપો.' },
        { en: 'Forgetting `preventDefault()` on a form, so the page reloads.', gu: 'Form પર `preventDefault()` ભૂલી જવું, જેથી page reload થાય.' },
        { en: 'Using a `div` as a button. A real `button` also works with the keyboard.', gu: '`div` ને button તરીકે વાપરવું. સાચું `button` keyboard થી પણ ચાલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A click counter', gu: 'ઉદાહરણ 1: Click counter' } },
    {
      type: 'p',
      text: {
        en: 'Each click raises the number on the button: "Clicked 1 times", "Clicked 2 times".',
        gu: 'દરેક click પર button પરનો આંકડો વધે છે: "Clicked 1 times", "Clicked 2 times".',
      },
    },
    {
      type: 'code',
      code: `// HTML: <button id="count">Click me</button>

const button = document.querySelector('#count');
let clicks = 0;

button.addEventListener('click', () => {
  clicks++;
  button.textContent = \`Clicked \${clicks} times\`;
});`,
    },
    { type: 'h', text: { en: 'Example 2: Typing and keys', gu: 'ઉદાહરણ 2: Typing અને keys' } },
    {
      type: 'p',
      text: {
        en: 'The letter count updates while you type. Pressing Escape clears the box.',
        gu: 'તમે લખો તેમ અક્ષરોની ગણતરી બદલાય છે. Escape દબાવતાં box ખાલી થાય છે.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <input id="message" maxlength="50"> <p id="left">50 left</p>

const input = document.querySelector('#message');
const left = document.querySelector('#left');

function update() {
  left.textContent = \`\${50 - input.value.length} left\`;
}

input.addEventListener('input', update);

input.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    input.value = '';
    update();
  }
});`,
    },
    { type: 'h', text: { en: 'Example 3: Handle a form', gu: 'ઉદાહરણ 3: Form સંભાળો' } },
    {
      type: 'p',
      text: {
        en: 'The page does not reload. It shows either a welcome message or a warning.',
        gu: 'Page reload થતું નથી. તે સ્વાગત સંદેશ અથવા ચેતવણી બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <form id="join"><input name="student"><button>Join</button></form>
// HTML: <p id="result"></p>

const form = document.querySelector('#join');
const result = document.querySelector('#result');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = new FormData(form).get('student').trim();
  result.textContent = name ? \`Welcome, \${name}\` : 'Name is required';

  if (name) form.reset();
});`,
    },
    { type: 'h', text: { en: 'Example 4: Delegation for a to-do list', gu: 'ઉદાહરણ 4: To-do list માટે delegation' } },
    {
      type: 'p',
      text: {
        en: 'One listener on the `ul` removes any item whose button is clicked, including items added after the page loaded.',
        gu: '`ul` પરનો એક જ listener, જે item ના button પર click થાય તેને કાઢે છે, page load પછી ઉમેરાયેલી items પણ.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <ul id="todos"></ul> <button id="add">Add task</button>

const todos = document.querySelector('#todos');
let number = 0;

document.querySelector('#add').addEventListener('click', () => {
  const item = document.createElement('li');
  item.textContent = \`Task \${++number} \`;

  const remove = document.createElement('button');
  remove.textContent = 'Remove';
  remove.className = 'remove';

  item.append(remove);
  todos.append(item);
});

todos.addEventListener('click', (event) => {
  const button = event.target.closest('button.remove');
  if (!button) return;

  button.closest('li').remove();
});`,
    },
    {
      type: 'p',
      text: {
        en: '`closest` walks up from the clicked element until it finds a match. Clicks on anything else are ignored.',
        gu: '`closest` click થયેલા element થી ઉપર ચઢીને મળતું element શોધે છે. બીજી કોઈ જગ્યાના click અવગણાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A menu with cleanup', gu: 'ઉદાહરણ 5: Cleanup વાળું menu' } },
    {
      type: 'p',
      text: {
        en: 'The menu opens with the button and closes on an outside click or Escape. `AbortController` removes both extra listeners together.',
        gu: 'Button થી menu ખૂલે છે અને બહાર click કે Escape થી બંધ થાય છે. `AbortController` બંને વધારાના listeners એક સાથે કાઢે છે.',
      },
    },
    {
      type: 'code',
      code: `// HTML: <button id="open">Menu</button> <div id="menu" hidden>Home | Help</div>

const openButton = document.querySelector('#open');
const menu = document.querySelector('#menu');

openButton.addEventListener('click', () => {
  if (!menu.hidden) return;
  menu.hidden = false;

  const controller = new AbortController();
  const { signal } = controller;

  const close = () => {
    menu.hidden = true;
    controller.abort();
  };

  document.addEventListener(
    'click',
    (event) => {
      if (!menu.contains(event.target) && event.target !== openButton) close();
    },
    { signal },
  );

  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape') close();
    },
    { signal },
  );
});`,
    },
    {
      type: 'tip',
      text: {
        en: 'Add `{ once: true }` as the third argument when a listener should run only one time.',
        gu: 'Listener ફક્ત એક જ વાર ચલાવવો હોય તો ત્રીજા argument તરીકે `{ once: true }` આપો.',
      },
    },
  ],
  questions: [],
};
