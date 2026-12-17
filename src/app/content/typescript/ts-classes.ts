import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-classes',
  title: { en: 'Classes', gu: 'Classes' },
  summary: {
    en: 'Build objects from a blueprint, hide their inner data and share behaviour through inheritance and interfaces.',
    gu: 'Blueprint થી objects બનાવો, તેમનો અંદરનો data છુપાવો, અને inheritance તથા interfaces થી વર્તન વહેંચો.',
  },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **class** is a blueprint for objects. It groups data (**properties**) with the actions on that data (**methods**). The **constructor** runs when you create an object with `new`. TypeScript adds types and access rules to JavaScript classes.',
        gu: '**Class** એ objects માટેનો નકશો છે. તે data (**properties**) અને તે data પરના કામ (**methods**) ને સાથે રાખે છે. `new` થી object બનાવો ત્યારે **constructor** ચાલે છે. TypeScript JavaScript classes માં types અને access ના નિયમો ઉમેરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'When data has rules, such as "the balance must not go below zero", a class can protect it. Outside code cannot change the data directly and has to use the methods, which check the rule.',
        gu: 'Data ને નિયમો હોય, જેમ કે "balance શૂન્યથી નીચે ન જવું જોઈએ", ત્યારે class તેનું રક્ષણ કરી શકે. બહારનો code data સીધો બદલી શકતો નથી, તેણે methods વાપરવી પડે, જે નિયમ તપાસે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A house plan is the class. Every house built from it is an object. The front door is public, the locker inside is private, and family members share things that visitors cannot touch.',
        gu: 'ઘરનો નકશો એટલે class. તેના પરથી બનેલું દરેક ઘર object છે. મુખ્ય દરવાજો public છે, અંદરની તિજોરી private છે, અને પરિવારના સભ્યો એવી વસ્તુઓ વાપરે છે જેને મહેમાન અડી ન શકે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Keyword', gu: 'Keyword' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`public`', gu: '`public`' }, { en: 'Usable from anywhere. This is the default.', gu: 'ગમે ત્યાંથી વાપરી શકાય. આ default છે.' }],
        [{ en: '`private`', gu: '`private`' }, { en: 'Only inside this class.', gu: 'ફક્ત આ class ની અંદર.' }],
        [{ en: '`protected`', gu: '`protected`' }, { en: 'This class and classes that extend it.', gu: 'આ class અને તેને extend કરતી classes.' }],
        [{ en: '`readonly`', gu: '`readonly`' }, { en: 'Set once, then never changed.', gu: 'એક વાર set થાય, પછી બદલાય નહીં.' }],
        [{ en: '`static`', gu: '`static`' }, { en: 'Belongs to the class, not to one object.', gu: 'કોઈ એક object નું નહીં, class નું છે.' }],
        [{ en: '`abstract`', gu: '`abstract`' }, { en: 'A base class or method that must be completed by a child.', gu: 'Child એ પૂરી કરવી પડે તેવી base class કે method.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: '`private` is checked only by the compiler. A name that starts with `#`, such as `#pin`, is a JavaScript private field and stays hidden while the program runs too.',
        gu: '`private` ફક્ત compiler તપાસે છે. `#pin` જેવું `#` થી શરૂ થતું નામ JavaScript નું private field છે, જે program ચાલે ત્યારે પણ છુપાયેલું રહે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use a class when you need many objects with the same behaviour and protected state. For plain data, an interface and a simple object are enough.',
        gu: 'એકસરખા વર્તન અને સુરક્ષિત data વાળા અનેક objects જોઈએ ત્યારે class વાપરો. સાદા data માટે interface અને સાદો object પૂરતા છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `this.` inside a method.', gu: 'Method ની અંદર `this.` લખવાનું ભૂલવું.' },
        { en: 'Passing `obj.method` as a callback. The method loses `this`. Use `() => obj.method()`.', gu: '`obj.method` ને callback તરીકે આપવું. Method તેનું `this` ગુમાવે છે. `() => obj.method()` વાપરો.' },
        { en: 'Building deep chains of inheritance. Prefer small classes that use each other.', gu: 'Inheritance ની લાંબી સાંકળ બનાવવી. એકબીજાને વાપરતી નાની classes પસંદ કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Properties and a constructor', gu: 'ઉદાહરણ 1: Properties અને constructor' } },
    {
      type: 'p',
      text: {
        en: 'Properties are declared with their types at the top. Each object gets its own copy.',
        gu: 'Properties ઉપર તેમના types સાથે જાહેર થાય છે. દરેક object ને પોતાની નકલ મળે છે.',
      },
    },
    {
      type: 'code',
      code: `class Rectangle {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  area(): number {
    return this.width * this.height;
  }
}

const small = new Rectangle(3, 4);
const big = new Rectangle(10, 6);

console.log(small.area(), big.area());`,
      output: `12 60`,
    },
    { type: 'h', text: { en: 'Example 2: Protect the data', gu: 'ઉદાહરણ 2: Data નું રક્ષણ' } },
    {
      type: 'p',
      text: {
        en: 'The balance can be read through a **getter** but changed only through methods that check the rules.',
        gu: 'Balance **getter** થી વાંચી શકાય, પણ નિયમ તપાસતી methods થી જ બદલી શકાય.',
      },
    },
    {
      type: 'code',
      code: `class Wallet {
  private amount = 0;

  get balance(): number {
    return this.amount;
  }

  add(value: number): void {
    if (value > 0) this.amount += value;
  }

  pay(value: number): boolean {
    if (value > this.amount) return false;
    this.amount -= value;
    return true;
  }
}

const wallet = new Wallet();
wallet.add(100);

console.log(wallet.pay(30), wallet.balance);
console.log(wallet.pay(500), wallet.balance);

// wallet.amount = 1000;
// error TS2341: Property 'amount' is private and only accessible within class 'Wallet'.`,
      output: `true 70
false 70`,
    },
    { type: 'h', text: { en: 'Example 3: Shorter constructors and static', gu: 'ઉદાહરણ 3: ટૂંકા constructor અને static' } },
    {
      type: 'p',
      text: {
        en: 'Writing `readonly` or `private` before a constructor parameter creates the property for you. `static` is shared by all objects.',
        gu: 'Constructor parameter પહેલાં `readonly` કે `private` લખવાથી property આપોઆપ બને છે. `static` બધા objects વચ્ચે એક જ હોય છે.',
      },
    },
    {
      type: 'code',
      code: `class Ticket {
  private static issued = 0;
  readonly number: number;

  constructor(readonly passenger: string) {
    Ticket.issued++;
    this.number = Ticket.issued;
  }

  static total(): number {
    return Ticket.issued;
  }
}

const a = new Ticket('Ila');
const b = new Ticket('Dev');

console.log(a.number, a.passenger);
console.log(b.number, b.passenger);
console.log(\`Issued: \${Ticket.total()}\`);`,
      output: `1 Ila
2 Dev
Issued: 2`,
    },
    { type: 'h', text: { en: 'Example 4: Inheritance with an abstract class', gu: 'ઉદાહરણ 4: Abstract class સાથે inheritance' } },
    {
      type: 'p',
      text: {
        en: '`extends` takes over everything from the parent. An `abstract` method has no body, so every child must write its own. `override` makes it clear that a method replaces one of the parent.',
        gu: '`extends` parent નું બધું લે છે. `abstract` method ને body નથી, એટલે દરેક child એ પોતાની લખવી પડે. `override` સ્પષ્ટ કરે છે કે method parent ની method ને બદલે છે.',
      },
    },
    {
      type: 'code',
      code: `abstract class Employee {
  constructor(protected name: string) {}

  abstract salary(): number;

  slip(): string {
    return \`\${this.name}: \${this.salary()}\`;
  }
}

class Permanent extends Employee {
  override salary(): number {
    return 30000;
  }
}

class Hourly extends Employee {
  constructor(name: string, private hours: number) {
    super(name);
  }

  override salary(): number {
    return this.hours * 200;
  }
}

const staff: Employee[] = [new Permanent('Kavya'), new Hourly('Neel', 40)];

for (const person of staff) {
  console.log(person.slip());
}

// new Employee('Raj');
// error TS2511: Cannot create an instance of an abstract class.`,
      output: `Kavya: 30000
Neel: 8000`,
    },
    { type: 'h', text: { en: 'Example 5: A class that follows an interface', gu: 'ઉદાહરણ 5: Interface અનુસરતી class' } },
    {
      type: 'p',
      text: {
        en: '`implements` is a promise that the class has everything in the interface. The `signUp` function depends only on the promise, so the sender can be swapped, for example with a fake one in a test.',
        gu: '`implements` એ વચન છે કે class માં interface નું બધું છે. `signUp` function ફક્ત તે વચન પર આધાર રાખે છે, એટલે sender બદલી શકાય, જેમ કે test માં નકલી sender.',
      },
    },
    {
      type: 'code',
      code: `interface Notifier {
  send(to: string, text: string): void;
}

class EmailNotifier implements Notifier {
  send(to: string, text: string): void {
    console.log(\`Email to \${to}: \${text}\`);
  }
}

class MemoryNotifier implements Notifier {
  readonly sent: string[] = [];

  send(to: string, text: string): void {
    this.sent.push(\`\${to}|\${text}\`);
  }
}

function signUp(email: string, notifier: Notifier): void {
  notifier.send(email, 'Welcome!');
}

signUp('asha@example.com', new EmailNotifier());

const fake = new MemoryNotifier();
signUp('test@example.com', fake);
console.log(fake.sent);`,
      output: `Email to asha@example.com: Welcome!
[ 'test@example.com|Welcome!' ]`,
    },
    {
      type: 'tip',
      text: {
        en: 'Keep properties `private` unless something outside really needs them. Opening them later is easy, closing them is not.',
        gu: 'બહાર ખરેખર જરૂર ન હોય ત્યાં સુધી properties `private` રાખો. પછીથી ખોલવી સહેલી છે, બંધ કરવી નહીં.',
      },
    },
  ],
  questions: [],
};
