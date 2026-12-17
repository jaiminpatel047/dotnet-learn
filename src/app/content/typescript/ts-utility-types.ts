import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-utility-types',
  title: { en: 'Utility types', gu: 'Utility types' },
  summary: { en: 'Build new types from types you already have, using tools that come with TypeScript.', gu: 'TypeScript સાથે આવતા સાધનોથી, હાજર types પરથી નવા types બનાવો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **utility type** is a ready-made generic type that takes one type and gives back a changed copy of it. For example `Partial<User>` is `User` with every property optional. You do not import anything.',
        gu: '**Utility type** એ તૈયાર generic type છે, જે એક type લઈને તેની બદલાયેલી નકલ આપે છે. જેમ કે `Partial<User>` એટલે `User`, પણ દરેક property optional. કંઈ import કરવું પડતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One app often needs many versions of the same data: the full record, the data to create it, the data to update it. Writing each by hand means that when you add a property, you must remember to change every copy.',
        gu: 'એક app માં ઘણી વાર એક જ data નાં અનેક રૂપ જોઈએ: આખો record, નવો બનાવવાનો data, update કરવાનો data. દરેક હાથે લખો તો નવી property ઉમેરતી વખતે દરેક નકલ બદલવાનું યાદ રાખવું પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of one master admission form. From it you make photocopies: one with only name and phone for the ID card, one with the fee details hidden, one stamped "cannot be changed". The master stays the same.',
        gu: 'એક મુખ્ય admission form વિચારો. તેમાંથી તમે નકલો બનાવો છો: ID card માટે ફક્ત નામ અને phone વાળી, fee ની વિગત છુપાવેલી, કે "બદલી ન શકાય" ના સિક્કાવાળી. મૂળ form એમ જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'The ones you use most', gu: 'સૌથી વધુ વપરાતા types' } },
    {
      type: 'table',
      head: [
        { en: 'Utility type', gu: 'Utility type' },
        { en: 'What you get', gu: 'શું મળે છે' },
      ],
      rows: [
        [{ en: '`Partial<T>`', gu: '`Partial<T>`' }, { en: 'All properties optional.', gu: 'બધી properties optional.' }],
        [{ en: '`Required<T>`', gu: '`Required<T>`' }, { en: 'All properties required.', gu: 'બધી properties ફરજિયાત.' }],
        [{ en: '`Readonly<T>`', gu: '`Readonly<T>`' }, { en: 'No property can be reassigned.', gu: 'કોઈ property ફરી assign ન કરી શકાય.' }],
        [{ en: '`Pick<T, K>`', gu: '`Pick<T, K>`' }, { en: 'Only the listed properties.', gu: 'ફક્ત લખેલી properties.' }],
        [{ en: '`Omit<T, K>`', gu: '`Omit<T, K>`' }, { en: 'Everything except the listed ones.', gu: 'લખેલી સિવાયનું બધું.' }],
        [{ en: '`Record<K, V>`', gu: '`Record<K, V>`' }, { en: 'An object with keys `K` and values `V`.', gu: '`K` keys અને `V` values વાળો object.' }],
        [{ en: '`ReturnType<F>`', gu: '`ReturnType<F>`' }, { en: 'The type a function returns.', gu: 'Function જે return કરે તેનો type.' }],
        [{ en: '`Awaited<T>`', gu: '`Awaited<T>`' }, { en: 'The value inside a `Promise`.', gu: '`Promise` ની અંદરની value.' }],
        [{ en: '`NonNullable<T>`', gu: '`NonNullable<T>`' }, { en: '`T` without `null` and `undefined`.', gu: '`null` અને `undefined` વગરનો `T`.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવા અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use them when a new type is clearly **based on** an old one. If two types only look alike by chance, write them separately.', gu: 'નવો type જૂના **પર આધારિત** હોય ત્યારે વાપરો. બે types માત્ર સંયોગથી સરખા દેખાતા હોય તો અલગ લખો.' },
        { en: '`Readonly` and `Partial` are **shallow**. They do not change objects nested inside.', gu: '`Readonly` અને `Partial` **shallow** છે. અંદરના nested objects ને બદલતા નથી.' },
        { en: 'They exist only while type-checking. `Readonly<T>` does not freeze the object when the program runs.', gu: 'તે ફક્ત type-checking વખતે હોય છે. `Readonly<T>` program ચાલતી વખતે object ને freeze કરતું નથી.' },
        { en: '`Omit` does not complain if you misspell a key, so check the spelling.', gu: 'Key નો spelling ખોટો હોય તો `Omit` ફરિયાદ કરતું નથી, એટલે spelling તપાસો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Partial for updates', gu: 'ઉદાહરણ 1: Update માટે Partial' } },
    {
      type: 'p',
      text: {
        en: 'An update usually sends only the changed fields. `Partial` allows exactly that.',
        gu: 'Update માં સામાન્ય રીતે ફક્ત બદલાયેલા fields મોકલાય છે. `Partial` એ જ છૂટ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `interface Student {
  id: number;
  name: string;
  city: string;
}

function update(student: Student, changes: Partial<Student>): Student {
  return { ...student, ...changes };
}

const asha: Student = { id: 1, name: 'Asha', city: 'Surat' };
const moved = update(asha, { city: 'Rajkot' });

console.log(moved);
console.log(asha.city);`,
      output: `{ id: 1, name: 'Asha', city: 'Rajkot' }
Surat`,
    },
    { type: 'h', text: { en: 'Example 2: Required and Readonly', gu: 'ઉદાહરણ 2: Required અને Readonly' } },
    {
      type: 'p',
      text: {
        en: 'The user may leave settings out, but after filling defaults we want every setting present and locked. The commented line shows the real compiler error.',
        gu: 'User settings છોડી શકે છે, પણ default ભર્યા પછી દરેક setting હાજર અને lock થયેલી જોઈએ. Comment કરેલી line માં compiler ની સાચી error બતાવી છે.',
      },
    },
    {
      type: 'code',
      code: `interface Settings {
  theme?: string;
  fontSize?: number;
}

function withDefaults(user: Settings): Readonly<Required<Settings>> {
  return { theme: 'light', fontSize: 14, ...user };
}

const settings = withDefaults({ fontSize: 18 });
console.log(settings.theme.toUpperCase(), settings.fontSize);

// settings.fontSize = 20;  // TS2540: Cannot assign to 'fontSize' because it is a read-only property.`,
      output: `LIGHT 18`,
    },
    { type: 'h', text: { en: 'Example 3: Pick and Omit', gu: 'ઉદાહરણ 3: Pick અને Omit' } },
    {
      type: 'p',
      text: {
        en: 'Never send a password hash to the screen. `Omit` removes it from the type, and `Pick` makes a small card type.',
        gu: 'Password hash કદી screen પર ન મોકલો. `Omit` તેને type માંથી કાઢે છે, અને `Pick` નાનો card type બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
}

type NewUser = Omit<User, 'id'>;
type PublicUser = Omit<User, 'passwordHash'>;
type UserCard = Pick<User, 'id' | 'name'>;

const input: NewUser = { name: 'Ravi', email: 'ravi@example.com', passwordHash: '<hash>' };

function save(user: NewUser): PublicUser {
  return { id: 101, name: user.name, email: user.email };
}

const saved = save(input);
const card: UserCard = { id: saved.id, name: saved.name };

console.log(saved);
console.log(card);`,
      output: `{ id: 101, name: 'Ravi', email: 'ravi@example.com' }
{ id: 101, name: 'Ravi' }`,
    },
    { type: 'h', text: { en: 'Example 4: Record for lookup tables', gu: 'ઉદાહરણ 4: Lookup table માટે Record' } },
    {
      type: 'p',
      text: {
        en: '`Record` with a union of keys forces you to give a value for **every** key. If you add a new role and forget its label, the compiler tells you.',
        gu: 'Keys ના union સાથે `Record` તમને **દરેક** key માટે value આપવા ફરજ પાડે છે. નવો role ઉમેરીને તેનું label ભૂલી જાઓ તો compiler કહી દે છે.',
      },
    },
    {
      type: 'code',
      code: `type Role = 'admin' | 'teacher' | 'student';

const labels: Record<Role, string> = {
  admin: 'Administrator',
  teacher: 'Teacher',
  student: 'Student',
};

const count: Record<string, number> = {};
const roles: Role[] = ['student', 'teacher', 'student'];

for (const role of roles) {
  const label = labels[role];
  count[label] = (count[label] ?? 0) + 1;
}

console.log(count);`,
      output: `{ Student: 2, Teacher: 1 }`,
    },
    { type: 'h', text: { en: 'Example 5: Types taken from functions', gu: 'ઉદાહરણ 5: Functions પરથી types' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes you only have a function, not a named type. `ReturnType`, `Awaited`, `Parameters` and `NonNullable` read the types out of it.',
        gu: 'ક્યારેક તમારી પાસે નામવાળો type નહીં, ફક્ત function હોય છે. `ReturnType`, `Awaited`, `Parameters` અને `NonNullable` તેમાંથી types કાઢી આપે છે.',
      },
    },
    {
      type: 'code',
      code: `async function findOrder(id: number, paid: boolean) {
  return id > 0 ? { id, paid, total: 250 } : null;
}

type FindArgs = Parameters<typeof findOrder>;
type FindResult = Awaited<ReturnType<typeof findOrder>>;
type Order = NonNullable<FindResult>;

function printBill(order: Order): string {
  return \`Order \${order.id}: Rs \${order.total} (\${order.paid ? 'paid' : 'due'})\`;
}

const args: FindArgs = [7, true];

findOrder(...args).then((order) => {
  console.log(order ? printBill(order) : 'Not found');
});`,
      output: `Order 7: Rs 250 (paid)`,
    },
    {
      type: 'tip',
      text: {
        en: 'Hover over a type name in your editor to see what the utility type really produced.',
        gu: 'Utility type એ ખરેખર શું બનાવ્યું તે જોવા editor માં type ના નામ પર mouse લઈ જાઓ.',
      },
    },
  ],
  questions: [],
};
