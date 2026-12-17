import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-basic-types',
  title: { en: 'Basic types, inference, any and unknown', gu: 'મૂળ types, inference, any અને unknown' },
  summary: {
    en: 'Meet the everyday types, let TypeScript guess them, and learn why unknown is safer than any.',
    gu: 'રોજ વપરાતા types જાણો, TypeScript ને તે જાતે સમજવા દો, અને unknown કેમ any કરતાં સલામત છે તે શીખો.',
  },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Every value has a **type**. You can write it after the name with a colon, as in `let price: number`. When you do not write it, TypeScript reads the first value and decides the type itself. This is called **type inference**.',
        gu: 'દરેક value નો એક **type** હોય છે. તમે નામ પછી colon મૂકીને તે લખી શકો, જેમ કે `let price: number`. તમે ન લખો તો TypeScript પહેલી value જોઈને type જાતે નક્કી કરે છે. તેને **type inference** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Once a variable has a type, it cannot quietly change into something else. That removes a whole group of bugs, such as adding text to a number and getting `"105"` instead of `15`.',
        gu: 'Variable ને એક વાર type મળે પછી તે ચૂપચાપ બીજું કંઈ બની શકતું નથી. આથી ઘણી bugs અટકે છે, જેમ કે number માં text ઉમેરતાં `15` ને બદલે `"105"` મળવું.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A parcel marked "glass" is handled as glass. `any` is a parcel with no label that everyone throws around freely. `unknown` is a parcel with no label that nobody may use until it has been opened and checked.',
        gu: '"કાચ" લખેલું parcel સાચવીને ઉપાડાય છે. `any` એટલે label વગરનું parcel, જેને બધા ગમે તેમ ફેંકે. `unknown` એટલે label વગરનું parcel, જેને ખોલીને તપાસ્યા વગર કોઈ વાપરી ન શકે.',
      },
    },
    { type: 'h', text: { en: 'The everyday types', gu: 'રોજના types' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Holds', gu: 'શું રાખે છે' },
      ],
      rows: [
        [{ en: '`string`', gu: '`string`' }, { en: 'Text.', gu: 'Text.' }],
        [{ en: '`number`', gu: '`number`' }, { en: 'Whole and decimal numbers.', gu: 'પૂર્ણ અને દશાંશ સંખ્યા.' }],
        [{ en: '`boolean`', gu: '`boolean`' }, { en: '`true` or `false`.', gu: '`true` અથવા `false`.' }],
        [{ en: '`bigint`', gu: '`bigint`' }, { en: 'Very large whole numbers, such as `10n`.', gu: 'ખૂબ મોટી પૂર્ણ સંખ્યા, જેમ કે `10n`.' }],
        [{ en: '`null`, `undefined`', gu: '`null`, `undefined`' }, { en: 'No value.', gu: 'કોઈ value નથી.' }],
        [{ en: '`any`', gu: '`any`' }, { en: 'Anything, with checking **turned off**.', gu: 'કંઈ પણ, અને તપાસ **બંધ**.' }],
        [{ en: '`unknown`', gu: '`unknown`' }, { en: 'Anything, but you must **check** before using it.', gu: 'કંઈ પણ, પણ વાપરતાં પહેલાં **તપાસવું** પડે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to write the type', gu: 'Type ક્યારે લખવો' } },
    {
      type: 'p',
      text: {
        en: 'Let inference work when the value is right there. Write the type for function parameters, for a variable that gets its value later, and when the guess would be wider or narrower than you mean.',
        gu: 'Value સામે જ હોય ત્યારે inference ને કામ કરવા દો. Function ના parameters માટે, value પાછળથી મળવાની હોય તેવા variable માટે, અને અંદાજ તમારા ઇરાદા કરતાં વધારે પહોળો કે સાંકડો હોય ત્યારે type લખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `String` or `Number` with a capital letter. Use `string` and `number`.', gu: 'મોટા અક્ષરથી `String` અથવા `Number` લખવું. `string` અને `number` વાપરો.' },
        { en: 'Using `any` to silence an error. The error is gone but the bug is still there.', gu: 'Error ચૂપ કરવા `any` વાપરવું. Error જાય છે પણ bug રહી જાય છે.' },
        { en: 'Declaring `let total;` with no type and no value. TypeScript cannot guess it well.', gu: 'Type કે value વગર `let total;` લખવું. TypeScript તેનો સારો અંદાજ કરી શકતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Writing types', gu: 'ઉદાહરણ 1: Types લખવા' } },
    {
      type: 'p',
      text: {
        en: 'Three common types written by hand. `typeof` asks JavaScript what the value is while the program runs.',
        gu: 'ત્રણ સામાન્ય types હાથથી લખ્યા છે. `typeof` program ચાલે ત્યારે JavaScript ને પૂછે છે કે value શું છે.',
      },
    },
    {
      type: 'code',
      code: `const shop: string = 'Fresh Mart';
const price: number = 49.5;
const inStock: boolean = true;

console.log(shop, price, inStock);
console.log(typeof shop, typeof price, typeof inStock);`,
      output: `Fresh Mart 49.5 true
string number boolean`,
    },
    { type: 'h', text: { en: 'Example 2: Let TypeScript infer', gu: 'ઉદાહરણ 2: TypeScript ને અંદાજ કરવા દો' } },
    {
      type: 'p',
      text: {
        en: 'No types are written, yet each variable has one. A later value of the wrong type is rejected.',
        gu: 'કોઈ type લખ્યો નથી, છતાં દરેક variable ને type મળ્યો છે. પછી ખોટા type ની value આપો તો તે નકારાય છે.',
      },
    },
    {
      type: 'code',
      code: `let visitors = 10;
let city = 'Rajkot';

visitors = visitors + 5;
console.log(visitors, city);

// city = 42;
// error TS2322: Type 'number' is not assignable to type 'string'.`,
      output: `15 Rajkot`,
    },
    {
      type: 'p',
      text: {
        en: 'With `const`, the type is even narrower: `const unit = "kg"` has the type `"kg"`, because it can never change.',
        gu: '`const` સાથે type વધારે સાંકડો હોય છે: `const unit = "kg"` નો type `"kg"` છે, કારણ કે તે કદી બદલાઈ શકતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: any switches checking off', gu: 'ઉદાહરણ 3: any તપાસ બંધ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'This compiles with no error at all, but it crashes while running. We catch the error so you can read it.',
        gu: 'આ code કોઈ error વગર compile થાય છે, પણ ચાલતી વખતે તૂટે છે. તમે વાંચી શકો એટલે આપણે error પકડી છે.',
      },
    },
    {
      type: 'code',
      code: `const data: any = 'hello';

try {
  console.log(data.toFixed(2));
} catch (error) {
  console.log((error as Error).message);
}`,
      output: `data.toFixed is not a function`,
    },
    { type: 'h', text: { en: 'Example 4: unknown makes you check', gu: 'ઉદાહરણ 4: unknown તપાસ કરાવે છે' } },
    {
      type: 'p',
      text: {
        en: 'With `unknown`, the compiler refuses to use the value until a check proves what it is.',
        gu: '`unknown` હોય તો value શું છે તે તપાસથી સાબિત ન થાય ત્યાં સુધી compiler તેને વાપરવા દેતું નથી.',
      },
    },
    {
      type: 'code',
      code: `function show(value: unknown): void {
  if (typeof value === 'string') {
    console.log(\`Text: \${value.toUpperCase()}\`);
  } else if (typeof value === 'number') {
    console.log(\`Number: \${value.toFixed(2)}\`);
  } else {
    console.log('Something else');
  }
  // value.toFixed(2);
  // error TS18046: 'value' is of type 'unknown'.
}

show('namaste');
show(7);
show(true);`,
      output: `Text: NAMASTE
Number: 7.00
Something else`,
    },
    { type: 'h', text: { en: 'Example 5: Reading saved JSON safely', gu: 'ઉદાહરણ 5: Save કરેલું JSON સલામત રીતે વાંચવું' } },
    {
      type: 'p',
      text: {
        en: '`JSON.parse` returns `any`. Store the result as `unknown` so that bad data cannot slip through unchecked.',
        gu: '`JSON.parse` `any` આપે છે. પરિણામને `unknown` તરીકે રાખો, જેથી ખરાબ data તપાસ વગર આગળ ન જાય.',
      },
    },
    {
      type: 'code',
      code: `function readQuantity(json: string): number {
  const data: unknown = JSON.parse(json);

  if (typeof data === 'number' && data > 0) {
    return data;
  }
  return 1;
}

console.log(readQuantity('4'));
console.log(readQuantity('"four"'));
console.log(readQuantity('-2'));`,
      output: `4
1
1`,
    },
    {
      type: 'tip',
      text: {
        en: 'When you do not know the type, reach for `unknown`, not `any`.',
        gu: 'Type ખબર ન હોય ત્યારે `any` નહીં, `unknown` વાપરો.',
      },
    },
  ],
  questions: [],
};
