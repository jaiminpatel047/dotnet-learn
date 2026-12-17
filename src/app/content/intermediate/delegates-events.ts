import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'delegates-events',
  title: { en: 'Delegates and events', gu: 'Delegates અને events' },
  summary: {
    en: 'Keep a method in a variable and tell others when something happens.',
    gu: 'Method ને variable માં રાખો અને કંઈક બને ત્યારે બીજાને જાણ કરો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What is a delegate?', gu: 'Delegate એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: 'A **delegate** is a variable that holds a method. Think of a TV remote button: the button can be set to do different jobs, and pressing it runs the job you set.',
        gu: '**Delegate** એટલે method રાખતું variable. TV remote ના button જેવું: button પર જુદાં કામ set કરી શકાય, અને દબાવો એટલે set કરેલું કામ થાય.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes a piece of code knows **when** to do something but not **what** to do. A calculator button knows it was pressed; the actual sum is chosen by someone else. A delegate lets you hand over the "what" as a value, just like handing over a number.',
        gu: 'ક્યારેક કોડને ખબર હોય કે કામ **ક્યારે** કરવું, પણ **શું** કરવું તે ખબર ન હોય. Calculator નું button જાણે છે કે તે દબાયું; કઈ ગણતરી કરવી તે બીજો નક્કી કરે. Delegate થી "શું કરવું" ને સંખ્યાની જેમ value તરીકે આપી શકાય.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે?' } },
    {
      type: 'list',
      items: [
        { en: 'A delegate type describes the shape of a method: its parameters and return type.', gu: 'Delegate type method નો આકાર નક્કી કરે છે: તેના parameters અને return type.' },
        { en: 'Any method with the same shape can be stored in it. Write the name without `()`.', gu: 'એ જ આકારની કોઈ પણ method તેમાં રાખી શકાય. નામ `()` વગર લખો.' },
        { en: 'Call the variable like a method to run what it holds.', gu: 'Variable ને method ની જેમ call કરો એટલે અંદરની method ચાલે.' },
        { en: '`+=` adds one more method and `-=` removes one. This is a **multicast** delegate.', gu: '`+=` બીજી method ઉમેરે અને `-=` કાઢે. આને **multicast** delegate કહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Action, Func and Predicate', gu: 'Action, Func અને Predicate' } },
    {
      type: 'p',
      text: {
        en: 'You rarely need to declare your own delegate. .NET already has ready-made ones. The last type in `Func` is the return type.',
        gu: 'પોતાનો delegate બનાવવાની જરૂર ભાગ્યે જ પડે. .NET માં તૈયાર delegates છે. `Func` માં છેલ્લો type એ return type છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Delegate', gu: 'Delegate' },
        { en: 'Method shape', gu: 'Method નો આકાર' },
      ],
      rows: [
        [{ en: '`Action`', gu: '`Action`' }, { en: 'No input, returns nothing.', gu: 'Input નહીં, કંઈ પાછું ન આપે.' }],
        [{ en: '`Action<string>`', gu: '`Action<string>`' }, { en: 'Takes a `string`, returns nothing.', gu: '`string` લે, કંઈ પાછું ન આપે.' }],
        [{ en: '`Func<int, int>`', gu: '`Func<int, int>`' }, { en: 'Takes an `int`, returns an `int`.', gu: '`int` લે, `int` આપે.' }],
        [{ en: '`Func<int, int, bool>`', gu: '`Func<int, int, bool>`' }, { en: 'Takes two `int`s, returns a `bool`.', gu: 'બે `int` લે, `bool` આપે.' }],
        [{ en: '`Predicate<T>`', gu: '`Predicate<T>`' }, { en: 'Takes a `T`, answers yes or no.', gu: '`T` લે, હા કે ના કહે.' }],
      ],
    },
    { type: 'h', text: { en: 'What is an event?', gu: 'Event એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: 'An **event** is like a school bell. The bell rings, and everyone who is listening reacts. The class that has the event is the **publisher**; the methods that listen are **subscribers**. Listeners join with `+=` and leave with `-=`. The publisher does not need to know who they are.',
        gu: '**Event** school ના bell જેવો છે. Bell વાગે એટલે સાંભળનાર બધા પોતાનું કામ કરે. જે class માં event છે તે **publisher**; સાંભળતી methods **subscribers**. સાંભળવા `+=` અને છોડવા `-=` વપરાય. Publisher ને ખબર હોવી જરૂરી નથી કે કોણ સાંભળે છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'Declare it inside a class with the `event` keyword.', gu: 'Class ની અંદર `event` keyword થી declare કરો.' },
        { en: 'Raise it with `Name?.Invoke(...)`. The `?.` does nothing when nobody is listening.', gu: '`Name?.Invoke(...)` થી raise કરો. કોઈ સાંભળતું ન હોય તો `?.` ને લીધે કંઈ ન થાય.' },
        { en: 'Code outside the class can only subscribe or unsubscribe.', gu: 'Class બહારનો કોડ ફક્ત subscribe કે unsubscribe કરી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use them', gu: 'ક્યારે વાપરવા?' } },
    {
      type: 'p',
      text: {
        en: 'Use a delegate to pass behaviour into a method, such as a filter or a formatting rule. Use an event when one object must tell others "something happened", such as an order placed, a download finished or a button clicked.',
        gu: 'Method ને વર્તન આપવું હોય, જેમ કે filter કે format નો નિયમ, ત્યારે delegate વાપરો. એક object એ બીજાને "કંઈક બન્યું" કહેવું હોય, જેમ કે order મુકાયો, download પૂરું થયું કે button દબાયું, ત્યારે event વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `work = Add();` instead of `work = Add;`. The first one runs the method; the second stores it.', gu: '`work = Add;` ને બદલે `work = Add();` લખવું. બીજામાં method ચાલે છે; પહેલામાં સચવાય છે.' },
        { en: 'Calling an empty delegate without `?.`. It throws a `NullReferenceException`.', gu: '`?.` વગર ખાલી delegate call કરવો. `NullReferenceException` આવે.' },
        { en: 'A multicast `Func` returns only the result of the **last** method.', gu: 'Multicast `Func` ફક્ત **છેલ્લી** method નું પરિણામ આપે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Remove a listener with `-=` when you no longer need it. A long-living publisher keeps its listeners in memory.',
        gu: 'જરૂર ન હોય ત્યારે listener ને `-=` થી કાઢી નાખો. લાંબો સમય જીવતો publisher તેના listeners ને memory માં પકડી રાખે છે.',
      },
    },

    { type: 'h', text: { en: 'Example 1: One variable, two jobs', gu: 'ઉદાહરણ 1: એક variable, બે કામ' } },
    {
      type: 'p',
      text: {
        en: 'We declare our own delegate type and point it first at `Add`, then at `Multiply`.',
        gu: 'આપણે પોતાનો delegate type બનાવીએ અને તેમાં પહેલાં `Add`, પછી `Multiply` મૂકીએ.',
      },
    },
    {
      type: 'code',
      code: `int Add(int a, int b)
{
    return a + b;
}

int Multiply(int a, int b)
{
    return a * b;
}

Operation work = Add;
Console.WriteLine(work(4, 5));

work = Multiply;
Console.WriteLine(work(4, 5));

delegate int Operation(int a, int b);`,
      output: `9
20`,
    },
    {
      type: 'p',
      text: {
        en: 'The call `work(4, 5)` looks the same both times, but the answer depends on the method stored inside.',
        gu: '`work(4, 5)` બંને વખતે સરખું દેખાય છે, પણ જવાબ અંદર રાખેલી method પર આધાર રાખે છે.',
      },
    },

    { type: 'h', text: { en: 'Example 2: Action and Func', gu: 'ઉદાહરણ 2: Action અને Func' } },
    {
      type: 'p',
      text: {
        en: 'The ready-made delegates save us from declaring a type. `greet` holds two methods at once.',
        gu: 'તૈયાર delegates વાપરીએ તો type બનાવવો ન પડે. `greet` એકસાથે બે methods રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `void SayHello(string name)
{
    Console.WriteLine($"Hello {name}");
}

void SayBye(string name)
{
    Console.WriteLine($"Bye {name}");
}

int Square(int n)
{
    return n * n;
}

Action<string> greet = SayHello;
greet += SayBye;
greet("Asha");

Func<int, int> calculate = Square;
Console.WriteLine(calculate(6));`,
      output: `Hello Asha
Bye Asha
36`,
    },

    { type: 'h', text: { en: 'Example 3: Pass a method to a method', gu: 'ઉદાહરણ 3: Method ને method આપો' } },
    {
      type: 'p',
      text: {
        en: '`PrintMatching` knows how to loop, but you decide which numbers to print by passing a rule.',
        gu: '`PrintMatching` ને loop કરતાં આવડે છે, પણ કઈ સંખ્યા print કરવી તે તમે નિયમ આપીને નક્કી કરો છો.',
      },
    },
    {
      type: 'code',
      code: `bool IsEven(int n)
{
    return n % 2 == 0;
}

bool IsBig(int n)
{
    return n > 5;
}

void PrintMatching(int[] numbers, Func<int, bool> rule)
{
    var matches = new List<int>();

    foreach (int number in numbers)
    {
        if (rule(number))
        {
            matches.Add(number);
        }
    }

    Console.WriteLine(string.Join(", ", matches));
}

int[] data = [3, 4, 7, 10];

PrintMatching(data, IsEven);
PrintMatching(data, IsBig);`,
      output: `4, 10
7, 10`,
    },
    {
      type: 'p',
      text: {
        en: 'This is exactly the idea behind LINQ methods like `Where`.',
        gu: '`Where` જેવી LINQ methods આ જ વિચાર પર બનેલી છે.',
      },
    },

    { type: 'h', text: { en: 'Example 4: The school bell event', gu: 'ઉદાહરણ 4: School bell event' } },
    {
      type: 'p',
      text: {
        en: 'Students and teachers subscribe to the bell. Later the teachers stop listening.',
        gu: 'Students અને teachers bell ને subscribe કરે છે. પછી teachers સાંભળવાનું બંધ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `var bell = new SchoolBell();

void Students(string message)
{
    Console.WriteLine($"Students heard: {message}");
}

void Teachers(string message)
{
    Console.WriteLine($"Teachers heard: {message}");
}

bell.Rang += Students;
bell.Rang += Teachers;
bell.Ring("Lunch time");

bell.Rang -= Teachers;
bell.Ring("Home time");

class SchoolBell
{
    public event Action<string>? Rang;

    public void Ring(string message)
    {
        Rang?.Invoke(message);
    }
}`,
      output: `Students heard: Lunch time
Teachers heard: Lunch time
Students heard: Home time`,
    },

    { type: 'h', text: { en: 'Example 5: Order placed, many react', gu: 'ઉદાહરણ 5: Order મુકાયો, ઘણા પ્રતિભાવ આપે' } },
    {
      type: 'p',
      text: {
        en: 'This is the standard .NET event style. `EventHandler<T>` gives each listener the **sender** and the event data.',
        gu: 'આ .NET ની standard event રીત છે. `EventHandler<T>` દરેક listener ને **sender** અને event નો data આપે છે.',
      },
    },
    {
      type: 'code',
      code: `var shop = new Shop();
int totalSales = 0;

void SendMessage(object? sender, OrderEventArgs e)
{
    Console.WriteLine($"Message: order {e.OrderId} received");
}

void AddToSales(object? sender, OrderEventArgs e)
{
    totalSales += e.Amount;
    Console.WriteLine($"Sales now: {totalSales}");
}

shop.OrderPlaced += SendMessage;
shop.OrderPlaced += AddToSales;

shop.Place(101, 250);
shop.Place(102, 400);

class OrderEventArgs : EventArgs
{
    public int OrderId { get; }
    public int Amount { get; }

    public OrderEventArgs(int orderId, int amount)
    {
        OrderId = orderId;
        Amount = amount;
    }
}

class Shop
{
    public event EventHandler<OrderEventArgs>? OrderPlaced;

    public void Place(int orderId, int amount)
    {
        Console.WriteLine($"Order {orderId} saved");
        OrderPlaced?.Invoke(this, new OrderEventArgs(orderId, amount));
    }
}`,
      output: `Order 101 saved
Message: order 101 received
Sales now: 250
Order 102 saved
Message: order 102 received
Sales now: 650`,
    },
    {
      type: 'list',
      items: [
        { en: '`Shop` knows nothing about messages or sales. You can add a new listener without changing `Shop`.', gu: '`Shop` ને message કે sales વિશે કંઈ ખબર નથી. `Shop` બદલ્યા વગર નવો listener ઉમેરી શકાય.' },
        { en: '`this` is passed as the sender, so a listener can tell which shop raised the event.', gu: 'Sender તરીકે `this` અપાય છે, એટલે listener જાણી શકે કે કઈ shop એ event raise કર્યો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Name events after what happened, such as `OrderPlaced` or `Rang`, not after what a listener should do.',
        gu: 'Event નું નામ શું બન્યું તે પરથી રાખો, જેમ કે `OrderPlaced` કે `Rang`, listener એ શું કરવું તે પરથી નહીં.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the difference between a delegate and an event?', gu: 'Delegate અને event માં શું ફરક છે?' },
      a: {
        en: 'An event is a protected wrapper around a delegate. Outside the class you can only use `+=` and `-=`; only the class itself can raise it.',
        gu: 'Event એ delegate પરનું સુરક્ષા કવચ છે. Class ની બહારથી ફક્ત `+=` અને `-=` થઈ શકે; event ફક્ત class પોતે જ raise કરી શકે.',
      },
    },
    {
      q: { en: 'What is a multicast delegate?', gu: 'Multicast delegate શું છે?' },
      a: {
        en: 'A delegate that holds more than one method. Calling it runs all of them in the order they were added.',
        gu: 'એક કરતાં વધુ methods રાખતો delegate. તેને call કરો તો બધી methods ઉમેરાયાના ક્રમમાં ચાલે.',
      },
    },
  ],
};
