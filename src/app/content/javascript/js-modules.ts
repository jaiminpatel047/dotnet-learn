import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-modules',
  title: { en: 'ES Modules', gu: 'ES Modules' },
  summary: {
    en: 'Split your code into files and share it with export and import.',
    gu: 'કોડને files માં વહેંચો અને export તથા import વડે share કરો.',
  },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **module** is a JavaScript file with its own private space. Nothing inside it is visible to other files unless you `export` it, and another file must `import` it to use it.',
        gu: '**Module** એટલે પોતાની ખાનગી જગ્યા વાળી JavaScript file. તમે `export` ન કરો ત્યાં સુધી અંદરનું કશું બીજી files ને દેખાતું નથી, અને વાપરવા માટે બીજી file એ તેને `import` કરવું પડે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One file with 5000 lines is hard to read, and two parts may use the same variable name by accident. Modules keep each job in its own file and make the connections visible at the top of the file.',
        gu: '5000 lines વાળી એક file વાંચવી અઘરી છે, અને બે ભાગ ભૂલથી એક જ variable નામ વાપરી શકે. Modules દરેક કામને તેની પોતાની file માં રાખે છે અને files વચ્ચેના સંબંધ file ની શરૂઆતમાં જ દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of shops in a market. Each shop has a back room that customers cannot enter, and a counter where it offers some items. `export` puts an item on the counter; `import` is buying it.',
        gu: 'બજારની દુકાનો વિચારો. દરેક દુકાનમાં અંદરનો ઓરડો હોય છે જ્યાં ગ્રાહક જઈ ન શકે, અને એક counter જ્યાં અમુક વસ્તુઓ મળે. `export` વસ્તુને counter પર મૂકે છે; `import` એટલે તે ખરીદવી.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Export', gu: 'Export' },
        { en: 'Matching import', gu: 'તેને અનુરૂપ import' },
      ],
      rows: [
        [{ en: '`export const tax = 5;`', gu: '`export const tax = 5;`' }, { en: '`import { tax } from \'./a.js\';`', gu: '`import { tax } from \'./a.js\';`' }],
        [{ en: '`export default class Cart {}`', gu: '`export default class Cart {}`' }, { en: '`import Cart from \'./a.js\';`', gu: '`import Cart from \'./a.js\';`' }],
        [{ en: 'Many named exports', gu: 'ઘણા named exports' }, { en: '`import * as a from \'./a.js\';`', gu: '`import * as a from \'./a.js\';`' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: 'In a browser, load the first file with `<script type="module" src="main.js">`.', gu: 'Browser માં પહેલી file `<script type="module" src="main.js">` થી load કરો.' },
        { en: 'In Node.js, use the `.mjs` extension or write `"type": "module"` in `package.json`.', gu: 'Node.js માં `.mjs` extension વાપરો અથવા `package.json` માં `"type": "module"` લખો.' },
        { en: 'A module runs only **once**, even if many files import it. It always runs in strict mode.', gu: 'ઘણી files import કરે તો પણ module **એક જ વાર** ચાલે છે. તે હંમેશા strict mode માં ચાલે છે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'In the examples below, a comment such as `// math.js` marks where a new file begins. We run `main.js`.',
        gu: 'નીચેના ઉદાહરણોમાં `// math.js` જેવી comment બતાવે છે કે નવી file ક્યાંથી શરૂ થાય છે. આપણે `main.js` ચલાવીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Leaving out `./` or the `.js` extension. The browser and Node.js need the full relative path.', gu: '`./` અથવા `.js` extension ભૂલી જવું. Browser અને Node.js ને પૂરો relative path જોઈએ.' },
        { en: 'Using `{ }` for a default export, or leaving it out for a named export.', gu: 'Default export માટે `{ }` વાપરવા, અથવા named export માટે ન વાપરવા.' },
        { en: 'Opening the HTML file directly from disk. Browsers block modules there; use a local dev server.', gu: 'HTML file સીધી disk પરથી ખોલવી. ત્યાં browser modules રોકે છે; local dev server વાપરો.' },
        { en: 'Trying to assign a new value to an imported name. Imports are read-only.', gu: 'Import કરેલા નામને નવી value આપવાનો પ્રયાસ કરવો. Imports read-only હોય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Named exports', gu: 'ઉદાહરણ 1: Named exports' } },
    {
      type: 'p',
      text: {
        en: 'The names in `{ }` must match the exported names.',
        gu: '`{ }` માંના નામ export કરેલા નામ સાથે મળવા જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `// math.js
export const PI = 3.14;

export function area(radius) {
  return PI * radius * radius;
}

// main.js
import { PI, area } from './math.js';

console.log(PI);
console.log(area(10));`,
      output: `3.14
314`,
    },
    { type: 'h', text: { en: 'Example 2: Default export and renaming', gu: 'ઉદાહરણ 2: Default export અને નામ બદલવું' } },
    {
      type: 'p',
      text: {
        en: 'A file can have one `default` export, and the importer picks its name. A named import can be renamed with `as`.',
        gu: 'એક file માં એક `default` export હોઈ શકે, અને import કરનાર તેનું નામ પસંદ કરે છે. Named import નું નામ `as` થી બદલી શકાય.',
      },
    },
    {
      type: 'code',
      code: `// greet.js
export default function greet(name) {
  return \`Hello, \${name}\`;
}

export const version = '1.0';

// main.js
import sayHello, { version as greetVersion } from './greet.js';

console.log(sayHello('Asha'));
console.log(greetVersion);`,
      output: `Hello, Asha
1.0`,
    },
    { type: 'h', text: { en: 'Example 3: Private state in a module', gu: 'ઉદાહરણ 3: Module માં ખાનગી state' } },
    {
      type: 'p',
      text: {
        en: 'Variables that are not exported stay private. An imported value also stays live: it shows the latest value.',
        gu: 'Export ન કરેલા variables ખાનગી રહે છે. Import કરેલી value જીવંત પણ રહે છે: તે છેલ્લી value બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `// counter.js
const secretStep = 5;
export let count = 0;

export function increase() {
  count += secretStep;
}

// main.js
import * as counter from './counter.js';

console.log(counter.count);
counter.increase();
console.log(counter.count);
console.log(counter.secretStep);`,
      output: `0
5
undefined`,
    },
    { type: 'h', text: { en: 'Example 4: A module runs once', gu: 'ઉદાહરણ 4: Module એક જ વાર ચાલે' } },
    {
      type: 'p',
      text: {
        en: 'Two files import the same settings file. It runs one time and both see the same object.',
        gu: 'બે files એક જ settings file import કરે છે. તે એક વાર ચાલે છે અને બંનેને એક જ object દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `// config.js
console.log('config loaded');
export const config = { theme: 'light' };

// dark.js
import { config } from './config.js';
config.theme = 'dark';

// main.js
import './dark.js';
import { config } from './config.js';

console.log(config.theme);`,
      output: `config loaded
dark`,
    },
    {
      type: 'p',
      text: {
        en: 'The imported name `config` cannot be reassigned, but the properties inside the object can still change.',
        gu: 'Import કરેલા નામ `config` ને ફરી assign ન કરી શકાય, પણ object ની અંદરની properties બદલી શકાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Loading a module only when needed', gu: 'ઉદાહરણ 5: જરૂર પડે ત્યારે જ module load કરવું' } },
    {
      type: 'p',
      text: {
        en: '`import()` with brackets loads a file while the program runs and returns a promise. A large report feature can stay unloaded until the user asks for it.',
        gu: 'કૌંસ વાળું `import()` program ચાલતો હોય ત્યારે file load કરે છે અને promise પાછું આપે છે. મોટું report feature user માગે ત્યાં સુધી load કર્યા વગર રહી શકે.',
      },
    },
    {
      type: 'code',
      code: `// report.js
console.log('report module loaded');

export function build(sales) {
  const total = sales.reduce((sum, value) => sum + value, 0);
  return \`Total sales: \${total}\`;
}

// main.js
const wantsReport = true;
console.log('app started');

if (wantsReport) {
  const report = await import('./report.js');
  console.log(report.build([100, 250, 50]));
}`,
      output: `app started
report module loaded
Total sales: 400`,
    },
    {
      type: 'tip',
      text: {
        en: '`await` at the top level of a file, as in Example 5, is allowed only inside modules.',
        gu: 'ઉદાહરણ 5 ની જેમ file ના સૌથી ઉપરના સ્તરે `await` લખવાની છૂટ ફક્ત modules માં છે.',
      },
    },
  ],
  questions: [],
};
