import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-intro',
  title: { en: 'What is JavaScript', gu: 'JavaScript શું છે' },
  summary: { en: 'Meet the language of the web and run your first program.', gu: 'Web ની ભાષાને ઓળખો અને તમારો પહેલો program ચલાવો.' },
  difficulty: 'Easy',
  minutes: 12,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**JavaScript** is a programming language. It was made to add behaviour to web pages: react to a click, check a form, load new data without reloading the page. Today it also runs outside the browser, for example on servers.',
        gu: '**JavaScript** એક programming language છે. તે web page માં હલનચલન ઉમેરવા બની હતી: click પર કંઈક કરવું, form તપાસવું, page reload કર્યા વગર નવો data લાવવો. આજે તે browser ની બહાર પણ ચાલે છે, જેમ કે server પર.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'HTML gives a page its content and CSS gives it its look. Neither of them can make decisions. JavaScript can: "if the password is too short, show a message".',
        gu: 'HTML page ને content આપે છે અને CSS તેને દેખાવ આપે છે. બેમાંથી કોઈ નિર્ણય લઈ શકતું નથી. JavaScript લઈ શકે છે: "password ટૂંકો હોય તો message બતાવો".',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a house. HTML is the walls and rooms, CSS is the paint, and JavaScript is the electricity: press a switch and something happens.',
        gu: 'એક ઘર વિચારો. HTML એટલે દીવાલો અને ઓરડા, CSS એટલે રંગકામ, અને JavaScript એટલે વીજળી: switch દબાવો અને કંઈક થાય.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'A program called a **JavaScript engine** reads your code and runs it. You do not compile a file yourself first. The engine is built into every browser and into **Node.js**.',
        gu: '**JavaScript engine** નામનો program તમારો કોડ વાંચીને ચલાવે છે. તમારે પહેલાં જાતે file compile કરવી પડતી નથી. Engine દરેક browser માં અને **Node.js** માં પહેલેથી હોય છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Where to run', gu: 'ક્યાં ચલાવવું' },
        { en: 'How', gu: 'કેવી રીતે' },
        { en: 'Good for', gu: 'શેના માટે સારું' },
      ],
      rows: [
        [{ en: 'Browser console', gu: 'Browser console' }, { en: 'Press `F12` and open the Console tab.', gu: '`F12` દબાવી Console tab ખોલો.' }, { en: 'Quick tries.', gu: 'ઝડપી પ્રયોગ.' }],
        [{ en: 'Web page', gu: 'Web page' }, { en: 'A `<script>` tag in an HTML file.', gu: 'HTML file માં `<script>` tag.' }, { en: 'Real websites.', gu: 'સાચી websites.' }],
        [{ en: 'Node.js', gu: 'Node.js' }, { en: 'Type `node file.js` in a terminal.', gu: 'Terminal માં `node file.js` લખો.' }, { en: 'Practice, tools and servers.', gu: 'Practice, tools અને servers.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Anything interactive on a web page.', gu: 'Web page પર કોઈ પણ interactive કામ.' },
        { en: 'Server programs and command line tools with Node.js.', gu: 'Node.js થી server programs અને command line tools.' },
        { en: 'As the base for **TypeScript**, Angular, React and Vue.', gu: '**TypeScript**, Angular, React અને Vue ના પાયા તરીકે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking JavaScript and Java are the same. They are two different languages with similar names.', gu: 'JavaScript અને Java એક જ છે એમ માનવું. નામ મળતાં આવે છે, પણ બંને અલગ ભાષાઓ છે.' },
        { en: 'Ignoring capital letters. `console.log` works, `Console.Log` does not.', gu: 'Capital અક્ષરો પર ધ્યાન ન આપવું. `console.log` ચાલે, `Console.Log` ન ચાલે.' },
        { en: 'Using `document` in Node.js. It exists only in the browser.', gu: 'Node.js માં `document` વાપરવું. તે ફક્ત browser માં હોય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first line', gu: 'ઉદાહરણ 1: તમારી પહેલી line' } },
    {
      type: 'p',
      text: {
        en: '`console.log` prints a value. You can paste this into the browser console.',
        gu: '`console.log` value print કરે છે. આ તમે browser console માં paste કરી શકો છો.',
      },
    },
    {
      type: 'code',
      code: `console.log('Hello, JavaScript!');
console.log(5 + 3);
console.log('Marks:', 87);`,
      output: `Hello, JavaScript!
8
Marks: 87`,
    },
    { type: 'h', text: { en: 'Example 2: Run a file with Node.js', gu: 'ઉદાહરણ 2: Node.js થી file ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'Save `console.log("I ran from a file");` in `hello.js`, then type these commands in a terminal. Your version number can be different.',
        gu: '`hello.js` માં `console.log("I ran from a file");` save કરો, પછી terminal માં આ commands લખો. તમારો version number અલગ હોઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `node --version
node hello.js`,
      output: `v24.19.0
I ran from a file`,
    },
    { type: 'h', text: { en: 'Example 3: Store values and reuse them', gu: 'ઉદાહરણ 3: Value સાચવો અને ફરી વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'Give values a name, then build a sentence with a **template string** written between backticks.',
        gu: 'Value ને નામ આપો, પછી backticks વચ્ચે લખાતી **template string** થી વાક્ય બનાવો.',
      },
    },
    {
      type: 'code',
      code: `const shopName = 'Patel Stores';
const price = 40;
const quantity = 3;

console.log(\`Welcome to \${shopName}\`);
console.log(\`Total: \${price * quantity} rupees\`);`,
      output: `Welcome to Patel Stores
Total: 120 rupees`,
    },
    { type: 'h', text: { en: 'Example 4: JavaScript inside a web page', gu: 'ઉદાહરણ 4: Web page ની અંદર JavaScript' } },
    {
      type: 'p',
      text: {
        en: 'Save this as `index.html` and open it in a browser. The page shows the heading and a button. Each click changes the heading to "You clicked the button".',
        gu: 'આને `index.html` નામે save કરી browser માં ખોલો. Page પર heading અને button દેખાશે. Click કરતાં heading બદલાઈને "You clicked the button" થશે.',
      },
    },
    {
      type: 'code',
      code: `<!DOCTYPE html>
<html>
  <body>
    <h1 id="title">Hello</h1>
    <button id="btn">Click me</button>

    <script type="module">
      const title = document.getElementById('title');
      const button = document.getElementById('btn');

      button.addEventListener('click', () => {
        title.textContent = 'You clicked the button';
      });
    </script>
  </body>
</html>`,
    },
    {
      type: 'p',
      text: {
        en: '`type="module"` turns on modern rules and runs the script after the page is read, so the elements already exist.',
        gu: '`type="module"` આધુનિક નિયમો ચાલુ કરે છે અને page વંચાયા પછી script ચલાવે છે, એટલે elements પહેલેથી હાજર હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A small shop bill', gu: 'ઉદાહરણ 5: દુકાનનું નાનું bill' } },
    {
      type: 'p',
      text: {
        en: 'A taste of what comes next: a list, a loop, a condition and a total. You do not need to understand every part yet.',
        gu: 'આગળ શું આવશે તેની ઝલક: list, loop, condition અને કુલ રકમ. હમણાં દરેક ભાગ સમજવો જરૂરી નથી.',
      },
    },
    {
      type: 'code',
      code: `const items = [
  { name: 'Rice', price: 60, qty: 2 },
  { name: 'Oil', price: 150, qty: 1 },
  { name: 'Sugar', price: 45, qty: 2 },
];

let total = 0;

for (const item of items) {
  const amount = item.price * item.qty;
  console.log(\`\${item.name}: \${amount}\`);
  total += amount;
}

console.log(\`Total: \${total}\`);

if (total > 300) {
  console.log('You get free delivery');
}`,
      output: `Rice: 120
Oil: 150
Sugar: 90
Total: 360
You get free delivery`,
    },
    {
      type: 'tip',
      text: {
        en: 'Type the examples yourself and change the numbers. You learn much faster by breaking and fixing code than by only reading it.',
        gu: 'ઉદાહરણો જાતે type કરો અને સંખ્યાઓ બદલો. ફક્ત વાંચવા કરતાં કોડ બગાડીને સુધારવાથી ઘણું ઝડપથી શીખાય છે.',
      },
    },
  ],
  questions: [],
};
