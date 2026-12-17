import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'solid-principles',
  title: { en: 'SOLID principles', gu: 'SOLID principles' },
  summary: {
    en: 'Five simple rules to write code that is easy to change.',
    gu: 'સહેલાઈથી બદલી શકાય તેવો કોડ લખવાના પાંચ સાદા નિયમ.',
  },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    {
      type: 'p',
      text: {
        en: '**SOLID** is five design rules for classes. Each letter is one rule. They are like rules for arranging a kitchen: when every thing has its own place, you can add or replace something without turning the whole kitchen upside down.',
        gu: '**SOLID** એટલે class ગોઠવવાના પાંચ design નિયમ. દરેક અક્ષર એક નિયમ છે. તે રસોડું ગોઠવવાના નિયમ જેવા છે: દરેક વસ્તુની પોતાની જગ્યા હોય, તો આખું રસોડું ઊંધું કર્યા વગર કંઈ ઉમેરી કે બદલી શકાય.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Principle', gu: 'Principle' },
        { en: 'Simple meaning', gu: 'સાદો અર્થ' },
        { en: 'Real life', gu: 'રોજિંદું ઉદાહરણ' },
      ],
      rows: [
        [
          { en: 'S: Single Responsibility', gu: 'S: Single Responsibility' },
          { en: 'One class has one job.', gu: 'એક class નું એક જ કામ.' },
          { en: 'A teacher teaches, a driver drives the bus.', gu: 'શિક્ષક ભણાવે, driver bus ચલાવે.' },
        ],
        [
          { en: 'O: Open / Closed', gu: 'O: Open / Closed' },
          { en: 'Add new features without editing old code.', gu: 'જૂનો કોડ બદલ્યા વગર નવી સુવિધા ઉમેરો.' },
          { en: 'Plug a new device into a socket without rewiring.', gu: 'Wiring બદલ્યા વગર socket માં નવું સાધન લગાવો.' },
        ],
        [
          { en: 'L: Liskov Substitution', gu: 'L: Liskov Substitution' },
          { en: 'A child class must work wherever the parent works.', gu: 'Parent ચાલે ત્યાં બધે child class પણ ચાલવી જોઈએ.' },
          { en: 'A toy duck that needs a battery is not a real duck.', gu: 'Battery માગતું રમકડાનું બતક સાચું બતક નથી.' },
        ],
        [
          { en: 'I: Interface Segregation', gu: 'I: Interface Segregation' },
          { en: 'Many small interfaces are better than one big one.', gu: 'એક મોટા કરતાં ઘણા નાના interface સારા.' },
          { en: 'A student should not be forced to do the duties of a principal.', gu: 'વિદ્યાર્થી પર આચાર્યની ફરજો ન લાદો.' },
        ],
        [
          { en: 'D: Dependency Inversion', gu: 'D: Dependency Inversion' },
          { en: 'Depend on interfaces, not on concrete classes.', gu: 'Concrete class પર નહીં, interface પર આધાર રાખો.' },
          { en: 'A charger port accepts any brand of cable.', gu: 'Charging port કોઈ પણ કંપનીનો cable સ્વીકારે.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Why do we need these rules?', gu: 'આ નિયમ શા માટે?' } },
    {
      type: 'p',
      text: {
        en: 'Writing code once is easy. Changing it for years is hard. Without these rules, one small change breaks three other features, classes grow to thousands of lines and testing becomes painful.',
        gu: 'કોડ એક વાર લખવો સહેલો છે. વર્ષો સુધી બદલતા રહેવું અઘરું છે. આ નિયમ વગર એક નાનો ફેરફાર બીજી ત્રણ સુવિધા તોડે, class હજારો line ની થઈ જાય અને test કરવું ત્રાસદાયક બને.',
      },
    },
    { type: 'h', text: { en: 'Signs that a rule is broken', gu: 'નિયમ તૂટ્યાના સંકેત' } },
    {
      type: 'list',
      items: [
        { en: 'S: you describe the class using the word "and".', gu: 'S: class નું વર્ણન કરતા "અને" બોલવું પડે.' },
        { en: 'O: every new type means adding one more `case` to an old `switch`.', gu: 'O: દરેક નવા type માટે જૂના `switch` માં વધુ એક `case` ઉમેરવો પડે.' },
        { en: 'L: a child method throws `NotSupportedException`.', gu: 'L: child ની method `NotSupportedException` આપે.' },
        { en: 'I: a class has empty methods only to satisfy an interface.', gu: 'I: interface પૂરું કરવા class માં ખાલી method રાખવી પડે.' },
        { en: 'D: you write `new SqlDatabase()` inside business code.', gu: 'D: business કોડની અંદર `new SqlDatabase()` લખવું પડે.' },
      ],
    },
    { type: 'h', text: { en: 'How to apply them', gu: 'કેવી રીતે લાગુ કરવા' } },
    {
      type: 'p',
      text: {
        en: 'Write the simple version first. When you feel one of the signs above, change that part. SOLID is a guide, not a law. A common mistake is to create ten interfaces for a tiny program.',
        gu: 'પહેલાં સાદું version લખો. ઉપરનો કોઈ સંકેત દેખાય ત્યારે તે ભાગ બદલો. SOLID માર્ગદર્શન છે, કાયદો નહીં. નાનકડા program માટે દસ interface બનાવવા એ સામાન્ય ભૂલ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Single Responsibility', gu: 'ઉદાહરણ 1: Single Responsibility' } },
    {
      type: 'p',
      text: {
        en: 'One class calculates the result and another class prints it. If the report card design changes, the calculation is not touched.',
        gu: 'એક class પરિણામ ગણે છે અને બીજી class તે છાપે છે. Report card ની design બદલાય તો ગણતરીને હાથ લગાડવો પડતો નથી.',
      },
    },
    {
      type: 'code',
      code: `var calculator = new ResultCalculator();
var printer = new ResultPrinter();

int total = calculator.Total([70, 80, 90]);
printer.Print("Asha", total);

class ResultCalculator
{
    public int Total(int[] marks)
    {
        return marks.Sum();
    }
}

class ResultPrinter
{
    public void Print(string name, int total)
    {
        Console.WriteLine($"{name} scored {total}");
    }
}`,
      output: 'Asha scored 240',
    },
    { type: 'h', text: { en: 'Example 2: Open / Closed', gu: 'ઉદાહરણ 2: Open / Closed' } },
    {
      type: 'p',
      text: {
        en: 'The loop asks each shape for its area. To add a triangle, you write a new class. The loop does not change at all.',
        gu: 'Loop દરેક shape પાસે તેનું area માગે છે. Triangle ઉમેરવો હોય તો નવી class લખો. Loop માં કશું બદલવું પડતું નથી.',
      },
    },
    {
      type: 'code',
      code: `IShape[] shapes = [new Square(4), new Rectangle(2, 5)];

foreach (var shape in shapes)
{
    Console.WriteLine(shape.Area());
}

interface IShape
{
    int Area();
}

class Square(int side) : IShape
{
    public int Area()
    {
        return side * side;
    }
}

class Rectangle(int width, int height) : IShape
{
    public int Area()
    {
        return width * height;
    }
}`,
      output: `16
10`,
    },
    { type: 'h', text: { en: 'Example 3: Liskov Substitution', gu: 'ઉદાહરણ 3: Liskov Substitution' } },
    {
      type: 'p',
      text: {
        en: 'A penguin is a bird but cannot fly. So `Fly` is not put in the `Bird` class. Only birds that can fly promise `IFlyer`, and no code is surprised.',
        gu: 'Penguin પક્ષી છે પણ ઊડી શકતું નથી. એટલે `Fly` ને `Bird` class માં મૂકી નથી. ફક્ત ઊડી શકતા પક્ષી `IFlyer` નું વચન આપે છે, એટલે કોઈ કોડ છેતરાતો નથી.',
      },
    },
    {
      type: 'code',
      code: `Bird[] birds = [new Sparrow(), new Penguin()];

foreach (var bird in birds)
{
    Console.WriteLine($"{bird.Name} eats");

    if (bird is IFlyer flyer)
    {
        flyer.Fly();
    }
}

abstract class Bird
{
    public abstract string Name { get; }
}

interface IFlyer
{
    void Fly();
}

class Sparrow : Bird, IFlyer
{
    public override string Name
    {
        get { return "Sparrow"; }
    }

    public void Fly()
    {
        Console.WriteLine("Sparrow flies");
    }
}

class Penguin : Bird
{
    public override string Name
    {
        get { return "Penguin"; }
    }
}`,
      output: `Sparrow eats
Sparrow flies
Penguin eats`,
    },
    { type: 'h', text: { en: 'Example 4: Interface Segregation', gu: 'ઉદાહરણ 4: Interface Segregation' } },
    {
      type: 'p',
      text: {
        en: 'A big "office machine" interface would force a cheap printer to have a scan method. With two small interfaces, each machine promises only what it can do.',
        gu: 'એક મોટું "office machine" interface સસ્તા printer ને scan method રાખવા ફરજ પાડત. બે નાના interface થી દરેક machine જે કરી શકે તેનું જ વચન આપે છે.',
      },
    },
    {
      type: 'code',
      code: `var simple = new SimplePrinter();
var office = new OfficeMachine();

PrintAll([simple, office]);
Console.WriteLine(office.Scan());

static void PrintAll(IPrinter[] printers)
{
    foreach (var printer in printers)
    {
        printer.Print("Timetable");
    }
}

interface IPrinter
{
    void Print(string page);
}

interface IScanner
{
    string Scan();
}

class SimplePrinter : IPrinter
{
    public void Print(string page)
    {
        Console.WriteLine($"Simple printer: {page}");
    }
}

class OfficeMachine : IPrinter, IScanner
{
    public void Print(string page)
    {
        Console.WriteLine($"Office machine: {page}");
    }

    public string Scan()
    {
        return "Scanned copy";
    }
}`,
      output: `Simple printer: Timetable
Office machine: Timetable
Scanned copy`,
    },
    { type: 'h', text: { en: 'Example 5: Dependency Inversion', gu: 'ઉદાહરણ 5: Dependency Inversion' } },
    {
      type: 'p',
      text: {
        en: '`OrderService` knows only the `IMessageSender` interface. We can switch from SMS to email, or use a fake in a test, without editing the service.',
        gu: '`OrderService` ફક્ત `IMessageSender` interface જાણે છે. Service બદલ્યા વગર SMS ને બદલે email કરી શકાય, કે test માં fake મૂકી શકાય.',
      },
    },
    {
      type: 'code',
      code: `var bySms = new OrderService(new SmsSender());
bySms.Place("Pen");

var byEmail = new OrderService(new EmailSender());
byEmail.Place("Book");

interface IMessageSender
{
    void Send(string text);
}

class SmsSender : IMessageSender
{
    public void Send(string text)
    {
        Console.WriteLine($"SMS: {text}");
    }
}

class EmailSender : IMessageSender
{
    public void Send(string text)
    {
        Console.WriteLine($"Email: {text}");
    }
}

class OrderService(IMessageSender sender)
{
    public void Place(string item)
    {
        sender.Send($"Order placed for {item}");
    }
}`,
      output: `SMS: Order placed for Pen
Email: Order placed for Book`,
    },
    {
      type: 'tip',
      text: {
        en: 'All five rules aim at one goal: a change in one place should not break other places.',
        gu: 'પાંચેય નિયમનો હેતુ એક જ છે: એક જગ્યાનો ફેરફાર બીજી જગ્યા ન તોડે.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Give an example that breaks the Liskov Substitution principle.', gu: 'Liskov Substitution principle તૂટે તેવું ઉદાહરણ આપો.' },
      a: {
        en: 'A `Penguin` class inherits `Bird` which has `Fly`, and `Fly` throws an exception. Code that expects any bird to fly breaks.',
        gu: '`Fly` method વાળી `Bird` class માંથી `Penguin` inherit કરે અને `Fly` exception આપે. દરેક પક્ષી ઊડે એમ માનતો કોડ તૂટી જાય.',
      },
    },
    {
      q: { en: 'Is Dependency Inversion the same as Dependency Injection?', gu: 'Dependency Inversion અને Dependency Injection એક જ છે?' },
      a: {
        en: 'No. Inversion is the design rule to depend on abstractions. Injection is a technique to pass those dependencies into a class.',
        gu: 'ના. Inversion એ abstraction પર આધાર રાખવાનો design નિયમ છે. Injection એ dependency class ને બહારથી આપવાની રીત છે.',
      },
    },
  ],
};
