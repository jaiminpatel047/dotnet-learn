import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-mapped-types',
  title: { en: 'Mapped types', gu: 'Mapped types' },
  summary: { en: 'Loop over the keys of a type to create a new type.', gu: 'નવો type બનાવવા type ની keys પર loop ફેરવો.' },
  difficulty: 'Hard',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **mapped type** goes through a union of keys and creates one property for each. It looks like `{ [K in keyof T]: ... }`. `K` is the current key and `T[K]` is its old type.',
        gu: '**Mapped type** keys ના union માંથી પસાર થઈને દરેક માટે એક property બનાવે છે. તે `{ [K in keyof T]: ... }` જેવો દેખાય છે. `K` હાલની key છે અને `T[K]` તેનો જૂનો type છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: '`Partial`, `Readonly`, `Pick` and `Record` are built this way. When no built-in one fits, for example "an error message for every field", you write your own, and it stays correct when fields are added.',
        gu: '`Partial`, `Readonly`, `Pick` અને `Record` આ રીતે જ બન્યા છે. તૈયાર type ફિટ ન થાય, જેમ કે "દરેક field માટે error message", ત્યારે પોતાનો લખો. નવા fields ઉમેરાય તો પણ તે સાચો રહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'The class register has a list of names. A teacher makes a new sheet with the same names, but next to each name writes "fees paid: yes or no". Same rows, different column.',
        gu: 'Class register માં નામોની યાદી છે. શિક્ષક એ જ નામોવાળી નવી sheet બનાવે, પણ દરેક નામ સામે "fees ભરી: હા કે ના" લખે. Rows એ જ, column અલગ.',
      },
    },
    { type: 'h', text: { en: 'The parts you can use', gu: 'વાપરી શકાય તેવા ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Syntax', gu: 'Syntax' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`[K in keyof T]`', gu: '`[K in keyof T]`' }, { en: 'For every key of `T`.', gu: '`T` ની દરેક key માટે.' }],
        [{ en: '`?` or `-?`', gu: '`?` કે `-?`' }, { en: 'Add or remove optional.', gu: 'Optional ઉમેરો કે કાઢો.' }],
        [{ en: '`readonly` or `-readonly`', gu: '`readonly` કે `-readonly`' }, { en: 'Add or remove read-only.', gu: 'Read-only ઉમેરો કે કાઢો.' }],
        [{ en: '`as NewName`', gu: '`as NewName`' }, { en: 'Rename the key.', gu: 'Key નું નામ બદલો.' }],
        [{ en: '`as never`', gu: '`as never`' }, { en: 'Drop the key.', gu: 'Key કાઢી નાખો.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Check the built-in utility types first. A custom mapped type is for what they cannot do.', gu: 'પહેલાં તૈયાર utility types જુઓ. પોતાનો mapped type તેઓ ન કરી શકે તે કામ માટે છે.' },
        { en: 'A mapped type creates a **type only**. You still write the runtime code that builds the object.', gu: 'Mapped type ફક્ત **type** બનાવે છે. Object બનાવતો runtime code તમારે જ લખવો પડે.' },
        { en: 'Keys can be `string`, `number` or `symbol`. Inside a new name use `string & K` to keep only strings.', gu: 'Key `string`, `number` કે `symbol` હોઈ શકે. નવા નામમાં ફક્ત string રાખવા `string & K` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Same keys, new value type', gu: 'ઉદાહરણ 1: Keys એ જ, value નો type નવો' } },
    {
      type: 'p',
      text: {
        en: 'For every feature we store on or off.',
        gu: 'દરેક feature માટે ચાલુ કે બંધ સાચવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `interface Features {
  search: () => void;
  export: () => void;
  chat: () => void;
}

type Flags<T> = {
  [K in keyof T]: boolean;
};

const enabled: Flags<Features> = {
  search: true,
  export: false,
  chat: true,
};

const on = Object.entries(enabled).filter(([, value]) => value);
console.log(on.map(([name]) => name));`,
      output: `[ 'search', 'chat' ]`,
    },
    { type: 'h', text: { en: 'Example 2: Add and remove modifiers', gu: 'ઉદાહરણ 2: Modifiers ઉમેરો અને કાઢો' } },
    {
      type: 'p',
      text: {
        en: '`-readonly` gives an editable draft of a locked record, and `-?` makes every field required.',
        gu: '`-readonly` lock થયેલા record નો edit કરી શકાય તેવો draft આપે છે, અને `-?` દરેક field ફરજિયાત કરે છે.',
      },
    },
    {
      type: 'code',
      code: `interface Ticket {
  readonly id: number;
  readonly title: string;
  readonly note?: string;
}

type Draft<T> = {
  -readonly [K in keyof T]-?: T[K];
};

const original: Ticket = { id: 5, title: 'Fan not working' };
const draft: Draft<Ticket> = { ...original, note: 'Room 12' };

draft.title = 'Fan is noisy';

console.log(original.title);
console.log(draft);

// original.title = 'x';  // TS2540: Cannot assign to 'title' because it is a read-only property.`,
      output: `Fan not working
{ id: 5, title: 'Fan is noisy', note: 'Room 12' }`,
    },
    { type: 'h', text: { en: 'Example 3: Rename keys into getters', gu: 'ઉદાહરણ 3: Keys ના નામ બદલીને getters' } },
    {
      type: 'p',
      text: {
        en: '`as` builds a new key name. `Capitalize` turns `name` into `Name`, so we get `getName`.',
        gu: '`as` નવું key નામ બનાવે છે. `Capitalize` `name` ને `Name` કરે છે, એટલે `getName` મળે છે.',
      },
    },
    {
      type: 'code',
      code: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

function makeGetters<T extends object>(source: T): Getters<T> {
  const result: Record<string, () => unknown> = {};

  for (const [key, value] of Object.entries(source)) {
    const name = 'get' + key.charAt(0).toUpperCase() + key.slice(1);
    result[name] = () => value;
  }

  return result as Getters<T>;
}

const pet = makeGetters({ name: 'Moti', age: 3 });

console.log(pet.getName());
console.log(pet.getAge() + 1);`,
      output: `Moti
4`,
    },
    { type: 'h', text: { en: 'Example 4: Keep only some keys', gu: 'ઉદાહરણ 4: અમુક keys જ રાખો' } },
    {
      type: 'p',
      text: {
        en: 'A key mapped to `never` disappears. Here we keep only the text fields, which are the ones we can search.',
        gu: '`never` પર map થયેલી key ગાયબ થાય છે. અહીં ફક્ત text fields રાખ્યા છે, કારણ કે તેમાં જ search થઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `interface Employee {
  id: number;
  name: string;
  city: string;
  salary: number;
}

type TextFields<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};

type SearchKey = keyof TextFields<Employee>; // 'name' | 'city'

function search(list: Employee[], key: SearchKey, text: string): string[] {
  return list
    .filter((e) => e[key].toLowerCase().includes(text.toLowerCase()))
    .map((e) => e.name);
}

const staff: Employee[] = [
  { id: 1, name: 'Hetal', city: 'Surat', salary: 30000 },
  { id: 2, name: 'Jay', city: 'Vadodara', salary: 28000 },
];

console.log(search(staff, 'city', 'sur'));

// search(staff, 'salary', '3');  // TS2345: Argument of type '"salary"' is not assignable to parameter of type`,
      output: `[ 'Hetal' ]`,
    },
    { type: 'h', text: { en: 'Example 5: Form validation errors', gu: 'ઉદાહરણ 5: Form validation errors' } },
    {
      type: 'p',
      text: {
        en: 'The rules object must have one rule for every field, and the errors object may only use those field names.',
        gu: 'Rules object માં દરેક field માટે એક rule હોવો જ જોઈએ, અને errors object ફક્ત એ field નામો જ વાપરી શકે.',
      },
    },
    {
      type: 'code',
      code: `interface SignUp {
  name: string;
  age: number;
}

type Rules<T> = {
  [K in keyof T]: (value: T[K]) => string | null;
};

type Errors<T> = {
  [K in keyof T]?: string;
};

const rules: Rules<SignUp> = {
  name: (value) => (value.trim() ? null : 'Name is needed'),
  age: (value) => (value >= 18 ? null : 'Age must be 18 or more'),
};

function validate(form: SignUp): Errors<SignUp> {
  const errors: Errors<SignUp> = {};
  const nameError = rules.name(form.name);
  const ageError = rules.age(form.age);

  if (nameError) errors.name = nameError;
  if (ageError) errors.age = ageError;

  return errors;
}

console.log(validate({ name: 'Om', age: 20 }));
console.log(validate({ name: ' ', age: 15 }));`,
      output: `{}
{ name: 'Name is needed', age: 'Age must be 18 or more' }`,
    },
    {
      type: 'tip',
      text: {
        en: 'Add a field to `SignUp` and `rules` shows an error until you write its rule.',
        gu: '`SignUp` માં field ઉમેરો તો તેનો rule ન લખો ત્યાં સુધી `rules` error બતાવે છે.',
      },
    },
  ],
  questions: [],
};
