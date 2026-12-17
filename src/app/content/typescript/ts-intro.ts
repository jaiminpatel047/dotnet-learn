import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-intro',
  title: { en: 'What is TypeScript?', gu: 'TypeScript શું છે?' },
  summary: {
    en: 'Learn what TypeScript adds to JavaScript and how to turn a .ts file into a running program.',
    gu: 'TypeScript JavaScript માં શું ઉમેરે છે અને .ts file ને ચાલતા program માં કેવી રીતે ફેરવવી તે શીખો.',
  },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**TypeScript** is JavaScript plus **types**. A type is a description of a value, such as "this is a number" or "this is text". Almost every JavaScript program is already close to valid TypeScript, and TypeScript files end with `.ts`.',
        gu: '**TypeScript** એટલે JavaScript અને સાથે **types**. Type એ value નું વર્ણન છે, જેમ કે "આ number છે" અથવા "આ text છે". લગભગ દરેક JavaScript program થોડા ફેરફારથી TypeScript બની જાય છે, અને TypeScript files `.ts` થી પૂરી થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'JavaScript lets you write `"5" * "abc"` or call a function that does not exist, and you find out only when that line runs. TypeScript reads your code **before** it runs and points at such mistakes. Your editor also uses the types to suggest names while you type.',
        gu: 'JavaScript તમને `"5" * "abc"` લખવા દે છે અથવા ન હોય તેવું function call કરવા દે છે, અને એ line ચાલે ત્યારે જ ખબર પડે છે. TypeScript code **ચાલે તે પહેલાં** વાંચીને આવી ભૂલો બતાવે છે. તમારું editor પણ types ની મદદથી લખતી વખતે નામ સૂચવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like a teacher who checks your answer sheet **before** you hand it in. The mistakes are shown while you can still fix them, not after the result is out.',
        gu: 'આ એવું છે કે paper જમા કરાવતા **પહેલાં** કોઈ શિક્ષક તમારી answer sheet તપાસી આપે. ભૂલો સુધારવાનો સમય હોય ત્યારે જ દેખાય, result આવ્યા પછી નહીં.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'You write code in a `.ts` file.', gu: 'તમે `.ts` file માં code લખો છો.' },
        { en: 'The **compiler**, a program called `tsc`, checks the types.', gu: '**Compiler**, એટલે કે `tsc` નામનો program, types તપાસે છે.' },
        { en: '`tsc` writes a `.js` file with the types removed. This step is called **compiling**.', gu: '`tsc` types કાઢીને `.js` file બનાવે છે. આ પગલાને **compiling** કહે છે.' },
        { en: 'The browser or **Node.js** runs the `.js` file. Types do not exist while the program runs.', gu: 'Browser અથવા **Node.js** એ `.js` file ચલાવે છે. Program ચાલે ત્યારે types હોતા નથી.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use TypeScript for any project that will grow, live for a long time or have more than one developer. For a ten-line throwaway script, plain JavaScript is fine.',
        gu: 'જે project મોટો થવાનો હોય, લાંબો સમય ચાલવાનો હોય અથવા એકથી વધુ developer હોય તેમાં TypeScript વાપરો. દસ line ની કામચલાઉ script માટે સાદું JavaScript પૂરતું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking types protect the program **while it runs**. They are checked only at compile time.', gu: 'એમ માનવું કે types program **ચાલતો હોય ત્યારે** રક્ષણ આપે છે. તે ફક્ત compile વખતે તપાસાય છે.' },
        { en: 'Editing the generated `.js` file. The next compile overwrites it. Change the `.ts` file.', gu: 'બનેલી `.js` file માં ફેરફાર કરવો. આગલી compile તેને ફરી લખી નાખે છે. `.ts` file બદલો.' },
        { en: 'Ignoring compile errors because the `.js` file was still created. By default `tsc` writes output even when there are errors.', gu: '`.js` file બની ગઈ એટલે compile errors અવગણવી. Default રીતે errors હોય તો પણ `tsc` output લખે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first program', gu: 'ઉદાહરણ 1: તમારો પહેલો program' } },
    {
      type: 'p',
      text: {
        en: 'The part `: string` and `: number` is the new thing. The rest is ordinary JavaScript.',
        gu: '`: string` અને `: number` વાળો ભાગ નવો છે. બાકી બધું સાદું JavaScript છે.',
      },
    },
    {
      type: 'code',
      code: `const language: string = 'TypeScript';
const lessons: number = 20;

console.log(\`Learning \${language} in \${lessons} lessons\`);`,
      output: `Learning TypeScript in 20 lessons`,
    },
    { type: 'h', text: { en: 'Example 2: Install, compile and run', gu: 'ઉદાહરણ 2: Install, compile અને run' } },
    {
      type: 'p',
      text: {
        en: 'First install **Node.js**. Then run these commands in a terminal inside your project folder. Save the code of Example 1 as `hello.ts`.',
        gu: 'પહેલાં **Node.js** install કરો. પછી project folder માં terminal ખોલીને આ commands ચલાવો. ઉદાહરણ 1 નો code `hello.ts` નામે save કરો.',
      },
    },
    {
      type: 'code',
      code: `npm install --save-dev typescript   # add the compiler to this project
npx tsc --version                   # check that it works
npx tsc hello.ts                    # creates hello.js
node hello.js                       # runs the JavaScript`,
    },
    {
      type: 'p',
      text: {
        en: 'Recent versions of Node.js can also run a simple file with `node hello.ts`. Node only removes the types and does **not check** them, so you still need `tsc`.',
        gu: 'Node.js ના નવા versions `node hello.ts` થી સાદી file સીધી પણ ચલાવી શકે છે. Node ફક્ત types કાઢે છે, તેને **તપાસતું નથી**, એટલે `tsc` ની જરૂર તો રહે જ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: What the compiler produces', gu: 'ઉદાહરણ 3: Compiler શું બનાવે છે' } },
    {
      type: 'p',
      text: {
        en: 'Here is a `.ts` file. The box under it shows the `.js` file that `tsc` creates from it (not the printed result).',
        gu: 'અહીં એક `.ts` file છે. તેની નીચેના box માં `tsc` એ તેમાંથી બનાવેલી `.js` file છે (print થતું પરિણામ નહીં).',
      },
    },
    {
      type: 'code',
      code: `type Money = number;

function addTax(price: Money, rate: number): Money {
  return price + (price * rate) / 100;
}

console.log(addTax(200, 5));`,
      output: `"use strict";
function addTax(price, rate) {
    return price + (price * rate) / 100;
}
console.log(addTax(200, 5));`,
    },
    {
      type: 'p',
      text: {
        en: 'The `type Money` line and every `: type` part are gone. Running the JavaScript prints `210`.',
        gu: '`type Money` વાળી line અને દરેક `: type` ભાગ નીકળી ગયા છે. આ JavaScript ચલાવતાં `210` print થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: The compiler catches a mistake', gu: 'ઉદાહરણ 4: Compiler ભૂલ પકડે છે' } },
    {
      type: 'p',
      text: {
        en: 'Remove the `//` from the commented line and compile. `tsc` reports the message written below it.',
        gu: 'Comment કરેલી line પરથી `//` કાઢીને compile કરો. `tsc` તેની નીચે લખેલો message બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `const title = 'Maths';

console.log(title.toUpperCase());

// console.log(title.toUpercase());
// error TS2551: Property 'toUpercase' does not exist on type '"Maths"'. Did you mean 'toUpperCase'?`,
      output: `MATHS`,
    },
    {
      type: 'p',
      text: {
        en: 'It found the spelling mistake and even suggested the right name. We did not write any type here: TypeScript worked it out from the value.',
        gu: 'તેણે spelling ની ભૂલ પકડી અને સાચું નામ પણ સૂચવ્યું. અહીં આપણે કોઈ type લખ્યો નથી: TypeScript એ value પરથી જાતે સમજી લીધો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Settings in tsconfig.json', gu: 'ઉદાહરણ 5: tsconfig.json માં settings' } },
    {
      type: 'p',
      text: {
        en: 'Real projects do not list files by hand. They keep the settings in a file named `tsconfig.json`. Put your `.ts` files in `src` and run just `npx tsc`.',
        gu: 'સાચા projects માં files ના નામ હાથથી લખાતા નથી. Settings `tsconfig.json` નામની file માં રહે છે. `.ts` files `src` માં રાખો અને ફક્ત `npx tsc` ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "strict": true,
    "noEmitOnError": true,
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"]
}`,
    },
    {
      type: 'list',
      items: [
        { en: '`target` is the JavaScript version to produce.', gu: '`target` એટલે કયા JavaScript version માં output બનાવવું.' },
        { en: '`strict` turns on the careful checks.', gu: '`strict` ઝીણવટભરી તપાસ ચાલુ કરે છે.' },
        { en: '`noEmitOnError` stops the `.js` files from being written when there is an error.', gu: '`noEmitOnError` error હોય ત્યારે `.js` files લખવાનું રોકે છે.' },
        { en: '`outDir` is the folder for the `.js` files.', gu: '`outDir` એ `.js` files માટેનું folder છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'While learning, run `npx tsc --watch`. It compiles again every time you save.',
        gu: 'શીખતી વખતે `npx tsc --watch` ચલાવો. તમે save કરો ત્યારે દરેક વખતે ફરી compile થશે.',
      },
    },
  ],
  questions: [],
};
