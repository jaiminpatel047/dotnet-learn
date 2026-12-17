import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'abstraction-interfaces',
  title: { en: 'Abstraction and interfaces', gu: 'Abstraction અને interfaces' },
  summary: {
    en: 'Show what something does and hide how it does it.',
    gu: 'વસ્તુ શું કરે છે તે બતાવો અને કેવી રીતે કરે છે તે છુપાવો.',
  },
  difficulty: 'Medium',
  minutes: 19,
  blocks: [
    { type: 'h', text: { en: 'What is it?', gu: 'તે શું છે?' } },
    {
      type: 'p',
      text: {
        en: '**Abstraction** means showing only the important part. With a TV remote you press the volume button. You do not need to know the circuit inside.',
        gu: '**Abstraction** એટલે ફક્ત જરૂરી ભાગ બતાવવો. TV remote માં તમે volume button દબાવો છો. અંદરની circuit જાણવાની જરૂર નથી.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'We need it so that the code which **uses** something does not depend on **how** it is made. You can change the inside, or swap one part for another, and the rest of the program does not notice. C# gives two tools for this: the **abstract class** and the **interface**.',
        gu: 'તેની જરૂર એટલા માટે કે વસ્તુ **વાપરતો** કોડ તે **કેવી રીતે** બની છે તેના પર આધાર ન રાખે. તમે અંદર ફેરફાર કરો કે એક ભાગની જગ્યાએ બીજો મૂકો, બાકીના program ને ખબર પણ ન પડે. C# તેના માટે બે સાધન આપે છે: **abstract class** અને **interface**.',
      },
    },
    { type: 'h', text: { en: 'Abstract class', gu: 'Abstract class' } },
    {
      type: 'p',
      text: {
        en: 'An `abstract` class is a half-made plan. You cannot create its object. Child classes must fill in the `abstract` methods.',
        gu: '`abstract` class એ અધૂરો નકશો છે. તેનું object બનાવી શકાતું નથી. Child classes એ `abstract` methods પૂરી કરવી જ પડે.',
      },
    },
    { type: 'h', text: { en: 'Interface', gu: 'Interface' } },
    {
      type: 'p',
      text: {
        en: 'An **interface** is a promise: a list of things a class agrees to do. A wall socket is like this. Any device with the right plug can use it. Interface names usually start with `I`.',
        gu: '**Interface** એટલે વચન: class કયા કામ કરશે તેની યાદી. દીવાલનું plug socket એવું જ છે. યોગ્ય plug વાળું કોઈપણ સાધન તે વાપરી શકે. Interface નું નામ સામાન્ય રીતે `I` થી શરૂ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે, પગલું પ્રમાણે' } },
    {
      type: 'list',
      items: [
        { en: 'Decide **what** must be done, for example "send a message".', gu: '**શું** કરવાનું છે તે નક્કી કરો, જેમ કે "message મોકલવો".' },
        { en: 'Write that as an interface or an abstract class, without the details.', gu: 'વિગત વગર તેને interface અથવા abstract class તરીકે લખો.' },
        { en: 'Write one or more classes that do the real work.', gu: 'ખરું કામ કરતી એક કે વધુ classes લખો.' },
        { en: 'Let the rest of the code ask for the interface type, not a particular class.', gu: 'બાકીનો કોડ કોઈ ખાસ class ને બદલે interface type માગે તેમ કરો.' },
        { en: 'Hand it the real object when you create things.', gu: 'વસ્તુઓ બનાવતી વખતે તેને ખરું object આપો.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Abstract class', gu: 'Abstract class' },
        { en: 'Interface', gu: 'Interface' },
      ],
      rows: [
        [{ en: 'How many?', gu: 'કેટલા?' }, { en: 'Only one parent', gu: 'ફક્ત એક parent' }, { en: 'Many', gu: 'ઘણા' }],
        [{ en: 'Instance fields', gu: 'Instance fields' }, { en: 'Allowed', gu: 'રાખી શકાય' }, { en: 'Not allowed', gu: 'રાખી શકાય નહીં' }],
        [{ en: 'Constructor', gu: 'Constructor' }, { en: 'Yes', gu: 'હોય' }, { en: 'No instance constructor', gu: 'Instance constructor ન હોય' }],
        [{ en: 'Best for', gu: 'ક્યારે સારું' }, { en: 'Related classes sharing code', gu: 'કોડ વહેંચતી સંબંધિત classes' }, { en: 'A common ability', gu: 'સમાન આવડત' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use an **abstract class** when the children are close relatives and share real code.', gu: 'Children નજીકના સંબંધી હોય અને ખરો કોડ વહેંચતા હોય ત્યારે **abstract class** વાપરો.' },
        { en: 'Use an **interface** when unrelated classes share one ability.', gu: 'સંબંધ વગરની classes એક આવડત વહેંચતી હોય ત્યારે **interface** વાપરો.' },
        { en: 'Use an interface when you want to swap the real service with a fake one in tests.', gu: 'Test માં ખરી service ની જગ્યાએ નકલી મૂકવી હોય ત્યારે interface વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `new Shape()` for an abstract class or `new IPayment()` for an interface. Neither compiles.', gu: 'Abstract class માટે `new Shape()` કે interface માટે `new IPayment()` લખવું. બંને compile થતા નથી.' },
        { en: 'Making one very big interface, forcing classes to write methods they do not need. Keep interfaces **small**.', gu: 'ખૂબ મોટું interface બનાવવું, જેથી classes ને ન જોઈતી methods પણ લખવી પડે. Interfaces **નાના** રાખો.' },
        { en: 'Adding an interface for every class even when there will never be a second one.', gu: 'બીજી class ક્યારેય ન આવવાની હોય છતાં દરેક class માટે interface બનાવવું.' },
        { en: 'Writing `new UpiPayment()` deep inside the code that should only know `IPayment`.', gu: 'જે કોડ ને ફક્ત `IPayment` ની ખબર હોવી જોઈએ તેની અંદર `new UpiPayment()` લખવું.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Write code that depends on the interface, not on one class. Then you can add a new payment type without changing `Checkout`.',
        gu: 'કોઈ એક class ને બદલે interface પર આધાર રાખતો કોડ લખો. પછી `Checkout` બદલ્યા વગર નવો payment type ઉમેરી શકાશે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: One small interface', gu: 'ઉદાહરણ 1: એક નાનું interface' } },
    {
      type: 'p',
      text: {
        en: 'The interface says only "can greet". The class decides the words.',
        gu: 'Interface ફક્ત કહે છે "greet કરી શકે". શબ્દો class નક્કી કરે છે.',
      },
    },
    {
      type: 'code',
      code: `IGreeter greeter = new GujaratiGreeter();
Console.WriteLine(greeter.Greet("Asha"));

greeter = new EnglishGreeter();
Console.WriteLine(greeter.Greet("Asha"));

interface IGreeter
{
    string Greet(string name);
}

class GujaratiGreeter : IGreeter
{
    public string Greet(string name) => $"Kem cho, {name}?";
}

class EnglishGreeter : IGreeter
{
    public string Greet(string name) => $"How are you, {name}?";
}`,
      output: `Kem cho, Asha?
How are you, Asha?`,
    },
    { type: 'h', text: { en: 'Example 2: An abstract class', gu: 'ઉદાહરણ 2: Abstract class' } },
    {
      type: 'p',
      text: {
        en: '`Print` is written once in the parent. It calls `Area`, which each child writes for itself.',
        gu: '`Print` parent માં એક જ વાર લખાય છે. તે `Area` બોલાવે છે, જે દરેક child પોતે લખે છે.',
      },
    },
    {
      type: 'code',
      code: `Shape[] shapes = { new Square(4), new Rectangle(2, 5) };

foreach (var shape in shapes)
{
    shape.Print();
}

abstract class Shape
{
    public abstract int Area();

    public void Print()
    {
        Console.WriteLine($"{GetType().Name} area is {Area()}");
    }
}

class Square(int side) : Shape
{
    public override int Area() => side * side;
}

class Rectangle(int width, int height) : Shape
{
    public override int Area() => width * height;
}`,
      output: `Square area is 16
Rectangle area is 10`,
    },
    { type: 'h', text: { en: 'Example 3: Payment by interface', gu: 'ઉદાહરણ 3: Interface દ્વારા payment' } },
    {
      type: 'p',
      text: {
        en: '`Checkout` does not care how the money is paid. It only knows that the object can `Pay`.',
        gu: 'પૈસા કેવી રીતે ચૂકવાય છે તેની `Checkout` ને પરવા નથી. તે ફક્ત જાણે છે કે object `Pay` કરી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `void Checkout(IPayment payment, int amount)
{
    payment.Pay(amount);
}

Checkout(new CashPayment(), 100);
Checkout(new UpiPayment(), 250);

interface IPayment
{
    void Pay(int amount);
}

class CashPayment : IPayment
{
    public void Pay(int amount)
    {
        Console.WriteLine($"Paid {amount} in cash");
    }
}

class UpiPayment : IPayment
{
    public void Pay(int amount)
    {
        Console.WriteLine($"Paid {amount} by UPI");
    }
}`,
      output: `Paid 100 in cash
Paid 250 by UPI`,
    },
    { type: 'h', text: { en: 'Example 4: Many interfaces on one class', gu: 'ઉદાહરણ 4: એક class પર ઘણા interfaces' } },
    {
      type: 'p',
      text: {
        en: 'A smartphone can call and can take photos. A camera can only take photos. Each class promises just what it can really do.',
        gu: 'Smartphone call કરી શકે અને photo પણ પાડી શકે. Camera ફક્ત photo પાડી શકે. દરેક class જે ખરેખર કરી શકે તેનું જ વચન આપે છે.',
      },
    },
    {
      type: 'code',
      code: `var phone = new SmartPhone();
var camera = new Camera();

phone.Call("Ravi");

ICamera[] cameras = { phone, camera };

foreach (var item in cameras)
{
    item.TakePhoto();
}

Console.WriteLine(camera is IPhone);

interface IPhone
{
    void Call(string name);
}

interface ICamera
{
    void TakePhoto();
}

class SmartPhone : IPhone, ICamera
{
    public void Call(string name) => Console.WriteLine($"Calling {name}");

    public void TakePhoto() => Console.WriteLine("Photo from phone");
}

class Camera : ICamera
{
    public void TakePhoto() => Console.WriteLine("Photo from camera");
}`,
      output: `Calling Ravi
Photo from phone
Photo from camera
False`,
    },
    {
      type: 'p',
      text: {
        en: '`is` asks whether an object keeps a particular promise.',
        gu: '`is` પૂછે છે કે object કોઈ ચોક્કસ વચન પાળે છે કે નહીં.',
      },
    },
    { type: 'h', text: { en: 'Example 5: An order service that can be tested', gu: 'ઉદાહરણ 5: Test થઈ શકે તેવી order service' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case, close to how .NET web apps are written. `OrderService` receives an `INotifier` through its constructor. In real use it sends SMS. In a test a fake one just remembers the messages.',
        gu: 'વાસ્તવિક કિસ્સો, .NET web apps જે રીતે લખાય છે તેની નજીક. `OrderService` constructor દ્વારા `INotifier` લે છે. ખરા ઉપયોગમાં તે SMS મોકલે છે. Test માં નકલી object ફક્ત messages યાદ રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `var live = new OrderService(new SmsNotifier());
live.Place("Book");

var fake = new FakeNotifier();
var test = new OrderService(fake);
test.Place("Pen");
test.Place("");

Console.WriteLine($"Messages in test: {fake.Sent.Count}");
Console.WriteLine(fake.Sent[0]);

interface INotifier
{
    void Send(string message);
}

class SmsNotifier : INotifier
{
    public void Send(string message) => Console.WriteLine($"SMS: {message}");
}

class FakeNotifier : INotifier
{
    public List<string> Sent { get; } = [];

    public void Send(string message) => Sent.Add(message);
}

class OrderService(INotifier notifier)
{
    public void Place(string item)
    {
        if (string.IsNullOrWhiteSpace(item))
        {
            return;
        }

        notifier.Send($"Order placed for {item}");
    }
}`,
      output: `SMS: Order placed for Book
Messages in test: 1
Order placed for Pen`,
    },
    {
      type: 'list',
      items: [
        { en: '`OrderService` never writes `new SmsNotifier()`. The object is **given** to it. This is called **dependency injection**.', gu: '`OrderService` ક્યારેય `new SmsNotifier()` લખતી નથી. Object તેને **આપવામાં** આવે છે. તેને **dependency injection** કહે છે.' },
        { en: 'To send email instead, write an `EmailNotifier` class. `OrderService` stays untouched.', gu: 'Email મોકલવો હોય તો `EmailNotifier` class લખો. `OrderService` ને અડવું પડતું નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Remember: an abstract class says what something **is**, an interface says what it **can do**.',
        gu: 'યાદ રાખો: abstract class કહે છે વસ્તુ **શું છે**, interface કહે છે તે **શું કરી શકે**.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Difference between an abstract class and an interface?', gu: 'Abstract class અને interface માં ફરક?' },
      a: {
        en: 'A class can inherit only one abstract class but implement many interfaces. An abstract class can have fields and constructors; an interface cannot have instance fields.',
        gu: 'Class ફક્ત એક abstract class inherit કરી શકે પણ ઘણા interfaces implement કરી શકે. Abstract class માં fields અને constructors હોઈ શકે; interface માં instance fields ન હોય.',
      },
    },
    {
      q: { en: 'Can an interface have a method with a body?', gu: 'શું interface ની method માં body હોઈ શકે?' },
      a: {
        en: 'Yes. Since C# 8 an interface can have a **default implementation**.',
        gu: 'હા. C# 8 થી interface માં **default implementation** આપી શકાય છે.',
      },
    },
  ],
};
