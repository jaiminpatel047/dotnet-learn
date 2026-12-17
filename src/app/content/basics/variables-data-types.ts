import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'variables-data-types',
  title: { en: 'Variables and data types', gu: 'Variables અને data types' },
  summary: { en: 'Boxes that hold your data.', gu: 'તમારો data રાખવાના ડબ્બા.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **variable** is a box with a name. The **data type** says what kind of thing the box can hold.',
        gu: '**Variable** એટલે નામવાળો ડબ્બો. **Data type** કહે છે કે ડબ્બામાં કઈ જાતની વસ્તુ રાખી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A program must remember things: a name, a price, whether a user is logged in. Variables give that memory a name so you can use it again and change it. Types stop silly mistakes, such as putting a name into a box meant for a number. The compiler catches this before the program runs.',
        gu: 'Program ને વસ્તુઓ યાદ રાખવી પડે છે: નામ, કિંમત, user login છે કે નહીં. Variable તે યાદને નામ આપે છે, જેથી તમે ફરી વાપરી શકો અને બદલી શકો. Type મૂર્ખામીભરી ભૂલો અટકાવે છે, જેમ કે સંખ્યા માટેના ડબ્બામાં નામ મૂકવું. Compiler આ ભૂલ program ચાલે તે પહેલાં જ પકડી લે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In your kitchen there are labelled jars. The jar labelled "sugar" holds sugar, and you would not pour oil into it. The label is the **name**, the kind of jar is the **type**, and what is inside is the **value**.',
        gu: 'રસોડામાં નામ લખેલી બરણીઓ હોય છે. "ખાંડ" લખેલી બરણીમાં ખાંડ રહે, તેમાં તેલ ન રેડાય. લેબલ એટલે **name**, બરણીની જાત એટલે **type**, અને અંદરની વસ્તુ એટલે **value**.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '**Declare**: say the type and the name, like `int age;`.', gu: '**Declare**: type અને નામ કહો, જેમ કે `int age;`.' },
        { en: '**Assign**: put a value in it with `=`, like `age = 25;`.', gu: '**Assign**: `=` થી તેમાં value મૂકો, જેમ કે `age = 25;`.' },
        { en: '**Use**: read the value by writing the name.', gu: '**Use**: નામ લખીને value વાંચો.' },
        { en: '**Change**: assign again. The old value is replaced.', gu: '**Change**: ફરી assign કરો. જૂની value ની જગ્યાએ નવી આવે.' },
      ],
    },
    {
      type: 'code',
      code: `type name = value;`,
    },
    { type: 'h', text: { en: 'Common types', gu: 'સામાન્ય types' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Holds', gu: 'શું રાખે' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'int', gu: 'int' }, { en: 'Whole numbers', gu: 'પૂર્ણ સંખ્યા' }, { en: '`25`', gu: '`25`' }],
        [{ en: 'long', gu: 'long' }, { en: 'Very big whole numbers', gu: 'ખૂબ મોટી પૂર્ણ સંખ્યા' }, { en: '`8000000000L`', gu: '`8000000000L`' }],
        [{ en: 'double', gu: 'double' }, { en: 'Decimal numbers', gu: 'દશાંશ સંખ્યા' }, { en: '`5.8`', gu: '`5.8`' }],
        [{ en: 'decimal', gu: 'decimal' }, { en: 'Money (very accurate)', gu: 'પૈસા (ખૂબ ચોક્કસ)' }, { en: '`99.50m`', gu: '`99.50m`' }],
        [{ en: 'char', gu: 'char' }, { en: 'One letter', gu: 'એક અક્ષર' }, { en: "`'A'`", gu: "`'A'`" }],
        [{ en: 'string', gu: 'string' }, { en: 'Text', gu: 'લખાણ' }, { en: '`"Surat"`', gu: '`"Surat"`' }],
        [{ en: 'bool', gu: 'bool' }, { en: 'true or false', gu: 'true અથવા false' }, { en: '`true`', gu: '`true`' }],
      ],
    },
    { type: 'h', text: { en: 'var, const and converting', gu: 'var, const અને રૂપાંતર' } },
    {
      type: 'list',
      items: [
        { en: '`var` asks the compiler to work out the type from the value. The type is still fixed.', gu: '`var` compiler ને value પરથી type જાતે નક્કી કરવા કહે છે. Type તો પણ fix જ રહે છે.' },
        { en: '`const` makes a value that can never change.', gu: '`const` કદી ન બદલી શકાય તેવી value બનાવે છે.' },
        { en: 'A small type fits into a bigger one by itself (`int` to `double`). The other direction needs a **cast** like `(int)price`, which cuts off the decimal part.', gu: 'નાનો type મોટા type માં આપમેળે સમાય છે (`int` થી `double`). ઊલટી દિશા માટે `(int)price` જેવો **cast** જોઈએ, જે દશાંશ ભાગ કાપી નાખે છે.' },
        { en: '`int?` can hold a number or `null`, which means "no value".', gu: '`int?` સંખ્યા અથવા `null` રાખી શકે, જેનો અર્થ "કોઈ value નથી".' },
      ],
    },
    { type: 'h', text: { en: 'Value types and reference types', gu: 'Value type અને reference type' } },
    {
      type: 'p',
      text: {
        en: 'A **value type** (`int`, `bool`, `struct`) holds the data itself, so copying makes a new copy. A **reference type** (`class`, `array`, `string`) holds the address of the data, so two variables can point to the same object.',
        gu: '**Value type** (`int`, `bool`, `struct`) પોતે data રાખે છે, એટલે copy કરો તો નવી નકલ બને. **Reference type** (`class`, `array`, `string`) data નું સરનામું રાખે છે, એટલે બે variable એક જ object તરફ હોઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'When to use which type', gu: 'કયો type ક્યારે વાપરવો' } },
    {
      type: 'list',
      items: [
        { en: 'Counting things: `int`.', gu: 'વસ્તુઓ ગણવા: `int`.' },
        { en: 'Measurements like height or temperature: `double`.', gu: 'ઊંચાઈ કે તાપમાન જેવા માપ: `double`.' },
        { en: 'Money: `decimal`.', gu: 'પૈસા: `decimal`.' },
        { en: 'Yes or no: `bool`.', gu: 'હા કે ના: `bool`.' },
        { en: 'Phone numbers and PIN codes: `string`, because you never add them.', gu: 'Phone number અને PIN code: `string`, કારણ કે તેમનો સરવાળો કદી કરવાનો નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using a variable before giving it a value. The compiler refuses.', gu: 'Value આપ્યા પહેલાં variable વાપરવો. Compiler ના પાડે છે.' },
        { en: 'Dividing two `int` values and expecting decimals: `7 / 2` is `3`.', gu: 'બે `int` નો ભાગાકાર કરીને દશાંશની અપેક્ષા રાખવી: `7 / 2` નો જવાબ `3` આવે.' },
        { en: 'Forgetting the `m` after a decimal value: `decimal x = 9.5;` is an error.', gu: 'Decimal value પછી `m` ભૂલી જવો: `decimal x = 9.5;` error આપે છે.' },
        { en: 'Using names like `a` or `x1`. Names like `totalPrice` are easier to read.', gu: '`a` કે `x1` જેવા નામ વાપરવા. `totalPrice` જેવા નામ વાંચવામાં સહેલા છે.' },
      ],
    },
    {
      type: 'tip',
      text: { en: 'Always use `decimal` for money, not `double`.', gu: 'પૈસા માટે હંમેશા `decimal` વાપરો, `double` નહીં.' },
    },
    { type: 'h', text: { en: 'Example 1: Create and change a variable', gu: 'ઉદાહરણ 1: Variable બનાવો અને બદલો' } },
    {
      type: 'p',
      text: {
        en: 'One box named `score` gets a value, then a new value.',
        gu: '`score` નામના એક ડબ્બામાં પહેલાં એક value, પછી નવી value મૂકાય છે.',
      },
    },
    {
      type: 'code',
      code: `int score = 10;
Console.WriteLine(score);

score = 15;
Console.WriteLine(score);

score = score + 5;
Console.WriteLine(score);`,
      output: `10
15
20`,
    },
    {
      type: 'p',
      text: {
        en: '`score = score + 5` means: take the old value, add 5, and store the result back.',
        gu: '`score = score + 5` એટલે: જૂની value લો, 5 ઉમેરો અને પરિણામ પાછું તેમાં જ મૂકો.',
      },
    },
    { type: 'h', text: { en: 'Example 2: The common types together', gu: 'ઉદાહરણ 2: સામાન્ય types એક સાથે' } },
    {
      type: 'p',
      text: {
        en: 'Each variable uses the type that suits its value.',
        gu: 'દરેક variable તેની value ને અનુરૂપ type વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `int age = 25;
double height = 5.8;
decimal salary = 45000.50m;
char grade = 'A';
bool isActive = true;
string city = "Ahmedabad";
var country = "India";

Console.WriteLine($"{city}, {country} - {age}");
Console.WriteLine($"Height: {height}, Grade: {grade}");
Console.WriteLine($"Salary: {salary}, Active: {isActive}");`,
      output: `Ahmedabad, India - 25
Height: 5.8, Grade: A
Salary: 45000.50, Active: True`,
    },
    {
      type: 'p',
      text: {
        en: 'Notice that `decimal` keeps the last zero in `45000.50`, and a `bool` prints as `True` with a capital letter.',
        gu: 'ધ્યાન આપો: `decimal` `45000.50` નો છેલ્લો શૂન્ય જાળવે છે, અને `bool` capital અક્ષર સાથે `True` print થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Division and converting', gu: 'ઉદાહરણ 3: ભાગાકાર અને રૂપાંતર' } },
    {
      type: 'p',
      text: {
        en: 'The type decides the answer. This example shows whole-number division, decimal division, casting and turning text into a number.',
        gu: 'જવાબ type પરથી નક્કી થાય છે. આ ઉદાહરણમાં પૂર્ણાંક ભાગાકાર, દશાંશ ભાગાકાર, cast અને text માંથી સંખ્યા બનાવવી દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `int apples = 7;
int people = 2;

Console.WriteLine(apples / people);
Console.WriteLine(apples % people);
Console.WriteLine((double)apples / people);

double price = 99.9;
Console.WriteLine((int)price);

string typed = "40";
Console.WriteLine(typed + 2);
Console.WriteLine(int.Parse(typed) + 2);`,
      output: `3
1
3.5
99
402
42`,
    },
    {
      type: 'list',
      items: [
        { en: '`%` gives the remainder: 7 apples for 2 people leaves 1.', gu: '`%` શેષ આપે છે: 7 સફરજન 2 જણમાં વહેંચતા 1 વધે.' },
        { en: '`(int)price` cuts off `.9`; it does not round.', gu: '`(int)price` `.9` કાપી નાખે છે; round કરતું નથી.' },
        { en: '`typed + 2` joins text, so you get `402`.', gu: '`typed + 2` text જોડે છે, એટલે `402` મળે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Copy a value or share it', gu: 'ઉદાહરણ 4: Value ની નકલ કે ભાગીદારી' } },
    {
      type: 'p',
      text: {
        en: 'This is the difference between a value type and a reference type.',
        gu: 'આ value type અને reference type વચ્ચેનો ફરક છે.',
      },
    },
    {
      type: 'code',
      code: `int a = 10;
int b = a;
b = 20;
Console.WriteLine(a);

int[] first = { 10 };
int[] second = first;
second[0] = 20;
Console.WriteLine(first[0]);`,
      output: `10
20`,
    },
    {
      type: 'p',
      text: {
        en: '`b` got its own copy, so `a` stayed `10`. `second` points to the same array as `first`, like two people holding keys to one house.',
        gu: '`b` ને પોતાની નકલ મળી, એટલે `a` `10` જ રહ્યો. `second` અને `first` એક જ array તરફ છે, જાણે એક ઘરની ચાવી બે જણ પાસે હોય.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A shop bill', gu: 'ઉદાહરણ 5: દુકાનનું bill' } },
    {
      type: 'p',
      text: {
        en: 'A realistic bill with a quantity, a price, a discount and a tax rate that never changes.',
        gu: 'જથ્થો, કિંમત, discount અને કદી ન બદલાતા tax દર સાથેનું વાસ્તવિક bill.',
      },
    },
    {
      type: 'code',
      code: `const decimal TaxRate = 0.18m;

string item = "School bag";
int quantity = 2;
decimal price = 450m;
decimal? discount = null;

decimal amount = quantity * price;
decimal afterDiscount = amount - (discount ?? 0m);
decimal tax = afterDiscount * TaxRate;
decimal total = afterDiscount + tax;

Console.WriteLine($"Item: {item} x {quantity}");
Console.WriteLine($"Amount: {amount:F2}");
Console.WriteLine($"Tax: {tax:F2}");
Console.WriteLine($"Total: {total:F2}");`,
      output: `Item: School bag x 2
Amount: 900.00
Tax: 162.00
Total: 1062.00`,
    },
    {
      type: 'list',
      items: [
        { en: '`decimal? discount = null` means there is no discount.', gu: '`decimal? discount = null` એટલે કોઈ discount નથી.' },
        { en: '`discount ?? 0m` uses 0 when the discount is `null`.', gu: 'Discount `null` હોય ત્યારે `discount ?? 0m` 0 વાપરે છે.' },
        { en: '`:F2` shows two digits after the point.', gu: '`:F2` દશાંશ પછી બે આંકડા બતાવે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Pick the type first, then a clear name. Good names make code read like a sentence.',
        gu: 'પહેલાં type પસંદ કરો, પછી સ્પષ્ટ નામ. સારા નામથી કોડ વાક્યની જેમ વંચાય છે.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the difference between `var` and `dynamic`?', gu: '`var` અને `dynamic` માં શું ફરક છે?' },
      a: {
        en: 'With `var` the type is decided at compile time and cannot change. With `dynamic` the type is checked at run time.',
        gu: '`var` માં type compile time પર નક્કી થાય છે અને બદલાતો નથી. `dynamic` માં type run time પર ચકાસાય છે.',
      },
    },
    {
      q: { en: 'What is boxing and unboxing?', gu: 'Boxing અને unboxing શું છે?' },
      a: {
        en: 'Boxing converts a value type into `object`. Unboxing takes the value back out. Both cost extra performance.',
        gu: 'Value type ને `object` માં ફેરવવું તે boxing. તેમાંથી value પાછી કાઢવી તે unboxing. બંનેમાં performance ખર્ચાય છે.',
      },
    },
  ],
};
