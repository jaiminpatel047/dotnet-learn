import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'pattern-matching',
  title: { en: 'Pattern matching', gu: 'Pattern matching' },
  summary: {
    en: 'Check the shape of data and decide what to do.',
    gu: 'Data નો આકાર તપાસો અને શું કરવું તે નક્કી કરો.',
  },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What is pattern matching?', gu: 'Pattern matching એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: '**Pattern matching** checks "what kind of thing is this, and what is inside it?". Think of sorting post: letter, parcel or money order, each goes to a different tray.',
        gu: '**Pattern matching** તપાસે છે કે "આ કઈ જાતની વસ્તુ છે અને તેમાં શું છે?". ટપાલ છૂટી પાડવા જેવું: પત્ર, parcel કે money order, દરેક અલગ ખાનામાં જાય.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'The old way needs a type check, then a cast, then another `if` for the details. Long chains of `if` and `else` are easy to get wrong. A pattern does the check, the conversion and the condition in one readable line.',
        gu: 'જૂની રીતમાં પહેલાં type તપાસો, પછી cast કરો, પછી વિગત માટે બીજો `if`. `if` અને `else` ની લાંબી સાંકળમાં ભૂલ સહેલાઈથી થાય. Pattern તપાસ, રૂપાંતર અને શરત એક વંચાય તેવી line માં કરે છે.',
      },
    },
    { type: 'h', text: { en: 'The kinds of patterns', gu: 'Pattern ના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Pattern', gu: 'Pattern' },
        { en: 'Example', gu: 'ઉદાહરણ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Constant', gu: 'Constant' }, { en: '`0`, `null`, `"Surat"`', gu: '`0`, `null`, `"Surat"`' }, { en: 'Equals this value.', gu: 'આ value ની બરાબર.' }],
        [{ en: 'Type', gu: 'Type' }, { en: '`int n`', gu: '`int n`' }, { en: 'Is this type; name it `n`.', gu: 'આ type છે; તેને `n` નામ આપો.' }],
        [{ en: 'Relational', gu: 'Relational' }, { en: '`< 5`, `>= 60`', gu: '`< 5`, `>= 60`' }, { en: 'Compare with a number.', gu: 'સંખ્યા સાથે સરખાવો.' }],
        [{ en: 'Logical', gu: 'Logical' }, { en: '`and`, `or`, `not`', gu: '`and`, `or`, `not`' }, { en: 'Join patterns.', gu: 'Pattern ને જોડો.' }],
        [{ en: 'Property', gu: 'Property' }, { en: '`{ Age: < 5 }`', gu: '`{ Age: < 5 }`' }, { en: 'Look inside an object.', gu: 'Object ની અંદર જુઓ.' }],
        [{ en: 'List', gu: 'List' }, { en: '`[1, .., var last]`', gu: '`[1, .., var last]`' }, { en: 'Check the items of a list or array.', gu: 'List કે array ની item તપાસો.' }],
        [{ en: 'Discard', gu: 'Discard' }, { en: '`_`', gu: '`_`' }, { en: 'Anything else.', gu: 'બાકીનું બધું.' }],
      ],
    },
    { type: 'h', text: { en: 'Where you can use patterns', gu: 'Pattern ક્યાં વાપરી શકાય?' } },
    {
      type: 'list',
      items: [
        { en: 'With `is` inside an `if`, to test one shape.', gu: '`if` માં `is` સાથે, એક આકાર તપાસવા.' },
        { en: 'In a `switch` expression, to choose one **value** from many shapes.', gu: '`switch` expression માં, ઘણા આકારમાંથી એક **value** પસંદ કરવા.' },
        { en: 'In a `switch` statement `case`, to run different **blocks of code**.', gu: '`switch` statement ના `case` માં, જુદા **કોડ block** ચલાવવા.' },
      ],
    },
    { type: 'h', text: { en: 'How a switch expression works', gu: 'Switch expression કેવી રીતે ચાલે?' } },
    {
      type: 'list',
      items: [
        { en: 'It takes one value and tries the arms from top to bottom.', gu: 'તે એક value લે છે અને ઉપરથી નીચે દરેક arm અજમાવે છે.' },
        { en: 'The first pattern that fits wins. The others are not checked.', gu: 'પહેલું બંધ બેસતું pattern જીતે છે. બાકીનાં તપાસાતાં નથી.' },
        { en: 'A `when` part adds an extra condition to a pattern.', gu: '`when` ભાગ pattern માં વધારાની શરત ઉમેરે છે.' },
        { en: 'If nothing fits, an exception is thrown. End with `_` to cover the rest.', gu: 'કંઈ બંધ ન બેસે તો exception આવે. બાકીનું આવરવા છેલ્લે `_` લખો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Putting a general pattern above a specific one. The compiler says the later arm can never be reached.', gu: 'સામાન્ય pattern ને ચોક્કસ pattern ની ઉપર મૂકવું. Compiler કહે છે કે નીચેનું arm કદી નહીં ચાલે.' },
        { en: 'Forgetting the `_` arm.', gu: '`_` arm ભૂલી જવું.' },
        { en: 'Writing `x != 1 or 2`. It does not mean "neither"; write `x is not (1 or 2)`.', gu: '`x != 1 or 2` લખવું. તેનો અર્થ "બેમાંથી એકેય નહીં" નથી; `x is not (1 or 2)` લખો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A `switch` expression checks from top to bottom. Put the most specific pattern first.',
        gu: '`switch` expression ઉપરથી નીચે ચકાસે છે. સૌથી ચોક્કસ pattern પહેલાં મૂકો.',
      },
    },

    { type: 'h', text: { en: 'Example 1: Type pattern with is', gu: 'ઉદાહરણ 1: `is` સાથે type pattern' } },
    {
      type: 'p',
      text: {
        en: 'Check that an `object` is an `int`, and use it as an `int` in the same line.',
        gu: '`object` એ `int` છે કે નહીં તપાસો અને એ જ line માં `int` તરીકે વાપરો.',
      },
    },
    {
      type: 'code',
      code: `object item = 42;

if (item is int number && number > 10)
{
    Console.WriteLine($"Big number: {number}");
}

Console.WriteLine(item is string);`,
      output: `Big number: 42
False`,
    },

    { type: 'h', text: { en: 'Example 2: Ranges with and, or, not', gu: 'ઉદાહરણ 2: and, or, not વડે range' } },
    {
      type: 'p',
      text: {
        en: 'Relational and logical patterns describe ranges without repeating the variable name.',
        gu: 'Relational અને logical patterns variable નું નામ ફરી લખ્યા વગર range બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `string Weather(int degrees)
{
    return degrees switch
    {
        < 15 => "Cold",
        >= 15 and < 30 => "Pleasant",
        >= 30 and < 40 => "Hot",
        _ => "Very hot"
    };
}

Console.WriteLine(Weather(10));
Console.WriteLine(Weather(22));
Console.WriteLine(Weather(35));
Console.WriteLine(Weather(45));

char letter = 'e';
Console.WriteLine(letter is 'a' or 'e' or 'i' or 'o' or 'u');
Console.WriteLine(letter is not 'z');`,
      output: `Cold
Pleasant
Hot
Very hot
True
True`,
    },

    { type: 'h', text: { en: 'Example 3: Many shapes in one switch', gu: 'ઉદાહરણ 3: એક switch માં ઘણા આકાર' } },
    {
      type: 'p',
      text: {
        en: 'One method describes numbers, text, `null` and anything else.',
        gu: 'એક method સંખ્યા, લખાણ, `null` અને બીજું બધું વર્ણવે છે.',
      },
    },
    {
      type: 'code',
      code: `string Describe(object? value)
{
    return value switch
    {
        int and < 0 => "Negative number",
        0 => "Zero",
        int n when n % 2 == 0 => "Even number",
        int => "Odd number",
        string { Length: 0 } => "Empty text",
        string text => $"Text of length {text.Length}",
        null => "Nothing",
        _ => "Something else"
    };
}

Console.WriteLine(Describe(-5));
Console.WriteLine(Describe(8));
Console.WriteLine(Describe("hello"));
Console.WriteLine(Describe(null));
Console.WriteLine(Describe(2.5));`,
      output: `Negative number
Even number
Text of length 5
Nothing
Something else`,
    },

    { type: 'h', text: { en: 'Example 4: Property and list patterns', gu: 'ઉદાહરણ 4: Property અને list patterns' } },
    {
      type: 'p',
      text: {
        en: 'Choose a ticket by looking inside an object, and check the first and last items of an array.',
        gu: 'Object ની અંદર જોઈને ticket પસંદ કરો અને array ની પહેલી તથા છેલ્લી item તપાસો.',
      },
    },
    {
      type: 'code',
      code: `var person = new Person("Asha", 15, "Surat");

string ticket = person switch
{
    { Age: < 5 } => "Free",
    { Age: <= 18, City: "Surat" } => "Local student ticket",
    { Age: >= 60 } => "Senior ticket",
    _ => "Full ticket"
};

Console.WriteLine(ticket);

int[] numbers = [1, 2, 3, 4];

if (numbers is [1, .., var last])
{
    Console.WriteLine($"Starts with 1, ends with {last}");
}

record Person(string Name, int Age, string City);`,
      output: `Local student ticket
Starts with 1, ends with 4`,
    },
    {
      type: 'p',
      text: {
        en: '`..` means "any number of items in between".',
        gu: '`..` એટલે "વચ્ચે ગમે તેટલી item".',
      },
    },

    { type: 'h', text: { en: 'Example 5: Handle payments', gu: 'ઉદાહરણ 5: Payment સંભાળો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case: different kinds of payment, each with its own rules. A **tuple pattern** also decides from two values at once.',
        gu: 'વાસ્તવિક કિસ્સો: જુદી જાતના payment, દરેકના પોતાના નિયમ. **Tuple pattern** એકસાથે બે value પરથી નિર્ણય પણ લે છે.',
      },
    },
    {
      type: 'code',
      code: `List<Payment> payments =
[
    new Cash(500),
    new Card(25000, "IN"),
    new Card(900, "US"),
    new Upi(0, "asha@bank"),
    new Upi(150, "ravi@bank")
];

string Check(Payment payment)
{
    return payment switch
    {
        { Amount: <= 0 } => "Rejected: amount missing",
        Cash { Amount: > 200000 } => "Rejected: too much cash",
        Cash => "Accepted in cash",
        Card { Country: not "IN" } card => $"Verify card from {card.Country}",
        Card { Amount: > 10000 } => "Ask for OTP",
        Card => "Accepted by card",
        Upi { Id: var id } => $"Request sent to {id}",
        _ => "Unknown payment"
    };
}

foreach (var payment in payments)
{
    Console.WriteLine(Check(payment));
}

bool isMember = true;
bool isFestival = false;

int discount = (isMember, isFestival) switch
{
    (true, true) => 20,
    (true, false) => 10,
    (false, true) => 5,
    _ => 0
};

Console.WriteLine($"Discount: {discount}");

abstract record Payment(int Amount);
record Cash(int Amount) : Payment(Amount);
record Card(int Amount, string Country) : Payment(Amount);
record Upi(int Amount, string Id) : Payment(Amount);`,
      output: `Accepted in cash
Ask for OTP
Verify card from US
Rejected: amount missing
Request sent to ravi@bank
Discount: 10`,
    },
    {
      type: 'list',
      items: [
        { en: 'The amount check is first, so it protects every kind of payment.', gu: 'Amount ની તપાસ સૌથી પહેલી છે, એટલે દરેક પ્રકારના payment ને લાગુ પડે.' },
        { en: '`Card { Country: not "IN" } card` checks the inside and also names the object.', gu: '`Card { Country: not "IN" } card` અંદરની વિગત તપાસે અને object ને નામ પણ આપે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If a `switch` arm grows long, move the work into a method and keep each arm to one line.',
        gu: '`switch` નું arm લાંબું થાય તો કામ method માં ખસેડો અને દરેક arm એક line નું રાખો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Difference between `is` and `as`?', gu: '`is` અને `as` માં ફરક?' },
      a: {
        en: '`is` checks the type and gives true or false, and can also create a variable. `as` tries to convert and gives `null` if it fails.',
        gu: '`is` type ચકાસીને true કે false આપે છે અને variable પણ બનાવી શકે. `as` convert કરવાનો પ્રયત્ન કરે છે અને ન થાય તો `null` આપે છે.',
      },
    },
  ],
};
