import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'methods',
  title: { en: 'Methods', gu: 'Methods (કાર્યો)' },
  summary: { en: 'Give a name to a piece of work and reuse it.', gu: 'કામના ટુકડાને નામ આપો અને ફરી ફરી વાપરો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **method** is a named block of code. It takes input (parameters), does work, and can give back a result (return value). `void` means it gives nothing back.',
        gu: '**Method** એ નામવાળો કોડનો ટુકડો છે. તે input (parameters) લે છે, કામ કરે છે અને પરિણામ (return value) પાછું આપી શકે છે. `void` એટલે કંઈ પાછું આપતી નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'Write the logic once and use it many times.', gu: 'Logic એક વાર લખો અને ઘણી વાર વાપરો.' },
        { en: 'Fix a mistake in one place instead of ten places.', gu: 'ભૂલ દસ જગ્યાને બદલે એક જ જગ્યાએ સુધારો.' },
        { en: 'A good name explains what the code does, so it is easier to read.', gu: 'સારું નામ કોડ શું કરે છે તે કહી દે છે, એટલે વાંચવું સહેલું બને છે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A juice machine: you put in fruit (**parameters**), the machine does its work (**body**), and juice comes out (**return value**). You press the same button every time and never need to know how the inside works.',
        gu: 'Juice machine: તમે ફળ નાખો (**parameters**), machine કામ કરે (**body**), અને juice બહાર આવે (**return value**). તમે દર વખતે એ જ button દબાવો છો, અંદર કેવી રીતે કામ થાય છે તે જાણવાની જરૂર નથી.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'code',
      code: `returnType Name(type parameter1, type parameter2)
{
    // work
    return result;
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'You **define** the method once. Nothing runs yet.', gu: 'Method ને એક વાર **define** કરો છો. હજુ કંઈ ચાલતું નથી.' },
        { en: 'You **call** it by writing its name with `( )`.', gu: 'તેનું નામ `( )` સાથે લખીને **call** કરો છો.' },
        { en: 'The values you pass are called **arguments**. They are copied into the parameters.', gu: 'તમે પાસ કરો તે values ને **arguments** કહે છે. તે parameters માં copy થાય છે.' },
        { en: '`return` sends the result back and leaves the method at once.', gu: '`return` પરિણામ પાછું મોકલે છે અને તરત method માંથી બહાર નીકળે છે.' },
        { en: 'The program continues from the line where you made the call.', gu: 'જ્યાંથી call કર્યો હતો ત્યાંથી program આગળ ચાલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'ref, out, params and overloading', gu: 'ref, out, params અને overloading' } },
    {
      type: 'table',
      head: [
        { en: 'Keyword', gu: 'Keyword' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`ref`', gu: '`ref`' }, { en: 'The method works on your own variable, not on a copy.', gu: 'Method નકલ પર નહીં, તમારા જ variable પર કામ કરે છે.' }],
        [{ en: '`out`', gu: '`out`' }, { en: 'The method must put a value into it. Used to give back an extra result.', gu: 'Method એ તેમાં value ભરવી જ પડે. વધારાનું પરિણામ પાછું આપવા વપરાય છે.' }],
        [{ en: '`params`', gu: '`params`' }, { en: 'Accepts any number of values.', gu: 'ગમે તેટલી values સ્વીકારે છે.' }],
        [{ en: 'Default value', gu: 'Default value' }, { en: 'A parameter you may skip, like `string word = "Hello"`.', gu: 'છોડી શકાય તેવું parameter, જેમ કે `string word = "Hello"`.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: '**Overloading** means many methods with the same name but different parameters. It works for methods inside a class. Methods written directly among top-level statements are **local functions**, and local functions cannot be overloaded.',
        gu: '**Overloading** એટલે એક જ નામની ઘણી methods, પણ parameters અલગ. તે class ની અંદરની methods માટે ચાલે છે. Top-level statements વચ્ચે સીધી લખેલી methods **local functions** કહેવાય છે, અને local function overload થઈ શકતી નથી.',
      },
    },
    { type: 'h', text: { en: 'When to use a method', gu: 'Method ક્યારે બનાવવી' } },
    {
      type: 'p',
      text: {
        en: 'Make a method when you notice the same lines twice, or when a block of code does one clear job that deserves a name, such as `CalculateTax` or `IsValidEmail`. One method should do one job.',
        gu: 'એ જ lines બે વાર દેખાય, અથવા કોડનો ટુકડો નામ આપવા જેવું એક સ્પષ્ટ કામ કરે, જેમ કે `CalculateTax` કે `IsValidEmail`, ત્યારે method બનાવો. એક method એ એક જ કામ કરવું જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `return` in a method that promises a value.', gu: 'Value આપવાનું વચન આપતી method માં `return` ભૂલી જવું.' },
        { en: 'Calling the method but not using the result: `Add(2, 3);` shows nothing.', gu: 'Method call કરવી પણ પરિણામ ન વાપરવું: `Add(2, 3);` કશું બતાવતું નથી.' },
        { en: 'Expecting a normal `int` argument to change. Only a copy changes unless you use `ref`.', gu: 'સામાન્ય `int` argument બદલાશે તેવી અપેક્ષા રાખવી. `ref` ન વાપરો તો ફક્ત નકલ બદલાય છે.' },
        { en: 'Passing arguments in the wrong order.', gu: 'Arguments ખોટા ક્રમમાં પાસ કરવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A method with no result', gu: 'ઉદાહરણ 1: પરિણામ વગરની method' } },
    {
      type: 'p',
      text: {
        en: 'Define a greeting once and call it two times.',
        gu: 'આવકાર એક વાર define કરો અને બે વાર call કરો.',
      },
    },
    {
      type: 'code',
      code: `SayHello();
SayHello();

void SayHello()
{
    Console.WriteLine("Hello, friend!");
}`,
      output: `Hello, friend!
Hello, friend!`,
    },
    {
      type: 'p',
      text: {
        en: 'A local function can be called even from a line above where it is written.',
        gu: 'Local function જ્યાં લખી હોય તેની ઉપરની line પરથી પણ call કરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Parameters, return and default value', gu: 'ઉદાહરણ 2: Parameters, return અને default value' } },
    {
      type: 'p',
      text: {
        en: '`Add` gives back a number. `Greet` has a second parameter you can skip.',
        gu: '`Add` સંખ્યા પાછી આપે છે. `Greet` નું બીજું parameter છોડી શકાય છે.',
      },
    },
    {
      type: 'code',
      code: `int Add(int a, int b)
{
    return a + b;
}

void Greet(string name, string word = "Hello")
{
    Console.WriteLine($"{word} {name}");
}

Console.WriteLine(Add(2, 3));
Greet("Ravi");
Greet("Ravi", word: "Namaste");`,
      output: `5
Hello Ravi
Namaste Ravi`,
    },
    {
      type: 'p',
      text: {
        en: '`word: "Namaste"` is a **named argument**. It makes clear which parameter you are filling.',
        gu: '`word: "Namaste"` એ **named argument** છે. તમે કયું parameter ભરો છો તે સ્પષ્ટ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: ref, out and params', gu: 'ઉદાહરણ 3: ref, out અને params' } },
    {
      type: 'p',
      text: {
        en: 'Three special ways to pass values.',
        gu: 'Values પાસ કરવાની ત્રણ ખાસ રીત.',
      },
    },
    {
      type: 'code',
      code: `void Double(ref int number)
{
    number *= 2;
}

int Total(params int[] numbers)
{
    return numbers.Sum();
}

int x = 5;
Double(ref x);
Console.WriteLine(x);
Console.WriteLine(Total(1, 2, 3, 4));

if (int.TryParse("100", out int value))
{
    Console.WriteLine(value + 1);
}`,
      output: `10
10
101`,
    },
    {
      type: 'list',
      items: [
        { en: '`ref` is written both in the definition and in the call.', gu: '`ref` definition અને call બંનેમાં લખાય છે.' },
        { en: '`params` lets you write `Total(1, 2, 3, 4)` without making an array yourself.', gu: '`params` થી જાતે array બનાવ્યા વગર `Total(1, 2, 3, 4)` લખી શકાય.' },
        { en: '`TryParse` returns true or false, and gives the number through `out`.', gu: '`TryParse` true કે false return કરે છે, અને સંખ્યા `out` દ્વારા આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Overloading in a class', gu: 'ઉદાહરણ 4: Class માં overloading' } },
    {
      type: 'p',
      text: {
        en: 'Three methods share the name `Area`. C# picks the right one by looking at the arguments.',
        gu: 'ત્રણ methods નું નામ `Area` જ છે. Arguments જોઈને C# સાચી method પસંદ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(Shapes.Area(4));
Console.WriteLine(Shapes.Area(4, 6));
Console.WriteLine(Shapes.Area(2.5));

static class Shapes
{
    public static int Area(int side)
    {
        return side * side;
    }

    public static int Area(int width, int height)
    {
        return width * height;
    }

    public static double Area(double radius)
    {
        return 3.14 * radius * radius;
    }
}`,
      output: `16
24
19.625`,
    },
    {
      type: 'p',
      text: {
        en: '`4` is an `int`, so it picks the square. `2.5` is a `double`, so it picks the circle. In a single file the class must come **after** the top-level statements. You will learn about classes in the OOP lessons.',
        gu: '`4` `int` છે, એટલે ચોરસ વાળી method પસંદ થાય છે. `2.5` `double` છે, એટલે વર્તુળ વાળી. એક file માં class top-level statements ની **પછી** જ લખવો પડે. Class વિશે OOP ના lessons માં શીખશો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A bill built from small methods', gu: 'ઉદાહરણ 5: નાની methods થી બનેલું bill' } },
    {
      type: 'p',
      text: {
        en: 'A realistic program: each method does one job, and the main lines read like a story.',
        gu: 'એક વાસ્તવિક program: દરેક method એક કામ કરે છે, અને મુખ્ય lines વાર્તાની જેમ વંચાય છે.',
      },
    },
    {
      type: 'code',
      code: `decimal[] prices = { 250m, 400m, 150m };

decimal subtotal = Sum(prices);
decimal discount = Discount(subtotal);
decimal total = subtotal - discount;

PrintLine("Subtotal", subtotal);
PrintLine("Discount", discount);
PrintLine("Total", total);

decimal Sum(decimal[] items)
{
    decimal result = 0;
    foreach (var item in items)
    {
        result += item;
    }
    return result;
}

decimal Discount(decimal amount, decimal percent = 10)
{
    if (amount < 500)
    {
        return 0;
    }
    return amount * percent / 100;
}

void PrintLine(string label, decimal value)
{
    Console.WriteLine($"{label}: {value:F2}");
}`,
      output: `Subtotal: 800.00
Discount: 80.00
Total: 720.00`,
    },
    {
      type: 'list',
      items: [
        { en: '`Discount` returns early with `0` for small bills.', gu: 'નાના bill માટે `Discount` વહેલું `0` return કરે છે.' },
        { en: 'To change the discount rule, you edit only one method.', gu: 'Discount નો નિયમ બદલવો હોય તો ફક્ત એક method બદલવી પડે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Name methods with a verb: `PrintBill`, `GetTotal`, `SaveStudent`.',
        gu: 'Method ના નામ ક્રિયાપદથી રાખો: `PrintBill`, `GetTotal`, `SaveStudent`.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Difference between `ref` and `out`?', gu: '`ref` અને `out` માં ફરક?' },
      a: {
        en: 'A `ref` variable must have a value before it is passed. An `out` variable need not, but the method must set it.',
        gu: '`ref` variable ને પાસ કરતા પહેલાં value હોવી જરૂરી. `out` માં જરૂરી નથી, પણ method એ value ભરવી જ પડે.',
      },
    },
  ],
};
