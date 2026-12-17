import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-template-literal-types',
  title: { en: 'Template literal types', gu: 'Template literal types' },
  summary: { en: 'Describe strings that follow a pattern, so typing mistakes are caught early.', gu: 'ચોક્કસ pattern વાળી strings નો type લખો, જેથી લખવાની ભૂલો વહેલી પકડાય.' },
  difficulty: 'Hard',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **template literal type** looks like a JavaScript template string, but it is used as a type. `` `ORD-${number}` `` means "the text `ORD-` followed by a number".',
        gu: '**Template literal type** JavaScript ની template string જેવો દેખાય છે, પણ type તરીકે વપરાય છે. `` `ORD-${number}` `` એટલે "`ORD-` લખાણ અને પછી એક સંખ્યા".',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Plain `string` accepts anything, including spelling mistakes in route names, CSS sizes, event names and ids. A pattern type rejects them while you are typing.',
        gu: 'સાદી `string` કંઈ પણ સ્વીકારે છે, route ના નામ, CSS size, event ના નામ કે id માંની spelling ભૂલો પણ. Pattern વાળો type લખતી વખતે જ તેને નકારે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A vehicle number plate has a fixed pattern: letters, then digits. A plate that does not follow the pattern is rejected before anyone checks who owns it.',
        gu: 'વાહનની number plate નો નક્કી pattern હોય છે: અક્ષરો, પછી અંકો. Pattern ન પાળતી plate માલિક કોણ છે તે જોયા પહેલાં જ નકારાય છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Inside `${ }` you can put `string`, `number`, `boolean` or a union of literals.', gu: '`${ }` ની અંદર `string`, `number`, `boolean` કે literals નો union મૂકી શકાય.' },
        { en: 'Unions are **multiplied**: 2 colours and 3 sizes give 6 strings.', gu: 'Unions નો **ગુણાકાર** થાય છે: 2 રંગ અને 3 size થી 6 strings બને.' },
        { en: 'Four helpers change letters: `Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`.', gu: 'અક્ષર બદલવા ચાર helpers છે: `Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`.' },
        { en: 'With `infer` you can split a string type into pieces.', gu: '`infer` થી string type ના ટુકડા કરી શકાય.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use them when strings have a clear shape that the rest of the code depends on.', gu: 'Strings નો સ્પષ્ટ આકાર હોય અને બાકીનો code તેના પર આધાર રાખે ત્યારે વાપરો.' },
        { en: 'They do **not** check data that arrives at run time, such as user input. Write a runtime check too.', gu: 'Run time માં આવતો data, જેમ કે user input, તે ચકાસતા **નથી**. Runtime check પણ લખો.' },
        { en: 'Very large unions slow the compiler and make error messages hard to read.', gu: 'ખૂબ મોટા unions compiler ને ધીમું કરે છે અને error messages વાંચવા અઘરા બનાવે છે.' },
        { en: 'A string built at run time is plain `string`, so it does not fit the pattern until you check it.', gu: 'Run time માં બનેલી string સાદી `string` હોય છે, એટલે ચકાસ્યા વગર pattern માં બેસતી નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: An order id pattern', gu: 'ઉદાહરણ 1: Order id નો pattern' } },
    {
      type: 'p',
      text: {
        en: 'Only strings that start with `ORD-` and end with a number are accepted.',
        gu: 'ફક્ત `ORD-` થી શરૂ થતી અને સંખ્યા પર પૂરી થતી strings સ્વીકારાય છે.',
      },
    },
    {
      type: 'code',
      code: `type OrderId = \`ORD-\${number}\`;

function track(id: OrderId): string {
  return \`Tracking \${id}\`;
}

console.log(track('ORD-1042'));

// track('1042');  // TS2345: Argument of type '"1042"' is not assignable to parameter of type`,
      output: `Tracking ORD-1042`,
    },
    { type: 'h', text: { en: 'Example 2: All combinations from unions', gu: 'ઉદાહરણ 2: Unions થી બધાં જોડાણ' } },
    {
      type: 'p',
      text: {
        en: 'Two small unions create every allowed button class.',
        gu: 'બે નાના unions થી button ના દરેક માન્ય class બને છે.',
      },
    },
    {
      type: 'code',
      code: `type Color = 'blue' | 'red';
type Size = 'sm' | 'md' | 'lg';
type ButtonClass = \`btn-\${Color}-\${Size}\`;

const main: ButtonClass = 'btn-blue-lg';
const danger: ButtonClass = 'btn-red-sm';

console.log(main, danger);

type Length = \`\${number}px\` | \`\${number}%\`;
const widths: Length[] = ['100px', '50%'];
console.log(widths.join(' '));

// const wrong: ButtonClass = 'btn-green-sm';  // TS2820: Type '"btn-green-sm"' is not assignable to type`,
      output: `btn-blue-lg btn-red-sm
100px 50%`,
    },
    { type: 'h', text: { en: 'Example 3: Change the letter case', gu: 'ઉદાહરણ 3: અક્ષરોનો case બદલો' } },
    {
      type: 'p',
      text: {
        en: 'We build environment variable names from setting names.',
        gu: 'Setting ના નામ પરથી environment variable ના નામ બનાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `type Setting = 'port' | 'host';
type EnvName = \`APP_\${Uppercase<Setting>}\`; // 'APP_PORT' | 'APP_HOST'

const env: Record<EnvName, string> = {
  APP_PORT: '3000',
  APP_HOST: 'localhost',
};

function read(setting: Setting): string {
  const key = \`APP_\${setting.toUpperCase() as Uppercase<Setting>}\` as const;
  return env[key];
}

console.log(\`\${read('host')}:\${read('port')}\`);`,
      output: `localhost:3000`,
    },
    { type: 'h', text: { en: 'Example 4: Event names from properties', gu: 'ઉદાહરણ 4: Properties પરથી event નામ' } },
    {
      type: 'p',
      text: {
        en: '`on` accepts only `nameChanged` or `ageChanged`, and the callback gets the matching value type.',
        gu: '`on` ફક્ત `nameChanged` કે `ageChanged` સ્વીકારે છે, અને callback ને મેળ ખાતો value type મળે છે.',
      },
    },
    {
      type: 'code',
      code: `interface Profile {
  name: string;
  age: number;
}

type Handler = (value: never) => void;
const handlers = new Map<string, Handler>();

function on<K extends keyof Profile & string>(
  event: \`\${K}Changed\`,
  callback: (value: Profile[K]) => void,
): void {
  handlers.set(event, callback);
}

function change<K extends keyof Profile & string>(key: K, value: Profile[K]): void {
  const handler = handlers.get(\`\${key}Changed\`) as ((v: Profile[K]) => void) | undefined;
  handler?.(value);
}

on('nameChanged', (value) => console.log('Name:', value.toUpperCase()));
on('ageChanged', (value) => console.log('Next year:', value + 1));

change('name', 'Priya');
change('age', 11);

// on('cityChanged', () => {});  // TS2345: Argument of type '"cityChanged"' is not assignable to parameter of type`,
      output: `Name: PRIYA
Next year: 12`,
    },
    { type: 'h', text: { en: 'Example 5: Read parameters from a route', gu: 'ઉદાહરણ 5: Route માંથી parameters વાંચો' } },
    {
      type: 'p',
      text: {
        en: '`infer` splits the path at each `/`. Every part that starts with `:` becomes a required parameter.',
        gu: '`infer` path ને દરેક `/` પર કાપે છે. `:` થી શરૂ થતો દરેક ભાગ ફરજિયાત parameter બને છે.',
      },
    },
    {
      type: 'code',
      code: `type Params<Path extends string> =
  Path extends \`\${string}:\${infer Name}/\${infer Rest}\`
    ? Name | Params<Rest>
    : Path extends \`\${string}:\${infer Name}\`
      ? Name
      : never;

function buildUrl<P extends string>(path: P, params: Record<Params<P>, number>): string {
  let url: string = path;

  for (const [name, value] of Object.entries(params)) {
    url = url.replace(\`:\${name}\`, String(value));
  }

  return url;
}

console.log(buildUrl('/schools/:schoolId/students/:studentId', {
  schoolId: 4,
  studentId: 27,
}));

// buildUrl('/students/:studentId', {});  // TS2345: Argument of type '{}' is not assignable to parameter of type`,
      output: `/schools/4/students/27`,
    },
  ],
  questions: [],
};
