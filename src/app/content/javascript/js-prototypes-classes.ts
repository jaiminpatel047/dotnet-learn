import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-prototypes-classes',
  title: { en: 'Prototypes and Classes', gu: 'Prototypes અને Classes' },
  summary: {
    en: 'Share behaviour between objects using the prototype chain and the class syntax.',
    gu: 'Prototype chain અને class syntax વડે objects વચ્ચે વર્તન (behaviour) વહેંચો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Every object in JavaScript has a hidden link to another object, called its **prototype**. When a property is not found on the object, JavaScript looks in the prototype, then in the prototype of that, and so on. A **class** is a neat way to set up this link.',
        gu: 'JavaScript ના દરેક object પાસે બીજા object તરફની એક છુપી કડી હોય છે, જેને **prototype** કહે છે. Object પર property ન મળે તો JavaScript prototype માં શોધે છે, પછી તેના prototype માં, અને એમ આગળ. **Class** આ કડી ગોઠવવાની સુઘડ રીત છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If you have 1000 students, you do not want 1000 copies of the same function. Each student keeps its own data, and all of them share one set of methods.',
        gu: '1000 વિદ્યાર્થી હોય તો એક જ function ની 1000 નકલો નથી જોઈતી. દરેક વિદ્યાર્થી પોતાનો data રાખે છે, અને બધા methods નો એક જ સમૂહ વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a family, if you do not know a recipe, you ask your mother. If she does not know it, she asks your grandmother. You did not copy the recipe; you just know whom to ask next.',
        gu: 'ઘરમાં તમને કોઈ વાનગી ન આવડે તો મમ્મીને પૂછો છો. મમ્મીને ન આવડે તો તે દાદીને પૂછે છે. તમે વાનગીની નકલ નથી કરી; બસ હવે કોને પૂછવું તે ખબર છે.',
      },
    },
    { type: 'h', text: { en: 'Class words to know', gu: 'Class ના જાણવા જેવા શબ્દો' } },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`constructor`', gu: '`constructor`' }, { en: 'Runs on `new` and fills in the data.', gu: '`new` વખતે ચાલે છે અને data ભરે છે.' }],
        [{ en: '`extends`', gu: '`extends`' }, { en: 'Makes a child class from a parent class.', gu: 'Parent class પરથી child class બનાવે છે.' }],
        [{ en: '`super`', gu: '`super`' }, { en: 'Calls the parent constructor or method.', gu: 'Parent નો constructor કે method call કરે છે.' }],
        [{ en: '`#name`', gu: '`#name`' }, { en: 'A private field, usable only inside the class.', gu: 'Private field, ફક્ત class ની અંદર વાપરી શકાય.' }],
        [{ en: '`get` / `set`', gu: '`get` / `set`' }, { en: 'Methods that are used like properties.', gu: 'Property ની જેમ વપરાતી methods.' }],
        [{ en: '`static`', gu: '`static`' }, { en: 'Belongs to the class itself, not to each object.', gu: 'દરેક object નું નહીં, class નું પોતાનું.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use a class', gu: 'Class ક્યારે વાપરવી' } },
    {
      type: 'p',
      text: {
        en: 'Use a class when you create many objects with the same behaviour, or when data must be protected by rules. For one simple bundle of values, a plain object `{ }` is enough.',
        gu: 'સરખા વર્તન વાળા ઘણા objects બનાવવા હોય, અથવા data ને નિયમોથી સાચવવો હોય ત્યારે class વાપરો. Values ના એક સાદા સમૂહ માટે સાદો object `{ }` પૂરતો છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Calling a class without `new`. This throws a `TypeError`.', gu: 'Class ને `new` વગર call કરવી. તેનાથી `TypeError` આવે છે.' },
        { en: 'Using `this` in a child constructor before calling `super()`.', gu: 'Child constructor માં `super()` call કર્યા પહેલાં `this` વાપરવું.' },
        { en: 'Adding methods to built-in prototypes such as `Array.prototype`. It can break other code.', gu: '`Array.prototype` જેવા built-in prototypes માં methods ઉમેરવી. તેનાથી બીજો કોડ બગડી શકે.' },
        { en: 'Building deep inheritance. Often it is simpler to put one object inside another.', gu: 'બહુ ઊંડું inheritance બનાવવું. ઘણી વાર એક object ની અંદર બીજો object મૂકવો સરળ હોય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The prototype link', gu: 'ઉદાહરણ 1: Prototype ની કડી' } },
    {
      type: 'p',
      text: {
        en: '`Object.create` makes an empty object whose prototype is the object you give.',
        gu: '`Object.create` એક ખાલી object બનાવે છે જેનો prototype તમે આપેલો object હોય છે.',
      },
    },
    {
      type: 'code',
      code: `const animal = {
  eats: true,
  describe() {
    return \`\${this.name} eats: \${this.eats}\`;
  },
};

const dog = Object.create(animal);
dog.name = 'Tommy';

console.log(dog.describe());
console.log(Object.hasOwn(dog, 'name'));
console.log(Object.hasOwn(dog, 'eats'));
console.log(Object.getPrototypeOf(dog) === animal);`,
      output: `Tommy eats: true
true
false
true`,
    },
    { type: 'h', text: { en: 'Example 2: A first class', gu: 'ઉદાહરણ 2: પહેલી class' } },
    {
      type: 'p',
      text: {
        en: 'The methods of a class live once on the prototype and are shared by all objects.',
        gu: 'Class ની methods prototype પર એક જ વાર રહે છે અને બધા objects તેને વહેંચીને વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  result() {
    return this.marks >= 35 ? 'Pass' : 'Fail';
  }
}

const a = new Student('Asha', 78);
const r = new Student('Ravi', 30);

console.log(a.name, a.result());
console.log(r.name, r.result());
console.log(a.result === r.result);
console.log(Object.getPrototypeOf(a) === Student.prototype);`,
      output: `Asha Pass
Ravi Fail
true
true`,
    },
    { type: 'h', text: { en: 'Example 3: extends and super', gu: 'ઉદાહરણ 3: extends અને super' } },
    {
      type: 'p',
      text: {
        en: 'A child class reuses the parent and changes only what is different.',
        gu: 'Child class parent ને ફરી વાપરે છે અને ફક્ત જુદી વાત બદલે છે.',
      },
    },
    {
      type: 'code',
      code: `class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  pay() {
    return this.salary;
  }
}

class Manager extends Employee {
  constructor(name, salary, bonus) {
    super(name, salary);
    this.bonus = bonus;
  }

  pay() {
    return super.pay() + this.bonus;
  }
}

const staff = [new Employee('Kiran', 30000), new Manager('Meera', 50000, 8000)];

for (const person of staff) {
  console.log(person.name, person.pay(), person instanceof Employee);
}`,
      output: `Kiran 30000 true
Meera 58000 true`,
    },
    { type: 'h', text: { en: 'Example 4: Private fields and getters', gu: 'ઉદાહરણ 4: Private fields અને getters' } },
    {
      type: 'p',
      text: {
        en: 'The balance cannot be changed from outside. The only way is through methods that check the rules.',
        gu: 'Balance બહારથી બદલી શકાતું નથી. નિયમ તપાસતી methods દ્વારા જ બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `class Wallet {
  #balance = 0;

  add(amount) {
    if (amount <= 0) {
      console.log('Amount must be positive');
      return;
    }
    this.#balance += amount;
  }

  get balance() {
    return this.#balance;
  }
}

const wallet = new Wallet();
wallet.add(500);
wallet.add(-100);
console.log(wallet.balance);
console.log(Object.keys(wallet).length);`,
      output: `Amount must be positive
500
0`,
    },
    {
      type: 'p',
      text: {
        en: '`wallet.balance` has no brackets because it is a getter. Writing `wallet.#balance` outside the class is a syntax error.',
        gu: '`wallet.balance` getter છે, એટલે કૌંસ નથી લખતા. Class ની બહાર `wallet.#balance` લખવું syntax error છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: static and a small library', gu: 'ઉદાહરણ 5: static અને નાની library' } },
    {
      type: 'p',
      text: {
        en: 'A `static` counter gives every new book its own id. The library class keeps the list of books.',
        gu: '`static` counter દરેક નવી book ને પોતાનું id આપે છે. Library class books ની યાદી સાચવે છે.',
      },
    },
    {
      type: 'code',
      code: `class Book {
  static #nextId = 1;

  constructor(title) {
    this.id = Book.#nextId++;
    this.title = title;
    this.available = true;
  }
}

class Library {
  #books = [];

  add(title) {
    this.#books.push(new Book(title));
  }

  lend(id) {
    const book = this.#books.find((b) => b.id === id);
    if (!book?.available) {
      return 'Not available';
    }
    book.available = false;
    return \`Lent: \${book.title}\`;
  }
}

const library = new Library();
library.add('Panchatantra');
library.add('Maths 8');

console.log(library.lend(2));
console.log(library.lend(2));
console.log(library.lend(9));`,
      output: `Lent: Maths 8
Not available
Not available`,
    },
    {
      type: 'tip',
      text: {
        en: 'A class in JavaScript is still built on prototypes. `typeof Student` gives `function`.',
        gu: 'JavaScript ની class પણ prototypes પર જ બનેલી છે. `typeof Student` `function` આપે છે.',
      },
    },
  ],
  questions: [],
};
