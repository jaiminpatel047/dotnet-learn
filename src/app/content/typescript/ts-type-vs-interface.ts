import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-type-vs-interface',
  title: { en: 'type vs interface, and intersections', gu: 'type અને interface, તથા intersections' },
  summary: {
    en: 'See what a type alias and an interface can each do, and how to combine types with &.',
    gu: 'Type alias અને interface દરેક શું કરી શકે છે તે જુઓ, અને & થી types કેવી રીતે જોડવા તે શીખો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **type alias** (`type`) gives a name to **any** type: an object, a union, a tuple or a function. An **interface** gives a name to the shape of an **object**. An **intersection** (`A & B`) is a type that has everything from both.',
        gu: '**Type alias** (`type`) **કોઈ પણ** type ને નામ આપે છે: object, union, tuple અથવા function. **Interface** **object** ના આકારને નામ આપે છે. **Intersection** (`A & B`) એવો type છે જેમાં બંનેનું બધું હોય.',
      },
    },
    { type: 'h', text: { en: 'Why it matters', gu: 'તે કેમ મહત્વનું છે' } },
    {
      type: 'p',
      text: {
        en: 'Both can describe an object, so beginners get confused about which to write. Knowing the few real differences ends the doubt, and `&` lets you build a big type from small reusable parts.',
        gu: 'બંને object નું વર્ણન કરી શકે છે, એટલે શરૂઆત કરનારને મૂંઝવણ થાય કે કયું લખવું. થોડા સાચા ફરક જાણવાથી શંકા દૂર થાય છે, અને `&` થી નાના ફરી વાપરી શકાય તેવા ભાગોમાંથી મોટો type બને છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An interface is a form that another office can add more boxes to. A type alias is a printed label: it can name anything, but once printed it cannot be edited. An intersection is stapling two forms together.',
        gu: 'Interface એવું form છે જેમાં બીજી office વધુ ખાનાં ઉમેરી શકે. Type alias છાપેલું label છે: તે કોઈ પણ વસ્તુનું નામ આપી શકે, પણ છપાયા પછી સુધારી શકાતું નથી. Intersection એટલે બે form ને staple કરવાં.',
      },
    },
    { type: 'h', text: { en: 'The differences', gu: 'ફરક' } },
    {
      type: 'table',
      head: [
        { en: 'Feature', gu: 'સુવિધા' },
        { en: 'interface', gu: 'interface' },
        { en: 'type', gu: 'type' },
      ],
      rows: [
        [{ en: 'Object shape', gu: 'Object નો આકાર' }, { en: 'Yes', gu: 'હા' }, { en: 'Yes', gu: 'હા' }],
        [{ en: 'Union, tuple, primitive', gu: 'Union, tuple, primitive' }, { en: 'No', gu: 'ના' }, { en: 'Yes', gu: 'હા' }],
        [{ en: 'Building on another type', gu: 'બીજા type પરથી બનાવવું' }, { en: '`extends`', gu: '`extends`' }, { en: '`&`', gu: '`&`' }],
        [{ en: 'Declare the same name twice', gu: 'એક નામ બે વાર જાહેર કરવું' }, { en: 'Merged', gu: 'ભેગાં થાય' }, { en: 'Error', gu: 'Error' }],
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'કયું ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'A simple rule: use `interface` for object shapes and `type` for unions, tuples and function types. Using `type` for objects is also fine. What matters most is that your project is **consistent**.',
        gu: 'સાદો નિયમ: object ના આકાર માટે `interface`, અને unions, tuples તથા function types માટે `type` વાપરો. Objects માટે `type` વાપરવું પણ ચાલે. સૌથી જરૂરી એ છે કે project માં **એકસરખી** રીત રહે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Confusing `|` with `&`. `A | B` is one of them. `A & B` is both at once.', gu: '`|` અને `&` માં ગૂંચવાવું. `A | B` એટલે બેમાંથી એક. `A & B` એટલે બંને એકસાથે.' },
        { en: 'Intersecting two types whose same property has different types. That property becomes `never`, so no value fits.', gu: 'એક જ property ના અલગ types વાળા બે types ને intersect કરવા. તે property `never` બને છે, એટલે કોઈ value બેસતી નથી.' },
        { en: 'Declaring an interface twice by accident and being surprised that both sets of properties are now required.', gu: 'ભૂલથી interface બે વાર જાહેર કરવું અને પછી નવાઈ પામવી કે બંનેની properties ફરજિયાત થઈ ગઈ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The same object, two ways', gu: 'ઉદાહરણ 1: એક જ object, બે રીતે' } },
    {
      type: 'p',
      text: {
        en: 'The two declarations describe the same shape, so a value of one fits the other.',
        gu: 'બંને declarations એક જ આકાર વર્ણવે છે, એટલે એકની value બીજામાં બેસે છે.',
      },
    },
    {
      type: 'code',
      code: `interface CarShape {
  brand: string;
  seats: number;
}

type CarType = {
  brand: string;
  seats: number;
};

const first: CarShape = { brand: 'Tata', seats: 5 };
const second: CarType = first;

console.log(second.brand, second.seats);`,
      output: `Tata 5`,
    },
    { type: 'h', text: { en: 'Example 2: Things only type can name', gu: 'ઉદાહરણ 2: ફક્ત type નામ આપી શકે તેવી વસ્તુઓ' } },
    {
      type: 'p',
      text: {
        en: 'None of these can be written as a plain interface except the function type, which is shorter with `type`.',
        gu: 'આમાંથી function type સિવાય કંઈ interface તરીકે લખી શકાતું નથી, અને function type પણ `type` થી ટૂંકો લખાય છે.',
      },
    },
    {
      type: 'code',
      code: `type Id = number | string;
type HourRange = [from: number, to: number];
type Formatter = (value: number) => string;

const id: Id = 'INV-9';
const hours: HourRange = [9, 17];
const rupees: Formatter = (value) => \`Rs. \${value}\`;

console.log(id);
console.log(hours[1] - hours[0]);
console.log(rupees(250));`,
      output: `INV-9
8
Rs. 250`,
    },
    { type: 'h', text: { en: 'Example 3: Interfaces merge', gu: 'ઉદાહરણ 3: Interfaces ભેગાં થાય છે' } },
    {
      type: 'p',
      text: {
        en: 'This is **declaration merging**. It is how people add properties to types that come from a library.',
        gu: 'આને **declaration merging** કહે છે. Library થી આવતા types માં properties ઉમેરવા આ રીત વપરાય છે.',
      },
    },
    {
      type: 'code',
      code: `interface Settings {
  theme: string;
}

interface Settings {
  fontSize: number;
}

const settings: Settings = { theme: 'dark', fontSize: 16 };
console.log(settings.theme, settings.fontSize);`,
      output: `dark 16`,
    },
    {
      type: 'p',
      text: {
        en: 'Writing `type Settings` twice gives `error TS2300: Duplicate identifier` instead.',
        gu: '`type Settings` બે વાર લખો તો તેને બદલે `error TS2300: Duplicate identifier` આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Combine types with &', gu: 'ઉદાહરણ 4: & થી types જોડો' } },
    {
      type: 'p',
      text: {
        en: 'Small types are joined into a bigger one. An object must satisfy every part.',
        gu: 'નાના types જોડાઈને મોટો type બને છે. Object એ દરેક ભાગ પૂરો કરવો પડે.',
      },
    },
    {
      type: 'code',
      code: `type Named = { name: string };
type Priced = { price: number };

type Product = Named & Priced;

const soap: Product = { name: 'Soap', price: 35 };
console.log(\`\${soap.name}: \${soap.price}\`);

// const oil: Product = { name: 'Oil' };
// error TS2322: Type '{ name: string; }' is not assignable to type 'Product'.`,
      output: `Soap: 35`,
    },
    { type: 'h', text: { en: 'Example 5: A reusable database record', gu: 'ઉદાહરણ 5: ફરી વાપરી શકાય તેવો database record' } },
    {
      type: 'p',
      text: {
        en: 'Every saved row has an `id` and a creation date. We write them once and add them to any type with `&`.',
        gu: 'Save થતી દરેક row માં `id` અને બન્યાની તારીખ હોય છે. તે એક વાર લખીને `&` થી કોઈ પણ type માં ઉમેરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `interface Student {
  name: string;
  grade: number;
}

interface Course {
  title: string;
}

type Saved<T> = T & {
  id: number;
  createdOn: string;
};

let lastId = 0;

function save<T>(data: T): Saved<T> {
  lastId++;
  return { ...data, id: lastId, createdOn: '2026-01-15' };
}

const student = save<Student>({ name: 'Mira', grade: 8 });
const course = save<Course>({ title: 'Robotics' });

console.log(student.id, student.name, student.grade);
console.log(course.id, course.title, course.createdOn);`,
      output: `1 Mira 8
2 Robotics 2026-01-15`,
    },
    {
      type: 'p',
      text: {
        en: '`<T>` is a generic: a placeholder for a type. There is a full lesson on generics.',
        gu: '`<T>` એ generic છે: type માટેની ખાલી જગ્યા. Generics પર આખો અલગ lesson છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'For building object types on top of each other, `extends` on interfaces gives clearer error messages than long `&` chains.',
        gu: 'એક object type પર બીજો બનાવવા માટે, લાંબી `&` સાંકળ કરતાં interface નું `extends` વધુ સ્પષ્ટ error messages આપે છે.',
      },
    },
  ],
  questions: [],
};
