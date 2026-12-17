import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'struct-record-enum',
  title: { en: 'Struct, record and enum', gu: 'Struct, record અને enum' },
  summary: {
    en: 'Three more ways to make your own types.',
    gu: 'પોતાના type બનાવવાની બીજી ત્રણ રીત.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'A class is not the only way to make a type. C# gives three more, each made for a particular job. Choosing the right one makes code shorter and prevents mistakes.',
        gu: 'Type બનાવવાની રીત ફક્ત class નથી. C# બીજી ત્રણ રીત આપે છે, દરેક ખાસ કામ માટે બનેલી. યોગ્ય રીત પસંદ કરવાથી કોડ ટૂંકો બને અને ભૂલો અટકે.',
      },
    },
    { type: 'h', text: { en: 'enum', gu: 'enum' } },
    {
      type: 'p',
      text: {
        en: 'An **enum** is a list of fixed choices with names. A traffic light has only red, yellow and green.',
        gu: '**Enum** એટલે નામવાળા નક્કી વિકલ્પોની યાદી. Traffic light માં ફક્ત લાલ, પીળો અને લીલો જ હોય.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'Behind each name is a number, starting at 0. Names are far safer than loose text: if you misspell `Light.Gren`, the compiler stops you, but a misspelt string `"Gren"` goes unnoticed.',
        gu: 'દરેક નામ પાછળ એક number હોય છે, જે 0 થી શરૂ થાય. છૂટા text કરતાં નામ ઘણા સલામત છે: `Light.Gren` ખોટું લખો તો compiler રોકે, પણ `"Gren"` જેવી ખોટી string ધ્યાનમાં આવતી નથી.',
      },
    },
    { type: 'h', text: { en: 'struct', gu: 'struct' } },
    {
      type: 'p',
      text: {
        en: 'A **struct** is like a small class, but it is a **value type**. Copying it makes a separate copy, like a photocopy of a paper. Use it for small data such as a point on a map.',
        gu: '**Struct** નાની class જેવી છે, પણ તે **value type** છે. Copy કરો તો અલગ નકલ બને, જેમ કાગળની photocopy. Map પરના point જેવા નાના data માટે વાપરો.',
      },
    },
    { type: 'h', text: { en: 'record', gu: 'record' } },
    {
      type: 'p',
      text: {
        en: 'A **record** is made for holding data. Two records with the same values are **equal**. The `with` keyword makes a copy with a few changes.',
        gu: '**Record** data રાખવા માટે બન્યું છે. સરખી values વાળા બે records **equal** ગણાય. `with` keyword થોડા ફેરફાર સાથે copy બનાવે છે.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'One line like `record Student(string Name, int Marks);` gives you the properties, a constructor, value equality and a readable `ToString()`. The properties are `init` only, so the data does not change by accident.',
        gu: '`record Student(string Name, int Marks);` જેવી એક લીટીથી properties, constructor, value પ્રમાણે સરખામણી અને વાંચી શકાય તેવું `ToString()` મળે છે. Properties ફક્ત `init` હોય છે, એટલે data ભૂલથી બદલાતો નથી.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Kind', gu: 'જાત' },
        { en: 'Use it for', gu: 'શેના માટે' },
      ],
      rows: [
        [{ en: 'class', gu: 'class' }, { en: 'Reference type', gu: 'Reference type' }, { en: 'Objects with behaviour', gu: 'કામ કરતા objects' }],
        [{ en: 'struct', gu: 'struct' }, { en: 'Value type', gu: 'Value type' }, { en: 'Small, simple data', gu: 'નાનો, સાદો data' }],
        [{ en: 'record', gu: 'record' }, { en: 'Reference type', gu: 'Reference type' }, { en: 'Data that is compared by value', gu: 'Value થી સરખાવાતો data' }],
        [{ en: 'enum', gu: 'enum' }, { en: 'Value type', gu: 'Value type' }, { en: 'Fixed choices', gu: 'નક્કી વિકલ્પો' }],
      ],
    },
    { type: 'h', text: { en: 'How to choose, step by step', gu: 'પસંદગી કેવી રીતે કરવી, પગલું પ્રમાણે' } },
    {
      type: 'list',
      items: [
        { en: 'Is it one choice out of a short fixed list? Use an **enum**.', gu: 'શું તે ટૂંકી નક્કી યાદીમાંથી એક વિકલ્પ છે? **enum** વાપરો.' },
        { en: 'Is it mainly data to carry around and compare? Use a **record**.', gu: 'શું તે મુખ્યત્વે લઈ જવા અને સરખાવવાનો data છે? **record** વાપરો.' },
        { en: 'Is it very small, like two numbers, and made in large amounts? Consider a **struct** or `record struct`.', gu: 'શું તે બે numbers જેવું ખૂબ નાનું છે અને મોટી સંખ્યામાં બને છે? **struct** અથવા `record struct` વિચારો.' },
        { en: 'Otherwise, use a **class**.', gu: 'નહીંતર **class** વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Changing a copy of a struct and expecting the original to change.', gu: 'Struct ની copy બદલીને મૂળ પણ બદલાશે એમ માનવું.' },
        { en: 'Making a large struct with many fields. Every copy then costs more.', gu: 'ઘણી fields વાળી મોટી struct બનાવવી. પછી દરેક copy મોંઘી પડે.' },
        { en: 'Assuming an enum can hold only listed values. `(Light)99` is accepted, so check input with `Enum.IsDefined`.', gu: 'Enum માં ફક્ત યાદીની values જ આવે એમ માનવું. `(Light)99` સ્વીકારાય છે, એટલે input ને `Enum.IsDefined` થી ચકાસો.' },
        { en: 'Thinking `with` changes the original record. It always makes a new one.', gu: 'એમ માનવું કે `with` મૂળ record બદલે છે. તે હંમેશા નવું બનાવે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If you want a value type record, write `record struct`.',
        gu: 'Value type વાળું record જોઈએ તો `record struct` લખો.',
      },
    },
    { type: 'h', text: { en: 'Example 1: A traffic light enum', gu: 'ઉદાહરણ 1: Traffic light enum' } },
    {
      type: 'p',
      text: {
        en: 'Print the name and the number of a choice, and decide the action with a `switch`.',
        gu: 'વિકલ્પનું નામ અને number છાપો, અને `switch` થી શું કરવું તે નક્કી કરો.',
      },
    },
    {
      type: 'code',
      code: `Light signal = Light.Green;

Console.WriteLine(signal);
Console.WriteLine((int)signal);

string action = signal switch
{
    Light.Red => "Stop",
    Light.Yellow => "Wait",
    Light.Green => "Go",
    _ => "Unknown"
};

Console.WriteLine(action);

enum Light
{
    Red,
    Yellow,
    Green
}`,
      output: `Green
2
Go`,
    },
    { type: 'h', text: { en: 'Example 2: Reading an enum from text', gu: 'ઉદાહરણ 2: Text માંથી enum વાંચવું' } },
    {
      type: 'p',
      text: {
        en: 'Users type text, not enum values. `Enum.TryParse` converts safely, and `Enum.IsDefined` rejects numbers that are not in the list.',
        gu: 'Users text લખે છે, enum values નહીં. `Enum.TryParse` સલામત રીતે ફેરવે છે, અને `Enum.IsDefined` યાદીમાં ન હોય તેવા numbers નકારે છે.',
      },
    },
    {
      type: 'code',
      code: `foreach (var day in Enum.GetValues<Day>())
{
    Console.WriteLine($"{(int)day} {day}");
}

string[] inputs = ["tuesday", "Holiday", "99"];

foreach (var input in inputs)
{
    bool ok = Enum.TryParse(input, ignoreCase: true, out Day day) && Enum.IsDefined(day);
    Console.WriteLine(ok ? $"{input} -> {day}" : $"{input} -> not a day");
}

enum Day
{
    Monday = 1,
    Tuesday,
    Wednesday
}`,
      output: `1 Monday
2 Tuesday
3 Wednesday
tuesday -> Tuesday
Holiday -> not a day
99 -> not a day`,
    },
    {
      type: 'p',
      text: {
        en: 'You can choose the starting number. After `Monday = 1`, the others continue as 2 and 3.',
        gu: 'શરૂઆતનો number તમે પસંદ કરી શકો. `Monday = 1` પછી બીજા 2 અને 3 તરીકે આગળ વધે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A struct is copied', gu: 'ઉદાહરણ 3: Struct ની copy થાય છે' } },
    {
      type: 'p',
      text: {
        en: 'After `second = first` there are two separate points. A method also receives its own copy.',
        gu: '`second = first` પછી બે અલગ points હોય છે. Method ને પણ પોતાની copy મળે છે.',
      },
    },
    {
      type: 'code',
      code: `var first = new Point { X = 1, Y = 2 };
var second = first;
second.X = 100;

Console.WriteLine(first.X);
Console.WriteLine(second.X);

Move(first);
Console.WriteLine(first.X);

void Move(Point point)
{
    point.X += 50;
}

struct Point
{
    public int X;
    public int Y;
}`,
      output: `1
100
1`,
    },
    { type: 'h', text: { en: 'Example 4: Comparing records', gu: 'ઉદાહરણ 4: Records સરખાવવા' } },
    {
      type: 'p',
      text: {
        en: 'Records with the same values are equal, they print nicely, and `with` makes a changed copy.',
        gu: 'સરખી values વાળા records equal હોય છે, સરસ રીતે છપાય છે, અને `with` ફેરફાર વાળી copy બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `var first = new Student("Asha", 80);
var second = new Student("Asha", 80);
var third = first with { Marks = 95 };

Console.WriteLine(first == second);
Console.WriteLine(first);
Console.WriteLine(third);

record Student(string Name, int Marks);`,
      output: `True
Student { Name = Asha, Marks = 80 }
Student { Name = Asha, Marks = 95 }`,
    },
    { type: 'h', text: { en: 'Example 5: Tracking a parcel', gu: 'ઉદાહરણ 5: Parcel tracking' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case using all three. An `enum` holds the status, a `record struct` holds the money, and a `record` holds the order. Each step creates a new order, so the history is kept.',
        gu: 'ત્રણેય વાપરતો વાસ્તવિક કિસ્સો. `enum` status રાખે છે, `record struct` પૈસા રાખે છે, અને `record` order રાખે છે. દરેક પગલે નવો order બને છે, એટલે history સચવાય છે.',
      },
    },
    {
      type: 'code',
      code: `var placed = new Order(7, new Money(450, "INR"), Status.Placed);
var shipped = placed with { Status = Status.Shipped };
var delivered = shipped with { Status = Status.Delivered };

Order[] history = [placed, shipped, delivered];

foreach (var order in history)
{
    Console.WriteLine($"Order {order.Id}: {order.Status} - {Message(order.Status)}");
}

Console.WriteLine(placed.Total);
Console.WriteLine(placed.Total == new Money(450, "INR"));

string Message(Status status) => status switch
{
    Status.Placed => "we got your order",
    Status.Shipped => "it is on the way",
    Status.Delivered => "enjoy",
    _ => "unknown"
};

enum Status
{
    Placed,
    Shipped,
    Delivered
}

readonly record struct Money(int Amount, string Currency);

record Order(int Id, Money Total, Status Status);`,
      output: `Order 7: Placed - we got your order
Order 7: Shipped - it is on the way
Order 7: Delivered - enjoy
Money { Amount = 450, Currency = INR }
True`,
    },
    {
      type: 'list',
      items: [
        { en: '`placed` still says `Placed` after the others were made.', gu: 'બીજા બન્યા પછી પણ `placed` નું status `Placed` જ છે.' },
        { en: '`readonly record struct` is a small value type that cannot be changed after creation.', gu: '`readonly record struct` એ નાનો value type છે, જે બન્યા પછી બદલાતો નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Quick memory aid: **enum** for choices, **record** for data, **struct** for tiny values, **class** for the rest.',
        gu: 'યાદ રાખવાની ટૂંકી રીત: વિકલ્પો માટે **enum**, data માટે **record**, નાની values માટે **struct**, બાકી બધા માટે **class**.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Difference between a class and a struct?', gu: 'Class અને struct માં ફરક?' },
      a: {
        en: 'A class is a reference type and supports inheritance. A struct is a value type, is copied on assignment and cannot inherit from another struct or class, though it can implement interfaces.',
        gu: 'Class reference type છે અને inheritance ને support કરે છે. Struct value type છે, assign કરો ત્યારે copy થાય છે અને બીજી struct કે class માંથી inherit કરી શકતી નથી, પણ interfaces implement કરી શકે છે.',
      },
    },
    {
      q: { en: 'When would you use a record?', gu: 'Record ક્યારે વાપરશો?' },
      a: {
        en: 'For data objects such as API requests and responses (DTOs), where equality by value and immutability are useful.',
        gu: 'API request અને response (DTO) જેવા data objects માટે, જ્યાં value થી સરખામણી અને immutability કામ લાગે.',
      },
    },
  ],
};
