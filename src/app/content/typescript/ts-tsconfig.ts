import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-tsconfig',
  title: { en: 'tsconfig and strict mode', gu: 'tsconfig અને strict mode' },
  summary: { en: 'Control how TypeScript checks and compiles your project, and why strict mode matters.', gu: 'TypeScript તમારા project ને કેવી રીતે ચકાસે અને compile કરે તે નક્કી કરો, અને strict mode કેમ જરૂરી છે તે જાણો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`tsconfig.json` is the settings file of a TypeScript project. It says which files belong to the project, how strictly to check them and what JavaScript to produce. `npx tsc --init` creates a starting file.',
        gu: '`tsconfig.json` TypeScript project ની settings file છે. કઈ files project ની છે, કેટલી કડકાઈથી ચકાસવી અને કેવું JavaScript બનાવવું તે કહે છે. `npx tsc --init` શરૂઆતની file બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without it, every person on a team might compile in a different way. With it, the editor, your computer and the build server follow the same rules.',
        gu: 'તેના વગર team ની દરેક વ્યક્તિ અલગ રીતે compile કરી શકે. તેની સાથે editor, તમારું computer અને build server એક જ નિયમો પાળે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like the rule sheet for an exam hall: what is allowed, what is checked, where to submit. **Strict mode** is the careful examiner who does not let small doubts pass.',
        gu: 'તે exam hall ની નિયમાવલી જેવું છે: શું ચાલે, શું ચકાસાય, ક્યાં જમા કરવું. **Strict mode** એ ચોકસાઈ વાળો examiner છે, જે નાની શંકા પણ જવા દેતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Important settings and TypeScript 6 defaults', gu: 'મહત્વની settings અને TypeScript 6 ના defaults' } },
    {
      type: 'table',
      head: [
        { en: 'Option', gu: 'Option' },
        { en: 'Default in TypeScript 6', gu: 'TypeScript 6 માં default' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`strict`', gu: '`strict`' }, { en: '`true`', gu: '`true`' }, { en: 'Turns on the main safety checks.', gu: 'મુખ્ય safety checks ચાલુ કરે છે.' }],
        [{ en: '`target`', gu: '`target`' }, { en: 'Latest yearly version (`es2025` for 6.0)', gu: 'છેલ્લું વાર્ષિક version (6.0 માટે `es2025`)' }, { en: 'Which JavaScript version to write.', gu: 'કયા JavaScript version માં લખવું.' }],
        [{ en: '`module`', gu: '`module`' }, { en: '`esnext`', gu: '`esnext`' }, { en: 'How `import` and `export` are written.', gu: '`import` અને `export` કેવી રીતે લખાય.' }],
        [{ en: '`types`', gu: '`types`' }, { en: '`[]` (none)', gu: '`[]` (કંઈ નહીં)' }, { en: 'Which `@types` packages load globally.', gu: 'કયા `@types` packages globally load થાય.' }],
        [{ en: '`rootDir`', gu: '`rootDir`' }, { en: 'Folder of `tsconfig.json`', gu: '`tsconfig.json` વાળું folder' }, { en: 'Top folder of your source files.', gu: 'Source files નું ઉપરનું folder.' }],
        [{ en: '`noUncheckedIndexedAccess`', gu: '`noUncheckedIndexedAccess`' }, { en: '`false`, not part of `strict`', gu: '`false`, `strict` નો ભાગ નથી' }, { en: 'Array items may be `undefined`.', gu: 'Array ની item `undefined` હોઈ શકે.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Older guides say `strict` is off by default. That changed in TypeScript 6. TypeScript 6 also deprecates old choices such as `target: es5`, `moduleResolution: node10` and `baseUrl`, so do not copy them from old projects.',
        gu: 'જૂની guides કહે છે કે `strict` default માં બંધ હોય છે. TypeScript 6 માં તે બદલાયું છે. TypeScript 6 `target: es5`, `moduleResolution: node10` અને `baseUrl` જેવા જૂના વિકલ્પો deprecated પણ કરે છે, એટલે જૂના projects માંથી તે copy ન કરો.',
      },
    },
    { type: 'h', text: { en: 'What strict turns on', gu: 'strict શું ચાલુ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '`strictNullChecks`: `null` and `undefined` must be handled.', gu: '`strictNullChecks`: `null` અને `undefined` સંભાળવા પડે.' },
        { en: '`noImplicitAny`: a value may not silently become `any`.', gu: '`noImplicitAny`: કોઈ value ચૂપચાપ `any` ન બની શકે.' },
        { en: '`strictPropertyInitialization`: class properties must get a value.', gu: '`strictPropertyInitialization`: class properties ને value મળવી જ જોઈએ.' },
        { en: '`useUnknownInCatchVariables`: the `error` in `catch` is `unknown`.', gu: '`useUnknownInCatchVariables`: `catch` નું `error` `unknown` હોય છે.' },
        { en: 'A few more checks on function types, `this` and `bind`/`call`/`apply`.', gu: 'Function types, `this` અને `bind`/`call`/`apply` પર બીજા થોડા checks.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Turning `strict` off to silence errors. The bugs stay; only the warning goes.', gu: 'Errors શાંત કરવા `strict` બંધ કરવું. Bugs રહે છે; ફક્ત ચેતવણી જાય છે.' },
        { en: 'Running `tsc app.ts` in a folder that has `tsconfig.json`. TypeScript 6 stops with error `TS5112`. Run plain `tsc` instead.', gu: '`tsconfig.json` વાળા folder માં `tsc app.ts` ચલાવવું. TypeScript 6 `TS5112` error સાથે અટકે છે. સાદું `tsc` ચલાવો.' },
        { en: 'In Node projects, `process` is not found until you install `@types/node` and add `"types": ["node"]`.', gu: 'Node project માં `@types/node` install કરીને `"types": ["node"]` ન ઉમેરો ત્યાં સુધી `process` મળતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A small tsconfig.json', gu: 'ઉદાહરણ 1: નાનું tsconfig.json' } },
    {
      type: 'p',
      text: {
        en: 'Source files live in `src` and the JavaScript goes to `dist`. Comments are allowed in this file.',
        gu: 'Source files `src` માં છે અને JavaScript `dist` માં જાય છે. આ file માં comments લખી શકાય.',
      },
    },
    {
      type: 'code',
      code: `{
  "compilerOptions": {
    "rootDir": "./src",   // where your .ts files are
    "outDir": "./dist",   // where the .js files go
    "target": "es2022",
    "module": "nodenext",
    "strict": true
  },
  "include": ["src"]
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Run `npx tsc` to compile, or `npx tsc --noEmit` to only check for errors.',
        gu: 'Compile કરવા `npx tsc`, અને ફક્ત errors ચકાસવા `npx tsc --noEmit` ચલાવો.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Null checks', gu: 'ઉદાહરણ 2: Null checks' } },
    {
      type: 'p',
      text: {
        en: '`find` may return `undefined`. Strict mode will not let you use the result before checking it.',
        gu: '`find` `undefined` આપી શકે. Strict mode ચકાસ્યા વગર પરિણામ વાપરવા દેતો નથી.',
      },
    },
    {
      type: 'code',
      code: `const users = [{ id: 1, name: 'Asha' }];

function nameOf(id: number): string {
  const user = users.find((u) => u.id === id);
  // return user.name;  // TS18048: 'user' is possibly 'undefined'.
  return user?.name ?? 'Unknown';
}

console.log(nameOf(1));
console.log(nameOf(9));`,
      output: `Asha
Unknown`,
    },
    { type: 'h', text: { en: 'Example 3: No hidden any', gu: 'ઉદાહરણ 3: છુપું any નહીં' } },
    {
      type: 'p',
      text: {
        en: 'A parameter without a type is an error. In `catch`, check what was thrown before reading it.',
        gu: 'Type વગરનું parameter error છે. `catch` માં શું throw થયું તે વાંચતા પહેલાં ચકાસો.',
      },
    },
    {
      type: 'code',
      code: `// function half(value) { return value / 2; }  // TS7006: Parameter 'value' implicitly has an 'any' type.

function twice(value: number): number {
  return value * 2;
}

try {
  JSON.parse('not json');
} catch (error) {
  // console.log(error.name);  // TS18046: 'error' is of type 'unknown'.
  if (error instanceof Error) {
    console.log(error.name);
  }
}

console.log(twice(21));`,
      output: `SyntaxError
42`,
    },
    { type: 'h', text: { en: 'Example 4: An extra check for arrays', gu: 'ઉદાહરણ 4: Arrays માટે વધારાનો check' } },
    {
      type: 'p',
      text: {
        en: 'This needs `"noUncheckedIndexedAccess": true`. Then reading by position gives "value or `undefined`".',
        gu: 'આ માટે `"noUncheckedIndexedAccess": true` જોઈએ. પછી position થી વાંચતાં "value અથવા `undefined`" મળે છે.',
      },
    },
    {
      type: 'code',
      code: `const queue: string[] = ['Ravi'];

const second = queue[1]; // string | undefined

// console.log(second.toUpperCase());  // TS18048: 'second' is possibly 'undefined'.

console.log(second?.toUpperCase() ?? 'Queue has no second person');

for (const person of queue) {
  console.log(person.toUpperCase());
}`,
      output: `Queue has no second person
RAVI`,
    },
    { type: 'h', text: { en: 'Example 5: Shared base with extends', gu: 'ઉદાહરણ 5: extends થી સામાન્ય base' } },
    {
      type: 'p',
      text: {
        en: 'A bigger repository keeps the common rules in one base file. Each app extends it and changes only what differs.',
        gu: 'મોટી repository સામાન્ય નિયમો એક base file માં રાખે છે. દરેક app તેને extend કરીને ફક્ત અલગ હોય તે બદલે છે.',
      },
    },
    {
      type: 'code',
      code: `// file: tsconfig.base.json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "skipLibCheck": true
  }
}

// file: api/tsconfig.json
{
  "extends": "../tsconfig.base.json",
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "sourceMap": true
  },
  "include": ["src"]
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Paths are read from the file in which they are written. `npx tsc -p api` compiles that app, and `npx tsc -p api --showConfig` prints the final settings.',
        gu: 'Paths જે file માં લખ્યા હોય ત્યાંથી ગણાય છે. `npx tsc -p api` તે app compile કરે છે, અને `npx tsc -p api --showConfig` અંતિમ settings બતાવે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'For a new project keep `strict` on from the first day. Adding it later to a large project takes much more work.',
        gu: 'નવા project માં પહેલા દિવસથી `strict` ચાલુ રાખો. મોટા project માં પછી ઉમેરવામાં ઘણી વધારે મહેનત લાગે છે.',
      },
    },
  ],
  questions: [],
};
