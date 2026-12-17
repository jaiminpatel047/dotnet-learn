import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-interfaces',
  title: { en: 'Object types and interfaces', gu: 'Object types અને interfaces' },
  summary: {
    en: 'Describe the shape of an object so that missing or misspelled properties are caught early.',
    gu: 'Object નો આકાર વર્ણવો, જેથી ખૂટતી કે ખોટા spelling વાળી properties વહેલી પકડાય.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **object type** lists the properties an object has and the type of each one. An **interface** gives such a list a name, so you can use it again and again.',
        gu: '**Object type** માં object ની properties અને દરેકનો type લખાય છે. **Interface** આવી યાદીને નામ આપે છે, જેથી તેને વારંવાર વાપરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Programs pass objects everywhere: a user, a bill, a book. Without a description, one function expects `phone` while another sends `mobile`, and nobody notices until the screen shows `undefined`.',
        gu: 'Programs માં objects બધે ફરે છે: user, bill, પુસ્તક. વર્ણન ન હોય તો એક function `phone` માગે અને બીજું `mobile` મોકલે, અને screen પર `undefined` દેખાય ત્યાં સુધી કોઈને ખબર ન પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An interface is a blank admission form. It says which boxes must be filled, which are optional, and what goes in each box. Every filled form is an object.',
        gu: 'Interface એટલે ખાલી admission form. તે કહે છે કે કયાં ખાનાં ભરવાં જ પડે, કયાં મરજિયાત છે, અને દરેક ખાનામાં શું આવે. ભરેલું દરેક form એક object છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Syntax', gu: 'Syntax' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`name: string`', gu: '`name: string`' }, { en: 'Required property.', gu: 'ફરજિયાત property.' }],
        [{ en: '`email?: string`', gu: '`email?: string`' }, { en: 'Optional property, may be missing.', gu: 'મરજિયાત property, ન પણ હોય.' }],
        [{ en: '`readonly id: number`', gu: '`readonly id: number`' }, { en: 'Cannot be changed after it is created.', gu: 'બન્યા પછી બદલી શકાતી નથી.' }],
        [{ en: '`greet(): string`', gu: '`greet(): string`' }, { en: 'A method the object must have.', gu: 'Object માં હોવી જ જોઈએ તેવી method.' }],
        [{ en: '`[key: string]: number`', gu: '`[key: string]: number`' }, { en: 'Any text key, number value.', gu: 'કોઈ પણ text key, number value.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'TypeScript compares **shapes**, not names. Any object that has the required properties fits the interface. This is called **structural typing**.',
        gu: 'TypeScript નામ નહીં પણ **આકાર** સરખાવે છે. જે object માં જરૂરી properties હોય તે interface માં બેસે છે. તેને **structural typing** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use an interface for any object that is used in more than one place, especially data from an API. For a one-time object, inference is enough.',
        gu: 'એકથી વધુ જગ્યાએ વપરાતા object માટે, ખાસ કરીને API થી આવતા data માટે, interface વાપરો. એક જ વાર વપરાતા object માટે inference પૂરતું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using an optional property without checking that it exists.', gu: 'મરજિયાત property છે કે નહીં તે તપાસ્યા વગર વાપરવી.' },
        { en: 'Thinking `readonly` freezes the object while running. It is only a compile-time check.', gu: '`readonly` ચાલતી વખતે object ને જકડી દે છે એમ માનવું. તે ફક્ત compile વખતની તપાસ છે.' },
        { en: 'Believing an interface checks server data. It is removed from the JavaScript, so it checks nothing while running.', gu: 'Interface server નો data તપાસે છે એમ માનવું. JavaScript માંથી તે નીકળી જાય છે, એટલે ચાલતી વખતે કંઈ તપાસતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A first interface', gu: 'ઉદાહરણ 1: પહેલું interface' } },
    {
      type: 'p',
      text: {
        en: 'Every `Book` must have both properties with the right types.',
        gu: 'દરેક `Book` માં બંને properties સાચા type સાથે હોવી જ જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `interface Book {
  title: string;
  pages: number;
}

const book: Book = { title: 'Panchatantra', pages: 240 };
console.log(\`\${book.title} has \${book.pages} pages\`);

// const broken: Book = { title: 'Atlas' };
// error TS2741: Property 'pages' is missing in type '{ title: string; }' but required in type 'Book'.`,
      output: `Panchatantra has 240 pages`,
    },
    { type: 'h', text: { en: 'Example 2: Optional and readonly', gu: 'ઉદાહરણ 2: Optional અને readonly' } },
    {
      type: 'p',
      text: {
        en: 'The `??` operator gives a fallback value when the optional property is missing.',
        gu: 'મરજિયાત property ન હોય ત્યારે `??` operator તેને બદલે બીજી value આપે છે.',
      },
    },
    {
      type: 'code',
      code: `interface Member {
  readonly id: number;
  name: string;
  email?: string;
}

const member: Member = { id: 7, name: 'Nisha' };

member.name = 'Nisha Patel';
console.log(member.name);
console.log(member.email ?? 'No email');

// member.id = 8;
// error TS2540: Cannot assign to 'id' because it is a read-only property.`,
      output: `Nisha Patel
No email`,
    },
    { type: 'h', text: { en: 'Example 3: One interface extends another', gu: 'ઉદાહરણ 3: એક interface બીજાને extend કરે' } },
    {
      type: 'p',
      text: {
        en: '`extends` copies all properties of the parent and adds new ones. Interfaces can also be nested inside each other.',
        gu: '`extends` parent ની બધી properties લે છે અને નવી ઉમેરે છે. એક interface ની અંદર બીજું interface પણ વાપરી શકાય.',
      },
    },
    {
      type: 'code',
      code: `interface Address {
  city: string;
  pin: string;
}

interface Person {
  name: string;
  address: Address;
}

interface Teacher extends Person {
  subject: string;
}

const teacher: Teacher = {
  name: 'Mr. Shah',
  subject: 'Science',
  address: { city: 'Vadodara', pin: '390001' },
};

console.log(\`\${teacher.name} teaches \${teacher.subject} in \${teacher.address.city}\`);`,
      output: `Mr. Shah teaches Science in Vadodara`,
    },
    { type: 'h', text: { en: 'Example 4: Keys you do not know in advance', gu: 'ઉદાહરણ 4: પહેલેથી ખબર ન હોય તેવી keys' } },
    {
      type: 'p',
      text: {
        en: 'An **index signature** describes an object used like a dictionary. Here any name can be a key and every value is a number.',
        gu: '**Index signature** dictionary ની જેમ વપરાતા object નું વર્ણન કરે છે. અહીં કોઈ પણ નામ key બની શકે અને દરેક value number છે.',
      },
    },
    {
      type: 'code',
      code: `interface Stock {
  [item: string]: number;
}

const stock: Stock = { rice: 25, sugar: 10 };
stock['oil'] = 8;

for (const [item, quantity] of Object.entries(stock)) {
  console.log(\`\${item}: \${quantity}\`);
}`,
      output: `rice: 25
sugar: 10
oil: 8`,
    },
    { type: 'h', text: { en: 'Example 5: A bill from line items', gu: 'ઉદાહરણ 5: Line items થી bill' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case. The object passed to `printBill` may carry methods as well as data.',
        gu: 'એક વાસ્તવિક ઉદાહરણ. `printBill` ને અપાતા object માં data સાથે methods પણ હોઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `interface LineItem {
  name: string;
  quantity: number;
  rate: number;
}

interface Bill {
  customer: string;
  items: LineItem[];
  total(): number;
}

const bill: Bill = {
  customer: 'Hetal',
  items: [
    { name: 'Notebook', quantity: 4, rate: 45 },
    { name: 'Marker', quantity: 2, rate: 30 },
  ],
  total() {
    return this.items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  },
};

function printBill(data: Bill): void {
  console.log(\`Bill for \${data.customer}\`);
  for (const item of data.items) {
    console.log(\`\${item.name} x \${item.quantity} = \${item.quantity * item.rate}\`);
  }
  console.log(\`Total: \${data.total()}\`);
}

printBill(bill);`,
      output: `Bill for Hetal
Notebook x 4 = 180
Marker x 2 = 60
Total: 240`,
    },
    {
      type: 'tip',
      text: {
        en: 'Name an interface after the thing it describes, such as `Bill`, not `IBill` or `BillData1`.',
        gu: 'Interface ને તે જે વસ્તુ વર્ણવે છે તેના પરથી નામ આપો, જેમ કે `Bill`, `IBill` કે `BillData1` નહીં.',
      },
    },
  ],
  questions: [],
};
