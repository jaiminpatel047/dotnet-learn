import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'design-patterns',
  title: { en: 'Design patterns', gu: 'Design patterns' },
  summary: {
    en: 'Tested solutions for problems that come again and again.',
    gu: 'વારંવાર આવતી સમસ્યાઓના અજમાવેલા ઉકેલ.',
  },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'A **design pattern** is a known way to solve a common problem. It is not ready code. It is like a cooking method such as "tadka": once you know it, you can use it in many dishes.',
        gu: '**Design pattern** એટલે સામાન્ય સમસ્યા ઉકેલવાની જાણીતી રીત. તે તૈયાર કોડ નથી. તે "વઘાર" જેવી રસોઈની રીત છે: એક વાર આવડે એટલે ઘણી વાનગીમાં વાપરી શકો.',
      },
    },
    { type: 'h', text: { en: 'Why learn them?', gu: 'કેમ શીખવા?' } },
    {
      type: 'p',
      text: {
        en: 'You do not have to invent a solution that thousands of programmers already found. Patterns also give a shared language: when you say "use a factory here", your team understands at once.',
        gu: 'હજારો programmer એ શોધી ચૂકેલો ઉકેલ તમારે ફરી શોધવો પડતો નથી. Pattern એક સામાન્ય ભાષા પણ આપે છે: "અહીં factory વાપરો" કહો એટલે team તરત સમજે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Group', gu: 'Group' },
        { en: 'About', gu: 'શેના વિશે' },
        { en: 'Examples', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [
          { en: 'Creational', gu: 'Creational' },
          { en: 'Creating objects', gu: 'Object બનાવવા' },
          { en: 'Singleton, Factory, Builder', gu: 'Singleton, Factory, Builder' },
        ],
        [
          { en: 'Structural', gu: 'Structural' },
          { en: 'Joining objects', gu: 'Object જોડવા' },
          { en: 'Adapter, Decorator, Facade', gu: 'Adapter, Decorator, Facade' },
        ],
        [
          { en: 'Behavioral', gu: 'Behavioral' },
          { en: 'How objects talk', gu: 'Object વચ્ચેની વાતચીત' },
          { en: 'Strategy, Observer, Command', gu: 'Strategy, Observer, Command' },
        ],
      ],
    },
    { type: 'h', text: { en: 'The five patterns in this lesson', gu: 'આ lesson ના પાંચ pattern' } },
    {
      type: 'list',
      items: [
        { en: '**Singleton**: a school has only one principal. Only one object of the class exists.', gu: '**Singleton**: શાળામાં આચાર્ય એક જ હોય. Class નો એક જ object હોય.' },
        { en: '**Factory**: at a juice shop you only say "mango". The shop knows how to make it.', gu: '**Factory**: Juice ની દુકાને તમે ફક્ત "mango" કહો. બનાવવાની રીત દુકાન જાણે.' },
        { en: '**Strategy**: you reach school by walking or by bus. Same goal, different way.', gu: '**Strategy**: શાળાએ ચાલીને કે bus માં જવાય. મંજિલ એક, રીત અલગ.' },
        { en: '**Observer**: when the school bell rings, everyone who is listening reacts.', gu: '**Observer**: શાળાનો ઘંટ વાગે એટલે સાંભળનાર દરેક પ્રતિક્રિયા આપે.' },
        { en: '**Decorator**: a gift wrapper adds something around the gift without changing the gift.', gu: '**Decorator**: Gift wrapper ભેટ બદલ્યા વગર તેની ફરતે કંઈક ઉમેરે.' },
      ],
    },
    { type: 'h', text: { en: 'How to choose a pattern', gu: 'Pattern કેવી રીતે પસંદ કરવો' } },
    {
      type: 'list',
      items: [
        { en: 'First describe the problem in one sentence.', gu: 'પહેલાં સમસ્યા એક વાક્યમાં લખો.' },
        { en: 'See whether plain code solves it. A method or a `Func` is often enough.', gu: 'સાદા કોડથી ઉકેલાય છે કે નહીં તે જુઓ. ઘણી વાર એક method કે `Func` પૂરતું છે.' },
        { en: 'Use a pattern only when the problem keeps coming back.', gu: 'સમસ્યા વારંવાર આવે ત્યારે જ pattern વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Adding patterns just to look clever. The code becomes harder to read.', gu: 'હોશિયાર દેખાવા pattern ઉમેરવા. કોડ વાંચવો અઘરો બને.' },
        { en: 'Using Singleton as a global bag for everything.', gu: 'Singleton ને બધું ભરવાની global થેલી બનાવવી.' },
        { en: 'Writing by hand what .NET already gives: DI, events and `IEnumerable`.', gu: '.NET પહેલેથી આપે છે તે હાથે લખવું: DI, event અને `IEnumerable`.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Singleton, only one object', gu: 'ઉદાહરણ 1: Singleton, ફક્ત એક object' } },
    {
      type: 'p',
      text: {
        en: 'We ask for the principal twice and get the very same object both times. The private constructor stops anyone from making another.',
        gu: 'આપણે બે વાર આચાર્ય માગીએ છીએ અને બંને વાર એ જ object મળે છે. Private constructor બીજો object બનાવતા અટકાવે છે.',
      },
    },
    {
      type: 'code',
      code: `var a = Principal.Instance;
var b = Principal.Instance;
Console.WriteLine(ReferenceEquals(a, b));

sealed class Principal
{
    private static readonly Lazy<Principal> instance = new(() => new Principal());

    private Principal()
    {
    }

    public static Principal Instance
    {
        get { return instance.Value; }
    }
}`,
      output: 'True',
    },
    {
      type: 'p',
      text: {
        en: '`Lazy<T>` creates the object only on first use, and safely even with many threads. In ASP.NET Core, register with `AddSingleton` instead of writing this by hand.',
        gu: '`Lazy<T>` પહેલી વાર જરૂર પડે ત્યારે જ object બનાવે છે, ઘણા thread હોય તો પણ સુરક્ષિત રીતે. ASP.NET Core માં આ હાથે લખવાને બદલે `AddSingleton` થી register કરો.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Factory, ask do not build', gu: 'ઉદાહરણ 2: Factory, બનાવો નહીં માગો' } },
    {
      type: 'p',
      text: {
        en: 'The caller only gives a word. The **factory** decides which class to create.',
        gu: 'Caller ફક્ત એક શબ્દ આપે છે. કઈ class બનાવવી તે **factory** નક્કી કરે છે.',
      },
    },
    {
      type: 'code',
      code: `string[] orders = ["bike", "car"];

foreach (string order in orders)
{
    IVehicle vehicle = VehicleFactory.Create(order);
    Console.WriteLine($"{order} has {vehicle.Wheels} wheels");
}

interface IVehicle
{
    int Wheels { get; }
}

class Bike : IVehicle
{
    public int Wheels => 2;
}

class Car : IVehicle
{
    public int Wheels => 4;
}

static class VehicleFactory
{
    public static IVehicle Create(string type)
    {
        return type switch
        {
            "bike" => new Bike(),
            "car" => new Car(),
            _ => throw new ArgumentException("Unknown vehicle")
        };
    }
}`,
      output: `bike has 2 wheels
car has 4 wheels`,
    },
    { type: 'h', text: { en: 'Example 3: Strategy, swap the method', gu: 'ઉદાહરણ 3: Strategy, રીત બદલો' } },
    {
      type: 'p',
      text: {
        en: 'The way of giving a discount is passed in. In C# a `Func` is often all you need for a **strategy**.',
        gu: 'Discount આપવાની રીત બહારથી અપાય છે. C# માં **strategy** માટે ઘણી વાર એક `Func` પૂરતું છે.',
      },
    },
    {
      type: 'code',
      code: `Func<decimal, decimal> festival = price => price * 0.8m;
Func<decimal, decimal> normal = price => price;

decimal Pay(decimal price, Func<decimal, decimal> discount)
{
    return discount(price);
}

Console.WriteLine(Pay(1000m, festival));
Console.WriteLine(Pay(1000m, normal));`,
      output: `800.0
1000`,
    },
    { type: 'h', text: { en: 'Example 4: Observer, tell everyone who listens', gu: 'ઉદાહરણ 4: Observer, સાંભળનાર બધાને કહો' } },
    {
      type: 'p',
      text: {
        en: 'A shop announces that new stock arrived. Each subscriber reacts in its own way. In C# the `event` keyword is the built-in **observer**.',
        gu: 'દુકાન જાહેર કરે છે કે નવો માલ આવ્યો. દરેક subscriber પોતાની રીતે પ્રતિક્રિયા આપે છે. C# માં `event` keyword એ તૈયાર **observer** છે.',
      },
    },
    {
      type: 'code',
      code: `var shop = new Shop();

shop.StockArrived += item => Console.WriteLine($"Asha: I will buy {item}");
shop.StockArrived += item => Console.WriteLine($"Ravi: send me the price of {item}");

shop.AddStock("Mango");

class Shop
{
    public event Action<string>? StockArrived;

    public void AddStock(string item)
    {
        Console.WriteLine($"Shop: {item} arrived");
        StockArrived?.Invoke(item);
    }
}`,
      output: `Shop: Mango arrived
Asha: I will buy Mango
Ravi: send me the price of Mango`,
    },
    { type: 'h', text: { en: 'Example 5: Repository with a Decorator', gu: 'ઉદાહરણ 5: Decorator સાથે Repository' } },
    {
      type: 'p',
      text: {
        en: 'A repository gives product prices. We wrap it in a **decorator** that remembers answers. The caller sees the same interface, and the old repository class is not edited.',
        gu: 'Repository product ના ભાવ આપે છે. આપણે તેને જવાબ યાદ રાખતા **decorator** માં વીંટીએ છીએ. Caller ને એ જ interface દેખાય છે, અને જૂની repository class બદલાતી નથી.',
      },
    },
    {
      type: 'code',
      code: `IPriceRepository repository = new CachedPriceRepository(new DatabasePriceRepository());

Console.WriteLine(repository.GetPrice("Pen"));
Console.WriteLine(repository.GetPrice("Pen"));

interface IPriceRepository
{
    int GetPrice(string product);
}

class DatabasePriceRepository : IPriceRepository
{
    public int GetPrice(string product)
    {
        Console.WriteLine($"Reading {product} from database");
        return 10;
    }
}

class CachedPriceRepository(IPriceRepository inner) : IPriceRepository
{
    private readonly Dictionary<string, int> saved = [];

    public int GetPrice(string product)
    {
        if (!saved.TryGetValue(product, out int price))
        {
            price = inner.GetPrice(product);
            saved[product] = price;
        }

        return price;
    }
}`,
      output: `Reading Pen from database
10
10`,
    },
    {
      type: 'tip',
      text: {
        en: 'Remember the problem each pattern solves, not only its code.',
        gu: 'ફક્ત કોડ નહીં, દરેક pattern કઈ સમસ્યા ઉકેલે છે તે યાદ રાખો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the Repository pattern?', gu: 'Repository pattern શું છે?' },
      a: {
        en: 'It puts data access behind an interface, so business code does not know how or where data is stored.',
        gu: 'તે data access ને interface પાછળ મૂકે છે, એટલે business કોડને ખબર ન પડે કે data ક્યાં અને કેવી રીતે સચવાય છે.',
      },
    },
    {
      q: { en: 'Why can Singleton be a problem?', gu: 'Singleton ક્યારે સમસ્યા બને?' },
      a: {
        en: 'It behaves like a global variable: tests become harder and shared changing data must be thread safe.',
        gu: 'તે global variable જેવું વર્તે છે: test કરવું અઘરું બને અને બદલાતો shared data thread safe રાખવો પડે.',
      },
    },
  ],
};
