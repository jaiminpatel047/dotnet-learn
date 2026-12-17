import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-declarations',
  title: { en: 'Modules and declaration files', gu: 'Modules અને declaration files' },
  summary: { en: 'Split code into files, and describe the types of JavaScript code with `.d.ts` files.', gu: 'Code ને files માં વહેંચો, અને `.d.ts` files થી JavaScript code ના types વર્ણવો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **module** is a file that has `import` or `export`. Its names are private unless exported. A **declaration file** (`.d.ts`) holds only types: it says what exists, without any working code.',
        gu: '**Module** એ `import` કે `export` વાળી file છે. Export ન કરેલાં નામ private રહે છે. **Declaration file** (`.d.ts`) માં ફક્ત types હોય છે: શું છે તે કહે છે, ચાલતો code હોતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One huge file is hard to read and names clash. Modules keep things apart. Declaration files let TypeScript check your use of a library that was written in JavaScript.',
        gu: 'એક મોટી file વાંચવી અઘરી છે અને નામ અથડાય છે. Modules બધું અલગ રાખે છે. Declaration files થી JavaScript માં લખેલી library નો તમારો વપરાશ TypeScript ચકાસી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A module is a shop: only what is on the counter (exported) can be bought. A declaration file is the menu card of a restaurant: it lists dishes and prices, but you cannot eat the card.',
        gu: 'Module એક દુકાન છે: counter પર મૂકેલું (export કરેલું) જ ખરીદી શકાય. Declaration file restaurant નું menu card છે: વાનગી અને ભાવ લખ્યા છે, પણ card ખાઈ ન શકાય.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Many packages ship their own `.d.ts` files. For others, try `npm install -D @types/name`.', gu: 'ઘણા packages પોતાની `.d.ts` files સાથે આવે છે. બીજા માટે `npm install -D @types/name` અજમાવો.' },
        { en: '`declare` means "this exists somewhere else, trust me". It produces no JavaScript.', gu: '`declare` એટલે "આ બીજે ક્યાંક છે, ભરોસો રાખો". તેનાથી કોઈ JavaScript બનતું નથી.' },
        { en: '`import type` imports only a type, and is removed from the output.', gu: '`import type` ફક્ત type import કરે છે, અને output માંથી નીકળી જાય છે.' },
        { en: 'With Node ES modules, write the `.js` ending in the import even though your file is `.ts`. Bundlers, as used by Angular, allow leaving it out.', gu: 'Node ES modules માં તમારી file `.ts` હોય તો પણ import માં `.js` લખો. Angular માં વપરાતા bundlers તે છોડવા દે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A wrong declaration file is not checked against the JavaScript. The code compiles and then fails at run time.', gu: 'ખોટી declaration file ને JavaScript સાથે સરખાવાતી નથી. Code compile થાય છે અને run time માં fail થાય છે.' },
        { en: 'A file without `import` or `export` may share its names with all such files. Then you see "duplicate identifier" errors.', gu: '`import` કે `export` વગરની file નાં નામ આવી બધી files સાથે ભળી શકે. પછી "duplicate identifier" errors આવે.' },
        { en: 'Writing `declare module \'some-lib\';` alone silences errors but makes everything `any`.', gu: 'ફક્ત `declare module \'some-lib\';` લખવાથી errors શાંત થાય, પણ બધું `any` બની જાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Export and import', gu: 'ઉદાહરણ 1: Export અને import' } },
    {
      type: 'p',
      text: {
        en: 'The comment `// file:` marks where each file starts. `round` is not exported, so it stays private.',
        gu: '`// file:` comment દરેક file ની શરૂઆત બતાવે છે. `round` export નથી, એટલે private રહે છે.',
      },
    },
    {
      type: 'code',
      code: `// file: money.ts
function round(value: number): number {
  return Math.round(value * 100) / 100;
}

export const GST = 0.18;

export function withTax(price: number): number {
  return round(price * (1 + GST));
}

// file: main.ts
import { GST, withTax } from './money.js';

console.log(GST);
console.log(withTax(250));`,
      output: `0.18
295`,
    },
    { type: 'h', text: { en: 'Example 2: Default export and type import', gu: 'ઉદાહરણ 2: Default export અને type import' } },
    {
      type: 'p',
      text: {
        en: 'A file can have one default export. `import type` makes it clear that `Item` is only a type.',
        gu: 'File માં એક default export હોઈ શકે. `import type` સ્પષ્ટ કરે છે કે `Item` ફક્ત type છે.',
      },
    },
    {
      type: 'code',
      code: `// file: stack.ts
export interface Item {
  label: string;
}

export default class Stack {
  private items: Item[] = [];

  push(item: Item): void {
    this.items.push(item);
  }

  pop(): Item | undefined {
    return this.items.pop();
  }
}

// file: main.ts
import Stack from './stack.js';
import type { Item } from './stack.js';

const stack = new Stack();
const first: Item = { label: 'plate 1' };

stack.push(first);
stack.push({ label: 'plate 2' });

console.log(stack.pop()?.label);`,
      output: `plate 2`,
    },
    { type: 'h', text: { en: 'Example 3: One door with re-exports', gu: 'ઉદાહરણ 3: Re-exports થી એક દરવાજો' } },
    {
      type: 'p',
      text: {
        en: 'An `index.ts` file can collect exports from several files, so other code imports from one place.',
        gu: '`index.ts` file ઘણી files ના exports ભેગા કરી શકે, જેથી બાકીનો code એક જગ્યાએથી import કરે.',
      },
    },
    {
      type: 'code',
      code: `// file: circle.ts
export const circleArea = (r: number) => Math.round(3.14 * r * r);

// file: square.ts
export const squareArea = (side: number) => side * side;

// file: index.ts
export * from './circle.js';
export { squareArea as areaOfSquare } from './square.js';

// file: main.ts
import * as shapes from './index.js';

console.log(shapes.circleArea(2));
console.log(shapes.areaOfSquare(3));`,
      output: `13
9`,
    },
    { type: 'h', text: { en: 'Example 4: Types for a JavaScript file', gu: 'ઉદાહરણ 4: JavaScript file માટે types' } },
    {
      type: 'p',
      text: {
        en: 'Here `slug.js` is old JavaScript. The `slug.d.ts` file next to it, with the same name, gives it types.',
        gu: 'અહીં `slug.js` જૂનું JavaScript છે. તેની બાજુમાં એ જ નામની `slug.d.ts` file તેને types આપે છે.',
      },
    },
    {
      type: 'code',
      code: `// file: slug.js
export function toSlug(title) {
  return title.toLowerCase().trim().split(' ').join('-');
}

// file: slug.d.ts
export declare function toSlug(title: string): string;

// file: main.ts
import { toSlug } from './slug.js';

console.log(toSlug('My First Lesson'));

// toSlug(42);  // TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.`,
      output: `my-first-lesson`,
    },
    { type: 'h', text: { en: 'Example 5: Describe a global value', gu: 'ઉદાહરણ 5: Global value નું વર્ણન' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes a script tag or the host page creates a global. A global declaration tells TypeScript about it. Here `setup.js` plays the part of that outside script.',
        gu: 'ક્યારેક script tag કે host page global બનાવે છે. Global declaration TypeScript ને તેની જાણ કરે છે. અહીં `setup.js` તે બહારની script નું કામ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `// file: setup.js
globalThis.appConfig = { name: 'School Portal', apiUrl: 'https://example.com/api' };

// file: globals.d.ts
declare var appConfig: {
  readonly name: string;
  readonly apiUrl: string;
};

// file: main.ts
/// <reference path="./globals.d.ts" />
import './setup.js';

console.log(appConfig.name);
console.log(new URL(appConfig.apiUrl).hostname);

// console.log(appConfig.version);  // TS2339: Property 'version' does not exist on type`,
      output: `School Portal
example.com`,
    },
    {
      type: 'p',
      text: {
        en: 'In a real project the `include` setting in `tsconfig.json` picks up `globals.d.ts`, so the `reference` line is not needed.',
        gu: 'સાચા project માં `tsconfig.json` ની `include` setting `globals.d.ts` લઈ લે છે, એટલે `reference` line ની જરૂર નથી.',
      },
    },
  ],
  questions: [],
};
