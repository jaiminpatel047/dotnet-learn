import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-this',
  title: { en: 'this, call, apply and bind', gu: 'this, call, apply અને bind' },
  summary: {
    en: 'Understand what this points to and how to set it yourself.',
    gu: 'this કોને દર્શાવે છે અને તેને જાતે કેવી રીતે નક્કી કરવું તે સમજો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`this` is a special word inside a function. It points to the object the function is working for. The important part: in a normal function, `this` is decided **when the function is called**, not where it was written.',
        gu: '`this` એ function ની અંદરનો એક ખાસ શબ્દ છે. તે એ object ને દર્શાવે છે જેના માટે function કામ કરે છે. મહત્વની વાત: સામાન્ય function માં `this` **function call થાય ત્યારે** નક્કી થાય છે, તે ક્યાં લખાયું છે તેના પરથી નહીં.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One function can serve many objects. A single `introduce` function can print the name of any person, because `this.name` means "the name of whoever is calling me now".',
        gu: 'એક function ઘણા objects ના કામ આવી શકે. એક જ `introduce` function કોઈ પણ વ્યક્તિનું નામ print કરી શકે, કારણ કે `this.name` એટલે "અત્યારે મને call કરનારનું નામ".',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'The word "my" changes with the speaker. When Asha says "my bag", it is her bag. When Ravi says the same words, it is his bag. `this` works like "my".',
        gu: '"મારું" શબ્દનો અર્થ બોલનાર પ્રમાણે બદલાય છે. આશા "મારી બેગ" કહે તો તેની બેગ, અને રવિ એ જ શબ્દો કહે તો તેની બેગ. `this` આ "મારું" જેવું કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'How this is decided', gu: 'this કેવી રીતે નક્કી થાય છે' } },
    {
      type: 'table',
      head: [
        { en: 'How you call it', gu: 'કેવી રીતે call કરો છો' },
        { en: 'What `this` is', gu: '`this` શું હશે' },
      ],
      rows: [
        [{ en: '`user.greet()`', gu: '`user.greet()`' }, { en: 'The object before the dot: `user`.', gu: 'Dot ની પહેલાંનો object: `user`.' }],
        [{ en: '`greet()`', gu: '`greet()`' }, { en: '`undefined` in modules and classes (strict mode).', gu: 'Modules અને classes માં `undefined` (strict mode).' }],
        [{ en: '`greet.call(obj)` or `apply`', gu: '`greet.call(obj)` અથવા `apply`' }, { en: 'The object you pass: `obj`.', gu: 'તમે આપેલો object: `obj`.' }],
        [{ en: '`greet.bind(obj)`', gu: '`greet.bind(obj)`' }, { en: 'A new function that always uses `obj`.', gu: 'હંમેશા `obj` વાપરતું નવું function.' }],
        [{ en: '`new User()`', gu: '`new User()`' }, { en: 'The new object being created.', gu: 'બની રહેલો નવો object.' }],
        [{ en: 'Arrow function', gu: 'Arrow function' }, { en: 'Has no own `this`; uses the one around it.', gu: 'પોતાનું `this` નથી; આસપાસનું `this` વાપરે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use what', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use a normal method when the function belongs to an object and needs its data.', gu: 'Function કોઈ object નું હોય અને તેનો data જોઈતો હોય ત્યારે સામાન્ય method વાપરો.' },
        { en: 'Use an arrow function for callbacks inside a method, so that `this` stays the same.', gu: 'Method ની અંદરના callbacks માટે arrow function વાપરો, જેથી `this` એ જ રહે.' },
        { en: 'Use `bind` when you must hand a method to someone else to call later.', gu: 'Method પછીથી call કરવા બીજાને સોંપવી પડે ત્યારે `bind` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Passing `user.greet` as a callback and expecting `this` to still be `user`.', gu: '`user.greet` ને callback તરીકે આપીને `this` હજી `user` રહેશે એમ માનવું.' },
        { en: 'Writing an object method as an arrow function and then reading `this.name` in it.', gu: 'Object ની method arrow function તરીકે લખીને તેમાં `this.name` વાંચવું.' },
        { en: 'Thinking `call` returns a new function. It runs the function at once; `bind` is the one that returns a function.', gu: '`call` નવું function પાછું આપે છે એમ માનવું. તે function તરત ચલાવે છે; function પાછું આપે છે તે `bind` છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: this in a method', gu: 'ઉદાહરણ 1: Method માં this' } },
    {
      type: 'p',
      text: {
        en: 'The same function is shared by two objects. The object before the dot becomes `this`.',
        gu: 'એક જ function બે objects વચ્ચે વહેંચાયું છે. Dot ની પહેલાંનો object `this` બને છે.',
      },
    },
    {
      type: 'code',
      code: `function introduce() {
  console.log(\`I am \${this.name}\`);
}

const asha = { name: 'Asha', introduce };
const ravi = { name: 'Ravi', introduce };

asha.introduce();
ravi.introduce();`,
      output: `I am Asha
I am Ravi`,
    },
    { type: 'h', text: { en: 'Example 2: Losing this', gu: 'ઉદાહરણ 2: this ખોવાઈ જવું' } },
    {
      type: 'p',
      text: {
        en: 'When you take a method out of its object, there is no dot at call time. So `this` is `undefined`.',
        gu: 'Method ને object માંથી બહાર કાઢો ત્યારે call વખતે dot હોતો નથી. એટલે `this` `undefined` થાય છે.',
      },
    },
    {
      type: 'code',
      code: `const shop = {
  name: 'Tea Stall',
  show() {
    console.log(this === undefined ? 'this is undefined' : this.name);
  },
};

shop.show();

const loose = shop.show;
loose();

const safe = () => shop.show();
safe();`,
      output: `Tea Stall
this is undefined
Tea Stall`,
    },
    {
      type: 'p',
      text: {
        en: 'The wrapper `safe` works because inside it we still write `shop.show()`, with the dot.',
        gu: 'Wrapper `safe` કામ કરે છે કારણ કે તેની અંદર આપણે dot સાથે `shop.show()` જ લખીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Example 3: call and apply', gu: 'ઉદાહરણ 3: call અને apply' } },
    {
      type: 'p',
      text: {
        en: 'Both run a function now with the `this` you choose. `call` takes arguments one by one, `apply` takes them in an array.',
        gu: 'બંને તમે પસંદ કરેલા `this` સાથે function તરત ચલાવે છે. `call` arguments એક પછી એક લે છે, `apply` array માં લે છે.',
      },
    },
    {
      type: 'code',
      code: `function order(item, count) {
  console.log(\`\${this.customer} ordered \${count} \${item}\`);
}

const table1 = { customer: 'Meera' };
const table2 = { customer: 'Kiran' };

order.call(table1, 'dosa', 2);
order.apply(table2, ['idli', 4]);`,
      output: `Meera ordered 2 dosa
Kiran ordered 4 idli`,
    },
    { type: 'h', text: { en: 'Example 4: bind', gu: 'ઉદાહરણ 4: bind' } },
    {
      type: 'p',
      text: {
        en: '`bind` does not run the function. It returns a copy with `this`, and if you like some arguments, fixed forever.',
        gu: '`bind` function ચલાવતું નથી. તે `this` (અને ઇચ્છો તો કેટલાક arguments) કાયમ માટે નક્કી કરેલી નકલ પાછી આપે છે.',
      },
    },
    {
      type: 'code',
      code: `const account = {
  owner: 'Asha',
  greet(greeting, mark) {
    return \`\${greeting}, \${this.owner}\${mark}\`;
  },
};

const later = account.greet.bind(account);
console.log(later('Hello', '!'));

const namaste = account.greet.bind(account, 'Namaste');
console.log(namaste('.'));

console.log(namaste.call({ owner: 'Ravi' }, '?'));`,
      output: `Hello, Asha!
Namaste, Asha.
Namaste, Asha?`,
    },
    {
      type: 'p',
      text: {
        en: 'The last line shows that once a function is bound, `call` cannot change its `this`.',
        gu: 'છેલ્લી line બતાવે છે કે એક વાર function bind થઈ જાય પછી `call` તેનું `this` બદલી શકતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Arrow functions in a cart', gu: 'ઉદાહરણ 5: Cart માં arrow function' } },
    {
      type: 'p',
      text: {
        en: 'A cart prints its items with a callback. The arrow function borrows `this` from `print`, so `this.owner` works.',
        gu: 'Cart callback વડે પોતાની items print કરે છે. Arrow function `print` નું `this` ઉછીનું લે છે, એટલે `this.owner` કામ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `const cart = {
  owner: 'Meera',
  items: [
    { name: 'Pen', price: 10 },
    { name: 'Book', price: 120 },
  ],
  print() {
    this.items.forEach((item) => {
      console.log(\`\${this.owner}: \${item.name} Rs.\${item.price}\`);
    });
    const total = this.items.reduce((sum, item) => sum + item.price, 0);
    console.log(\`Total: Rs.\${total}\`);
  },
};

cart.print();`,
      output: `Meera: Pen Rs.10
Meera: Book Rs.120
Total: Rs.130`,
    },
    {
      type: 'tip',
      text: {
        en: 'To find `this` in a normal function, look at the place where it is **called** and check what stands before the dot.',
        gu: 'સામાન્ય function માં `this` શોધવા, તે જ્યાં **call** થાય છે ત્યાં જુઓ અને dot ની પહેલાં શું છે તે તપાસો.',
      },
    },
  ],
  questions: [],
};
