import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'constructors-properties',
  title: { en: 'Constructors and properties', gu: 'Constructors અને properties' },
  summary: {
    en: 'Set up an object when it is born and read or change its data safely.',
    gu: 'Object બને ત્યારે જ તેને તૈયાર કરો અને તેનો data સલામત રીતે વાંચો કે બદલો.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What is a constructor?', gu: 'Constructor શું છે?' } },
    {
      type: 'p',
      text: {
        en: 'A **constructor** is a special method that runs automatically when you write `new`. It has the same name as the class and no return type. Think of a school admission form: the name and class must be filled on the first day.',
        gu: '**Constructor** એ ખાસ method છે, જે `new` લખો ત્યારે આપમેળે ચાલે છે. તેનું નામ class જેવું જ હોય અને return type હોતો નથી. શાળાના admission form જેવું: નામ અને ધોરણ પહેલા દિવસે જ ભરવા પડે.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'We need it so that an object is **never half ready**. Without a constructor someone can create a student and forget to give the name. With a constructor that asks for the name, the compiler does not allow that mistake.',
        gu: 'તેની જરૂર એટલા માટે કે object **ક્યારેય અધૂરું ન રહે**. Constructor વગર કોઈ student બનાવીને નામ આપવાનું ભૂલી શકે. નામ માગતું constructor હોય તો compiler એ ભૂલ થવા જ ન દે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે, પગલું પ્રમાણે' } },
    {
      type: 'list',
      items: [
        { en: 'You write `new Student("Asha", 8)`.', gu: 'તમે `new Student("Asha", 8)` લખો છો.' },
        { en: 'C# creates an empty object in memory. Numbers start as `0` and references as `null`.', gu: 'C# memory માં ખાલી object બનાવે છે. Numbers `0` થી અને references `null` થી શરૂ થાય છે.' },
        { en: 'The matching constructor runs and fills the data.', gu: 'મેળ ખાતું constructor ચાલે છે અને data ભરે છે.' },
        { en: 'If there is an object initializer `{ ... }`, it is applied after the constructor.', gu: 'Object initializer `{ ... }` હોય તો તે constructor પછી લાગુ થાય છે.' },
        { en: 'The ready object is given back to your variable.', gu: 'તૈયાર object તમારા variable ને મળે છે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A class can have **many constructors** with different parameters. This is called constructor overloading. `: this(...)` lets one constructor call another, so the setup code is written only once.',
        gu: 'એક class માં અલગ parameters વાળા **ઘણા constructors** હોઈ શકે. તેને constructor overloading કહે છે. `: this(...)` થી એક constructor બીજાને બોલાવી શકે, એટલે તૈયારીનો કોડ એક જ વાર લખવો પડે.',
      },
    },
    { type: 'h', text: { en: 'Properties', gu: 'Properties' } },
    {
      type: 'p',
      text: {
        en: 'A **property** looks like a variable from outside, but it has a `get` (read) and a `set` (write) inside. So you can add rules. The `field` keyword means the hidden storage of that property.',
        gu: '**Property** બહારથી variable જેવી દેખાય છે, પણ અંદર `get` (વાંચવું) અને `set` (લખવું) હોય છે. એટલે તમે નિયમો ઉમેરી શકો. `field` keyword એટલે તે property ની છુપાયેલી જગ્યા.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'Think of a bank counter. You do not walk into the locker room yourself. You hand the money to the clerk (`set`), who checks the notes, and you ask the clerk for your balance (`get`).',
        gu: 'Bank counter નો વિચાર કરો. તમે જાતે locker room માં જતા નથી. પૈસા clerk ને આપો છો (`set`), તે નોટો ચકાસે છે, અને balance પણ clerk પાસેથી પૂછો છો (`get`).',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Written as', gu: 'લખવાની રીત' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '{ get; set; }', gu: '{ get; set; }' }, { en: 'Read and change any time.', gu: 'ગમે ત્યારે વાંચો અને બદલો.' }],
        [{ en: '{ get; }', gu: '{ get; }' }, { en: 'Set only in the constructor or at declaration.', gu: 'ફક્ત constructor અથવા declaration માં set થાય.' }],
        [{ en: '{ get; init; }', gu: '{ get; init; }' }, { en: 'Set only while creating the object.', gu: 'ફક્ત object બનાવતી વખતે set થાય.' }],
        [{ en: 'required', gu: 'required' }, { en: 'Must be given while creating.', gu: 'બનાવતી વખતે આપવી ફરજિયાત.' }],
        [{ en: '=> expression', gu: '=> expression' }, { en: 'Read only, calculated every time you ask.', gu: 'ફક્ત વાંચી શકાય, દરેક વખતે પૂછો ત્યારે ગણાય.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use what', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use a **constructor** for values the object cannot live without.', gu: 'જે values વગર object ચાલે જ નહીં તેના માટે **constructor** વાપરો.' },
        { en: 'Use **properties** with an initializer for optional or many values.', gu: 'વૈકલ્પિક અથવા ઘણી values માટે initializer સાથે **properties** વાપરો.' },
        { en: 'Use a **calculated property** for values that come from other values, such as a total.', gu: 'બીજી values પરથી બનતી value, જેમ કે total, માટે **calculated property** વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing a return type like `void` before the constructor. Then it becomes an ordinary method and C# reports an error, because a member cannot have the class name.', gu: 'Constructor પહેલાં `void` જેવો return type લખવો. તો તે સામાન્ય method બની જાય અને C# error આપે છે, કારણ કે member નું નામ class જેવું ન હોઈ શકે.' },
        { en: 'Expecting `new Student()` to work after you added your own constructor with parameters. The free default constructor is gone.', gu: 'Parameters વાળું પોતાનું constructor ઉમેર્યા પછી પણ `new Student()` ચાલશે એમ માનવું. મફતમાં મળતું default constructor હવે રહેતું નથી.' },
        { en: 'Writing `set => Price = value;` inside the `Price` property. It calls itself again and again until the program crashes. Write `field = value`.', gu: '`Price` property ની અંદર `set => Price = value;` લખવું. તે પોતાને વારંવાર બોલાવે છે અને program બંધ પડે છે. `field = value` લખો.' },
        { en: 'Doing slow work, such as reading a big file, inside a constructor.', gu: 'Constructor ની અંદર મોટી file વાંચવા જેવું ધીમું કામ કરવું.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Short form: `class Point(int x, int y)` is called a **primary constructor**. The parameters can be used anywhere inside the class.',
        gu: 'ટૂંકી રીત: `class Point(int x, int y)` ને **primary constructor** કહે છે. તેના parameters class ની અંદર ગમે ત્યાં વાપરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Example 1: A simple constructor', gu: 'ઉદાહરણ 1: સાદું constructor' } },
    {
      type: 'p',
      text: {
        en: 'The constructor takes a name and prints a message, so you can see exactly when it runs.',
        gu: 'Constructor નામ લે છે અને message છાપે છે, એટલે તે બરાબર ક્યારે ચાલે છે તે દેખાય.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine("Before new");

var pet = new Pet("Moti");

Console.WriteLine($"After new: {pet.Name}");

class Pet
{
    public string Name { get; }

    public Pet(string name)
    {
        Console.WriteLine("Constructor is running");
        Name = name;
    }
}`,
      output: `Before new
Constructor is running
After new: Moti`,
    },
    { type: 'h', text: { en: 'Example 2: Two constructors', gu: 'ઉદાહરણ 2: બે constructors' } },
    {
      type: 'p',
      text: {
        en: 'A student can be created with a standard, or without one. In the second case the standard becomes 1.',
        gu: 'Student ધોરણ આપીને અથવા આપ્યા વગર બનાવી શકાય. બીજા કિસ્સામાં ધોરણ 1 થઈ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `var first = new Student("Asha", 8);
var second = new Student("Ravi");

Console.WriteLine($"{first.Name} - {first.Standard}");
Console.WriteLine($"{second.Name} - {second.Standard}");

class Student
{
    public string Name { get; }
    public int Standard { get; set; }

    public Student(string name, int standard)
    {
        Name = name;
        Standard = standard;
    }

    public Student(string name) : this(name, 1)
    {
    }
}`,
      output: `Asha - 8
Ravi - 1`,
    },
    {
      type: 'p',
      text: {
        en: '`: this(name, 1)` sends the work to the first constructor.',
        gu: '`: this(name, 1)` કામ પહેલા constructor ને સોંપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A calculated property', gu: 'ઉદાહરણ 3: Calculated property' } },
    {
      type: 'p',
      text: {
        en: '`Area` is not stored anywhere. It is worked out each time you read it, so it can never be out of date.',
        gu: '`Area` ક્યાંય સાચવાતું નથી. તમે વાંચો ત્યારે દરેક વખતે ગણાય છે, એટલે તે ક્યારેય જૂનું રહેતું નથી.',
      },
    },
    {
      type: 'code',
      code: `var room = new Room(4, 5);
Console.WriteLine(room.Area);

room.Width = 10;
Console.WriteLine(room.Area);

class Room(int length, int width)
{
    public int Length { get; set; } = length;
    public int Width { get; set; } = width;

    public int Area => Length * Width;
}`,
      output: `20
40`,
    },
    { type: 'h', text: { en: 'Example 4: A property with a rule', gu: 'ઉદાહરણ 4: નિયમ વાળી property' } },
    {
      type: 'p',
      text: {
        en: 'A price below zero makes no sense. The `set` part changes any negative value to 0.',
        gu: 'શૂન્યથી ઓછી કિંમતનો કોઈ અર્થ નથી. `set` ભાગ કોઈપણ ઋણ value ને 0 કરી દે છે.',
      },
    },
    {
      type: 'code',
      code: `var item = new Product { Name = "Notebook", Price = -50 };

Console.WriteLine(item.Name);
Console.WriteLine(item.Price);

item.Price = 40;
Console.WriteLine(item.Price);

class Product
{
    public required string Name { get; init; }

    public int Price
    {
        get;
        set => field = value < 0 ? 0 : value;
    }
}`,
      output: `Notebook
0
40`,
    },
    {
      type: 'list',
      items: [
        { en: '`required` forces the caller to give `Name`. Leaving it out is a compile error.', gu: '`required` caller ને `Name` આપવા ફરજ પાડે છે. ન આપો તો compile error આવે.' },
        { en: '`init` means `item.Name = "Bag";` is not allowed later.', gu: '`init` એટલે પછીથી `item.Name = "Bag";` લખી શકાય નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: A food order', gu: 'ઉદાહરણ 5: ખાવાનો order' } },
    {
      type: 'p',
      text: {
        en: 'A realistic mix: the constructor takes the must-have values and rejects bad ones, an initializer adds the optional note, and the total is calculated.',
        gu: 'વાસ્તવિક મિશ્રણ: constructor જરૂરી values લે છે અને ખોટી values નકારે છે, initializer વૈકલ્પિક note ઉમેરે છે, અને total ગણાય છે.',
      },
    },
    {
      type: 'code',
      code: `var first = new Order("Dosa", 80, 2);
var second = new Order("Tea", 15, 0) { Note = "Less sugar" };

first.Print();
second.Print();

second.AddOne();
second.Print();

class Order
{
    public string Dish { get; }
    public int Price { get; }
    public int Quantity { get; private set; }
    public string Note { get; init; } = "None";

    public int Total => Price * Quantity;

    public Order(string dish, int price, int quantity)
    {
        Dish = dish;
        Price = price;
        Quantity = quantity < 1 ? 1 : quantity;
    }

    public void AddOne()
    {
        Quantity++;
    }

    public void Print()
    {
        Console.WriteLine($"{Dish} x {Quantity} = {Total} (Note: {Note})");
    }
}`,
      output: `Dosa x 2 = 160 (Note: None)
Tea x 1 = 15 (Note: Less sugar)
Tea x 2 = 30 (Note: Less sugar)`,
    },
    {
      type: 'list',
      items: [
        { en: 'A quantity of 0 was fixed to 1 inside the constructor.', gu: '0 quantity ને constructor ની અંદર 1 કરી દેવામાં આવી.' },
        { en: '`Quantity` has a `private set`, so only the class itself can change it, through `AddOne`.', gu: '`Quantity` માં `private set` છે, એટલે ફક્ત class પોતે જ `AddOne` દ્વારા બદલી શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A good constructor leaves the object **ready to use**. A good property keeps it **correct** afterwards.',
        gu: 'સારું constructor object ને **વાપરવા તૈયાર** રાખે છે. સારી property પછી પણ તેને **સાચું** રાખે છે.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is a default constructor?', gu: 'Default constructor શું છે?' },
      a: {
        en: 'A constructor with no parameters. The compiler adds one only when the class has no constructor of its own.',
        gu: 'Parameter વગરનું constructor. Class માં પોતાનું કોઈ constructor ન હોય ત્યારે જ compiler તે ઉમેરે છે.',
      },
    },
    {
      q: { en: 'What is the difference between a field and a property?', gu: 'Field અને property માં શું ફરક છે?' },
      a: {
        en: 'A field stores data directly. A property gives controlled access using `get` and `set`, so you can check values before saving them.',
        gu: 'Field data સીધો રાખે છે. Property `get` અને `set` દ્વારા નિયંત્રિત access આપે છે, એટલે value સાચવતા પહેલાં ચકાસી શકાય.',
      },
    },
  ],
};
