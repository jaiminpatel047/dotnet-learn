import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-functions',
  title: { en: 'Functions and Arrow Functions', gu: 'Functions અને Arrow Functions' },
  summary: { en: 'Name a piece of work once and use it many times.', gu: 'કામના ટુકડાને એક વાર નામ આપો અને ઘણી વાર વાપરો.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **function** is a named block of code. It can take inputs, called **parameters**, and give back a result with `return`.',
        gu: '**Function** એટલે નામ વાળો કોડનો ટુકડો. તે input લઈ શકે, જેને **parameters** કહે છે, અને `return` થી પરિણામ પાછું આપી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'You write the logic once, fix bugs in one place and give each step a readable name.',
        gu: 'Logic એક વાર લખો, ભૂલ એક જ જગ્યાએ સુધારો, અને દરેક પગલાને વાંચી શકાય તેવું નામ આપો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A mixer grinder: put ingredients in (parameters), press the button (call), take chutney out (return value). You do not rebuild the machine every time.',
        gu: 'Mixer grinder: સામગ્રી નાખો (parameters), button દબાવો (call), ચટણી કાઢો (return value). દર વખતે મશીન નવું બનાવવું પડતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Three ways to write one', gu: 'Function લખવાની ત્રણ રીત' } },
    {
      type: 'table',
      head: [
        { en: 'Style', gu: 'રીત' },
        { en: 'Looks like', gu: 'દેખાવ' },
        { en: 'Note', gu: 'નોંધ' },
      ],
      rows: [
        [{ en: 'Declaration', gu: 'Declaration' }, { en: '`function add(a, b) {}`', gu: '`function add(a, b) {}`' }, { en: 'Can be called above its line.', gu: 'તેની line ની ઉપરથી પણ call થાય.' }],
        [{ en: 'Expression', gu: 'Expression' }, { en: '`const add = function (a, b) {};`', gu: '`const add = function (a, b) {};`' }, { en: 'Usable only after its line.', gu: 'તેની line પછી જ વપરાય.' }],
        [{ en: 'Arrow', gu: 'Arrow' }, { en: '`const add = (a, b) => a + b;`', gu: '`const add = (a, b) => a + b;`' }, { en: 'Short, and has no `this` of its own.', gu: 'ટૂંકું, અને પોતાનું `this` હોતું નથી.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The values you pass are called **arguments**. They fill the parameters in order.', gu: 'તમે આપો તે values **arguments** કહેવાય. તે ક્રમ પ્રમાણે parameters માં ભરાય છે.' },
        { en: 'A missing argument is `undefined`, unless the parameter has a **default value**.', gu: 'ન આપેલું argument `undefined` હોય છે, સિવાય કે parameter ને **default value** હોય.' },
        { en: '`return` ends the function at once. Without it the result is `undefined`.', gu: '`return` function તરત પૂરું કરે છે. તેના વગર પરિણામ `undefined` છે.' },
        { en: 'A function is a value: you can store it or pass it to another function. A passed function is a **callback**.', gu: 'Function પોતે એક value છે: તેને સાચવી શકો કે બીજા function ને આપી શકો. આપેલા function ને **callback** કહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `return` in an arrow function that uses `{ }`.', gu: '`{ }` વાળા arrow function માં `return` ભૂલવું.' },
        { en: 'Writing `greet` when you mean `greet()`. The first is the function itself, the second calls it.', gu: '`greet()` ની જગ્યાએ `greet` લખવું. પહેલું function પોતે છે, બીજું તેને call કરે છે.' },
        { en: 'Returning an object from a short arrow without brackets. Write `() => ({ id: 1 })`.', gu: 'ટૂંકા arrow માંથી કૌંસ વગર object પાછો આપવો. `() => ({ id: 1 })` લખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Declare and call', gu: 'ઉદાહરણ 1: બનાવો અને call કરો' } },
    {
      type: 'p',
      text: {
        en: 'One function, used twice with different names.',
        gu: 'એક function, બે જુદાં નામ સાથે બે વાર વાપર્યું.',
      },
    },
    {
      type: 'code',
      code: `function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet('Asha'));
console.log(greet('Ravi'));`,
      output: `Hello, Asha!
Hello, Ravi!`,
    },
    { type: 'h', text: { en: 'Example 2: Arrow functions', gu: 'ઉદાહરણ 2: Arrow functions' } },
    {
      type: 'p',
      text: {
        en: 'With a single expression you can drop `{ }` and `return`.',
        gu: 'એક જ expression હોય તો `{ }` અને `return` કાઢી શકાય.',
      },
    },
    {
      type: 'code',
      code: `const add = (a, b) => a + b;
const square = n => n * n;
const sayHi = () => 'Hi';
const makeUser = name => ({ name, active: true });

console.log(add(2, 3));
console.log(square(6));
console.log(sayHi());
console.log(makeUser('Meera'));`,
      output: `5
36
Hi
{ name: 'Meera', active: true }`,
    },
    { type: 'h', text: { en: 'Example 3: Defaults and missing values', gu: 'ઉદાહરણ 3: Default અને ખૂટતી values' } },
    {
      type: 'p',
      text: {
        en: 'The default is used when the argument is missing or `undefined`.',
        gu: 'Argument ન આપ્યું હોય કે `undefined` હોય ત્યારે default વપરાય છે.',
      },
    },
    {
      type: 'code',
      code: `function bill(amount, tip = 10) {
  return amount + tip;
}

function show(a, b) {
  console.log(a, b);
}

console.log(bill(200));
console.log(bill(200, 50));
console.log(bill(200, 0));
show('only one');
console.log(show(1, 2));`,
      output: `210
250
200
only one undefined
1 2
undefined`,
    },
    {
      type: 'p',
      text: {
        en: 'The last line prints the values first, then `undefined`, because `show` returns nothing.',
        gu: 'છેલ્લી line પહેલાં values print કરે છે, પછી `undefined`, કારણ કે `show` કંઈ return કરતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Pass a function to a function', gu: 'ઉદાહરણ 4: Function ને function આપો' } },
    {
      type: 'p',
      text: {
        en: '`repeat` does not know what the work is. You decide that by passing a callback.',
        gu: '`repeat` ને કામ શું છે તે ખબર નથી. Callback આપીને તે તમે નક્કી કરો છો.',
      },
    },
    {
      type: 'code',
      code: `function repeat(times, action) {
  for (let i = 1; i <= times; i++) {
    action(i);
  }
}

repeat(3, i => console.log(\`Ticket \${i}\`));
repeat(2, i => console.log('*'.repeat(i)));`,
      output: `Ticket 1
Ticket 2
Ticket 3
*
**`,
    },
    { type: 'h', text: { en: 'Example 5: Small functions that work together', gu: 'ઉદાહરણ 5: ભેગાં મળીને કામ કરતાં નાનાં functions' } },
    {
      type: 'p',
      text: {
        en: 'A realistic bill split into steps. Each function does one job and can be tested alone.',
        gu: 'એક વાસ્તવિક bill પગલાંમાં વહેંચ્યું છે. દરેક function એક જ કામ કરે છે અને અલગથી ચકાસી શકાય છે.',
      },
    },
    {
      type: 'code',
      code: `const subtotal = items => {
  let sum = 0;
  for (const item of items) {
    sum += item.price * item.qty;
  }
  return sum;
};

const discount = amount => (amount >= 500 ? amount * 0.1 : 0);
const rupees = amount => \`Rs. \${amount.toFixed(2)}\`;

function printBill(items) {
  const total = subtotal(items);
  const off = discount(total);
  console.log('Subtotal:', rupees(total));
  console.log('Discount:', rupees(off));
  console.log('To pay:  ', rupees(total - off));
}

printBill([
  { price: 150, qty: 3 },
  { price: 80, qty: 2 },
]);`,
      output: `Subtotal: Rs. 610.00
Discount: Rs. 61.00
To pay:   Rs. 549.00`,
    },
    {
      type: 'tip',
      text: {
        en: 'Give functions verb names such as `getTotal` or `sendEmail`. If you need the word "and" in the name, the function is probably doing two jobs.',
        gu: 'Function ને `getTotal` કે `sendEmail` જેવાં ક્રિયાવાળાં નામ આપો. નામમાં "and" લખવું પડે તો function કદાચ બે કામ કરે છે.',
      },
    },
  ],
  questions: [],
};
