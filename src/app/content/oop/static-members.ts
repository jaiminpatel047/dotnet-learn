import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'static-members',
  title: { en: 'Static members', gu: 'Static members' },
  summary: {
    en: 'Things that belong to the class itself, not to one object.',
    gu: 'એવી વસ્તુઓ જે કોઈ એક object ની નહીં, પણ આખી class ની હોય.',
  },
  difficulty: 'Medium',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What is it?', gu: 'તે શું છે?' } },
    {
      type: 'p',
      text: {
        en: 'A `static` member is **shared by all objects**. In a classroom every student has their own bag, but there is only one blackboard for everyone. The bag is a normal member, the blackboard is `static`.',
        gu: '`static` member **બધા objects વચ્ચે સહિયારો** હોય છે. વર્ગમાં દરેક વિદ્યાર્થીનું પોતાનું દફતર હોય, પણ blackboard બધા માટે એક જ. દફતર એટલે સામાન્ય member, blackboard એટલે `static`.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'You call a static member using the **class name**, without `new`. `Console.WriteLine` and `Math.Max` are static methods you already use.',
        gu: 'Static member ને `new` વગર, **class ના નામ** થી બોલાવાય છે. `Console.WriteLine` અને `Math.Max` એ static methods છે, જે તમે પહેલેથી વાપરો છો.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'Some work does not belong to any single object. Finding the bigger of two numbers needs no "math object". And some data is about the whole group, such as how many students have joined. `static` is the right home for both.',
        gu: 'અમુક કામ કોઈ એક object નું હોતું નથી. બે સંખ્યામાંથી મોટી શોધવા કોઈ "math object" ની જરૂર નથી. અને અમુક data આખા સમૂહ વિશે હોય છે, જેમ કે કેટલા વિદ્યાર્થી જોડાયા. બંને માટે `static` યોગ્ય જગ્યા છે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે, પગલું પ્રમાણે' } },
    {
      type: 'list',
      items: [
        { en: 'There is only **one copy** of a static field for the whole running program.', gu: 'આખા ચાલતા program માં static field ની **એક જ નકલ** હોય છે.' },
        { en: 'It is set up before it is used for the first time. A **static constructor** can do that setup, and it runs only once.', gu: 'પહેલી વાર વપરાય તે પહેલાં તે તૈયાર થાય છે. **Static constructor** આ તૈયારી કરી શકે અને તે એક જ વાર ચાલે છે.' },
        { en: 'Every object sees the same value, so a change made by one is seen by all.', gu: 'દરેક object એ જ value જુએ છે, એટલે એકે કરેલો ફેરફાર બધાને દેખાય છે.' },
        { en: 'It stays in memory until the program ends.', gu: 'Program પૂરો થાય ત્યાં સુધી તે memory માં રહે છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Normal member', gu: 'સામાન્ય member' },
        { en: 'static member', gu: 'static member' },
      ],
      rows: [
        [{ en: 'Belongs to', gu: 'કોનું' }, { en: 'One object', gu: 'એક object' }, { en: 'The class', gu: 'Class' }],
        [{ en: 'Copies', gu: 'નકલ' }, { en: 'One per object', gu: 'દરેક object દીઠ એક' }, { en: 'Only one', gu: 'ફક્ત એક' }],
        [{ en: 'Called as', gu: 'બોલાવવાની રીત' }, { en: '`student.Name`', gu: '`student.Name`' }, { en: '`Student.Count`', gu: '`Student.Count`' }],
        [{ en: 'Needs `new`?', gu: '`new` જોઈએ?' }, { en: 'Yes', gu: 'હા' }, { en: 'No', gu: 'ના' }],
      ],
    },
    { type: 'h', text: { en: 'Static class', gu: 'Static class' } },
    {
      type: 'list',
      items: [
        { en: 'A `static class` cannot be created with `new`.', gu: '`static class` નું `new` થી object બનતું નથી.' },
        { en: 'All its members must be `static`.', gu: 'તેના બધા members `static` હોવા જોઈએ.' },
        { en: 'A static method cannot directly use non-static members.', gu: 'Static method non-static members ને સીધા વાપરી શકતી નથી.' },
        { en: 'Extension methods, which add a method to an existing type, live inside a static class.', gu: 'Extension methods, જે હાલના type માં method ઉમેરે છે, static class ની અંદર રહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Small helper methods that use only their parameters.', gu: 'ફક્ત પોતાના parameters વાપરતી નાની helper methods.' },
        { en: 'Fixed values used everywhere, as `const` or `static readonly`.', gu: 'બધે વપરાતી નક્કી values, `const` અથવા `static readonly` તરીકે.' },
        { en: 'Counters and lookup tables that truly are one for the whole program.', gu: 'Counters અને lookup tables, જે ખરેખર આખા program માટે એક જ હોય.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Calling it through an object, like `student.Count`. C# does not allow it; write `Student.Count`.', gu: '`student.Count` ની જેમ object દ્વારા બોલાવવું. C# તેની છૂટ આપતું નથી; `Student.Count` લખો.' },
        { en: 'Making a field `static` by mistake, so every object overwrites the same value.', gu: 'ભૂલથી field ને `static` કરવી, જેથી દરેક object એ જ value પર લખે.' },
        { en: 'Changing static data from many threads at once without protection. Values can get lost.', gu: 'રક્ષણ વગર ઘણા threads માંથી એક સાથે static data બદલવો. Values ખોવાઈ શકે.' },
        { en: 'Using static everywhere. Such code is hard to test because it cannot be swapped.', gu: 'બધે static વાપરવું. એવો કોડ test કરવો અઘરો છે કારણ કે તેને બદલી શકાતો નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Be careful with changing static data in a web app. All users share it.',
        gu: 'Web app માં બદલાતો static data રાખતા સાવધ રહો. તે બધા users વચ્ચે સહિયારો હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Helper methods', gu: 'ઉદાહરણ 1: Helper methods' } },
    {
      type: 'p',
      text: {
        en: 'A static class of small calculations. You call them straight on the class name.',
        gu: 'નાની ગણતરીઓની static class. તેમને સીધા class ના નામ પર બોલાવો.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(Calculator.Square(5));
Console.WriteLine(Calculator.Cube(3));

static class Calculator
{
    public static int Square(int number) => number * number;

    public static int Cube(int number) => number * number * number;
}`,
      output: `25
27`,
    },
    { type: 'h', text: { en: 'Example 2: Counting objects', gu: 'ઉદાહરણ 2: Objects ગણવા' } },
    {
      type: 'p',
      text: {
        en: 'Each student has their own `Name`, but all share one `Count` that grows with every new student.',
        gu: 'દરેક student નું પોતાનું `Name` છે, પણ બધા એક `Count` વહેંચે છે, જે દરેક નવા student સાથે વધે છે.',
      },
    },
    {
      type: 'code',
      code: `var first = new Student("Asha");
var second = new Student("Ravi");

Console.WriteLine(first.Name);
Console.WriteLine(second.Name);
Console.WriteLine(Student.Count);

class Student
{
    public static int Count { get; private set; }

    public string Name { get; }

    public Student(string name)
    {
        Name = name;
        Count++;
    }
}`,
      output: `Asha
Ravi
2`,
    },
    { type: 'h', text: { en: 'Example 3: const, static readonly and static constructor', gu: 'ઉદાહરણ 3: const, static readonly અને static constructor' } },
    {
      type: 'p',
      text: {
        en: 'Watch the order of the messages: the static constructor runs only once, just before the class is first used.',
        gu: 'Messages નો ક્રમ જુઓ: static constructor એક જ વાર ચાલે છે, class પહેલી વાર વપરાય તેની બરાબર પહેલાં.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine("Start");
Console.WriteLine(School.Name);
Console.WriteLine(School.Days);
Console.WriteLine(School.Days);

class School
{
    public const string Name = "Sunrise School";

    public static readonly int Days;

    static School()
    {
        Console.WriteLine("Setting up School");
        Days = 5 + 1;
    }
}`,
      output: `Start
Sunrise School
Setting up School
6
6`,
    },
    {
      type: 'p',
      text: {
        en: 'Reading `Name` did not start the setup, because a `const` value is copied into your code at compile time.',
        gu: '`Name` વાંચવાથી તૈયારી શરૂ ન થઈ, કારણ કે `const` value compile time પર તમારા કોડમાં copy થઈ જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Extension methods', gu: 'ઉદાહરણ 4: Extension methods' } },
    {
      type: 'p',
      text: {
        en: 'An **extension method** is a static method that you can call as if it belonged to the value. The word `this` before the first parameter does the magic.',
        gu: '**Extension method** એ static method છે, જેને value ની પોતાની method હોય તેમ બોલાવી શકાય. પહેલા parameter પહેલાં `this` શબ્દ આ કમાલ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `int marks = 40;

Console.WriteLine(marks.IsPass());
Console.WriteLine("hello".Shout());
Console.WriteLine(TextTools.Shout("bye"));

static class TextTools
{
    public static bool IsPass(this int marks) => marks >= 33;

    public static string Shout(this string text) => text.ToUpperInvariant() + "!";
}`,
      output: `True
HELLO!
BYE!`,
    },
    {
      type: 'p',
      text: {
        en: '`"hello".Shout()` and `TextTools.Shout("bye")` are the same kind of call, written two ways.',
        gu: '`"hello".Shout()` અને `TextTools.Shout("bye")` એક જ પ્રકારનો call છે, બે રીતે લખેલો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Automatic ticket numbers', gu: 'ઉદાહરણ 5: આપોઆપ ticket number' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case that uses both kinds together. The next number is shared (`static`), while each ticket keeps its own number and details.',
        gu: 'બંને પ્રકાર સાથે વાપરતો વાસ્તવિક કિસ્સો. આગળનો number સહિયારો (`static`) છે, જ્યારે દરેક ticket પોતાનો number અને વિગત રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `var tickets = new List<Ticket>
{
    new Ticket("Asha"),
    new Ticket("Ravi"),
    new Ticket("Neha")
};

tickets[1].Close();

foreach (var ticket in tickets)
{
    ticket.Print();
}

Console.WriteLine($"Open tickets: {Ticket.OpenCount}");

class Ticket
{
    private static int nextNumber = 101;

    public static int OpenCount { get; private set; }

    public int Number { get; }
    public string Owner { get; }
    public bool IsOpen { get; private set; } = true;

    public Ticket(string owner)
    {
        Number = nextNumber++;
        Owner = owner;
        OpenCount++;
    }

    public void Close()
    {
        if (IsOpen)
        {
            IsOpen = false;
            OpenCount--;
        }
    }

    public void Print()
    {
        Console.WriteLine($"#{Number} {Owner} {(IsOpen ? "open" : "closed")}");
    }
}`,
      output: `#101 Asha open
#102 Ravi closed
#103 Neha open
Open tickets: 2`,
    },
    {
      type: 'p',
      text: {
        en: 'This is fine for learning. In a real app, numbers come from the database, because static values start again every time the app restarts.',
        gu: 'શીખવા માટે આ બરાબર છે. ખરી app માં numbers database માંથી આવે છે, કારણ કે app ફરી શરૂ થાય ત્યારે static values પણ ફરી શરૂથી ગણાય છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Before writing `static`, ask: "Is there really only **one** of this for the whole program?"',
        gu: '`static` લખતા પહેલાં પૂછો: "શું આખા program માટે આ ખરેખર **એક જ** છે?"',
      },
    },
  ],
  questions: [
    {
      q: { en: 'When does a static constructor run?', gu: 'Static constructor ક્યારે ચાલે છે?' },
      a: {
        en: 'Only once, automatically, before the first object is created or the first static member is used.',
        gu: 'ફક્ત એક જ વાર, આપમેળે, પહેલું object બને અથવા પહેલો static member વપરાય તે પહેલાં.',
      },
    },
    {
      q: { en: 'Difference between `const` and `static readonly`?', gu: '`const` અને `static readonly` માં ફરક?' },
      a: {
        en: 'A `const` value is fixed at compile time. A `static readonly` value can be set at run time, in its declaration or in the static constructor.',
        gu: '`const` ની value compile time પર નક્કી થાય છે. `static readonly` ની value run time પર, declaration માં અથવા static constructor માં આપી શકાય.',
      },
    },
  ],
};
