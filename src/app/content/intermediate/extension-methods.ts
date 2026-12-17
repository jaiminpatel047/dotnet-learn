import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'extension-methods',
  title: { en: 'Extension methods', gu: 'Extension methods' },
  summary: {
    en: 'Add new methods to a type without changing its code.',
    gu: 'Type નો કોડ બદલ્યા વગર તેમાં નવી methods ઉમેરો.',
  },
  difficulty: 'Medium',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What is an extension method?', gu: 'Extension method એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: 'An **extension method** looks like it belongs to a type, but you wrote it outside. It is like sticking a torch on your cycle: the factory did not make it, but you use it as part of the cycle.',
        gu: '**Extension method** type ની પોતાની હોય તેવી લાગે, પણ તમે બહાર લખેલી હોય છે. Cycle પર torch લગાડવા જેવું: factory એ નથી બનાવી, પણ cycle ના ભાગ તરીકે વાપરો છો.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'You cannot edit `string`, `int` or a class from someone else\'s library. You could write a helper and call `TextHelper.WordCount(title)`, but `title.WordCount()` reads better, and the editor suggests it as soon as you type a dot.',
        gu: '`string`, `int` કે બીજાની library નો class તમે બદલી શકતા નથી. Helper લખીને `TextHelper.WordCount(title)` call કરી શકાય, પણ `title.WordCount()` વાંચવામાં સારું છે અને dot લખતાં જ editor તે સૂચવે છે.',
      },
    },
    { type: 'h', text: { en: 'How to write one', gu: 'કેવી રીતે લખવી?' } },
    {
      type: 'list',
      items: [
        { en: 'Put it in a `static` class that is not inside another class.', gu: 'તેને એવા `static` class માં લખો જે બીજા class ની અંદર ન હોય.' },
        { en: 'The method must be `static`.', gu: 'Method `static` હોવી જોઈએ.' },
        { en: 'Write `this` before the first parameter.', gu: 'પહેલા parameter ની આગળ `this` લખો.' },
        { en: 'The class must be visible where you use it, so add a `using` for its namespace.', gu: 'જ્યાં વાપરો ત્યાં class દેખાવો જોઈએ, એટલે તેના namespace માટે `using` લખો.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Behind the scenes nothing magical happens. The compiler rewrites `title.WordCount()` into `MyExtensions.WordCount(title)`. The type itself is not changed.',
        gu: 'પડદા પાછળ કોઈ જાદુ નથી. Compiler `title.WordCount()` ને `MyExtensions.WordCount(title)` માં ફેરવે છે. મૂળ type બદલાતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Extension blocks (C# 14)', gu: 'Extension blocks (C# 14)' } },
    {
      type: 'p',
      text: {
        en: '.NET 10 comes with C# 14, which adds an `extension` block. With it you can add **properties** too, not only methods. The block names the type once, and every member inside uses it.',
        gu: '.NET 10 સાથે C# 14 આવે છે, જેમાં `extension` block ઉમેરાયો છે. તેનાથી ફક્ત method નહીં, **property** પણ ઉમેરી શકાય. Block માં type એક વાર લખાય અને અંદરનાં બધાં members તે વાપરે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું?' } },
    {
      type: 'table',
      head: [
        { en: 'Situation', gu: 'પરિસ્થિતિ' },
        { en: 'Best choice', gu: 'સારો રસ્તો' },
      ],
      rows: [
        [{ en: 'You own the class and it is core behaviour.', gu: 'Class તમારો છે અને કામ તેનું મુખ્ય કામ છે.' }, { en: 'A normal method inside the class.', gu: 'Class ની અંદર સામાન્ય method.' }],
        [{ en: 'You cannot change the type.', gu: 'Type બદલી શકાતો નથી.' }, { en: 'An extension method.', gu: 'Extension method.' }],
        [{ en: 'The helper makes sense for every class that has an interface.', gu: 'Helper અમુક interface વાળા દરેક class ને કામનું છે.' }, { en: 'An extension on the interface.', gu: 'Interface પર extension.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `static` on the class or the method, or forgetting `this`.', gu: 'Class કે method પર `static`, અથવા `this` ભૂલી જવું.' },
        { en: 'Expecting to read `private` members. An extension can use only what is visible from outside.', gu: '`private` members વાંચવાની આશા રાખવી. Extension બહારથી દેખાતી વસ્તુ જ વાપરી શકે.' },
        { en: 'Adding too many extensions on very common types such as `object`. The suggestion list becomes noisy.', gu: '`object` જેવા સામાન્ય type પર ઘણા extensions ઉમેરવા. Suggestion ની યાદી ભરાઈ જાય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'LINQ methods like `Where` and `Select` are extension methods.',
        gu: '`Where` અને `Select` જેવી LINQ methods extension methods જ છે.',
      },
    },

    { type: 'h', text: { en: 'Example 1: Shout a word', gu: 'ઉદાહરણ 1: શબ્દ મોટેથી બોલો' } },
    {
      type: 'p',
      text: {
        en: 'The smallest possible extension method: it adds `Shout` to every `string`.',
        gu: 'સૌથી નાની extension method: તે દરેક `string` માં `Shout` ઉમેરે છે.',
      },
    },
    {
      type: 'code',
      code: `string word = "hello";

Console.WriteLine(word.Shout());
Console.WriteLine(TextTools.Shout("bye"));

static class TextTools
{
    public static string Shout(this string text)
    {
        return text.ToUpper() + "!";
    }
}`,
      output: `HELLO!
BYE!`,
    },
    {
      type: 'p',
      text: {
        en: 'Both calls reach the same method. The first style is just nicer to read.',
        gu: 'બંને call એક જ method પાસે પહોંચે છે. પહેલી રીત ફક્ત વાંચવામાં સારી છે.',
      },
    },

    { type: 'h', text: { en: 'Example 2: Helpers for text and age', gu: 'ઉદાહરણ 2: લખાણ અને ઉંમરના helper' } },
    {
      type: 'p',
      text: {
        en: 'One static class can hold extensions for different types.',
        gu: 'એક static class માં જુદા જુદા type માટેના extensions રાખી શકાય.',
      },
    },
    {
      type: 'code',
      code: `string title = "learn c sharp";
int age = 20;

Console.WriteLine(title.WordCount());
Console.WriteLine(title.FirstCapital());
Console.WriteLine(age.IsAdult());

static class MyExtensions
{
    public static int WordCount(this string text)
    {
        return text.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
    }

    public static string FirstCapital(this string text)
    {
        if (text.Length == 0)
        {
            return text;
        }

        return char.ToUpper(text[0]) + text[1..];
    }

    public static bool IsAdult(this int age)
    {
        return age >= 18;
    }
}`,
      output: `3
Learn c sharp
True`,
    },

    { type: 'h', text: { en: 'Example 3: Extension blocks', gu: 'ઉદાહરણ 3: Extension blocks' } },
    {
      type: 'p',
      text: {
        en: 'The C# 14 block adds a property `IsEven` and a method `Times` to `int`.',
        gu: 'C# 14 નો block `int` માં `IsEven` property અને `Times` method ઉમેરે છે.',
      },
    },
    {
      type: 'code',
      code: `int number = 8;

Console.WriteLine(number.IsEven);
Console.WriteLine(number.Times(3));

static class NumberExtensions
{
    extension(int value)
    {
        public bool IsEven
        {
            get { return value % 2 == 0; }
        }

        public int Times(int other)
        {
            return value * other;
        }
    }
}`,
      output: `True
24`,
    },
    {
      type: 'p',
      text: {
        en: 'Notice there are no brackets after `IsEven`, because it is a property.',
        gu: '`IsEven` property છે, એટલે તેની પાછળ કૌંસ નથી.',
      },
    },

    { type: 'h', text: { en: 'Example 4: A generic extension for lists', gu: 'ઉદાહરણ 4: List માટે generic extension' } },
    {
      type: 'p',
      text: {
        en: 'By extending `IEnumerable<T>`, one method works for lists, arrays and other collections of any type, and can be chained with LINQ.',
        gu: '`IEnumerable<T>` પર extension લખવાથી એક method કોઈ પણ type ના list, array અને બીજા collections પર ચાલે છે અને LINQ સાથે જોડાય છે.',
      },
    },
    {
      type: 'code',
      code: `List<string> fruits = ["Mango", "Banana", "Guava"];
int[] numbers = [4, 7, 9, 10];

Console.WriteLine(fruits.ToSentence());
Console.WriteLine(numbers.Where(n => n > 5).ToSentence());
Console.WriteLine(new List<int>().ToSentence());

static class SequenceExtensions
{
    public static string ToSentence<T>(this IEnumerable<T> items)
    {
        var list = items.ToList();

        if (list.Count == 0)
        {
            return "Nothing";
        }

        if (list.Count == 1)
        {
            return $"{list[0]}";
        }

        return string.Join(", ", list.Take(list.Count - 1)) + " and " + list[^1];
    }
}`,
      output: `Mango, Banana and Guava
7, 9 and 10
Nothing`,
    },
    {
      type: 'p',
      text: {
        en: '`list[^1]` means "the last item".',
        gu: '`list[^1]` એટલે "છેલ્લી item".',
      },
    },

    { type: 'h', text: { en: 'Example 5: Business rules on your own types', gu: 'ઉદાહરણ 5: પોતાના type પર business ના નિયમ' } },
    {
      type: 'p',
      text: {
        en: 'In projects, extensions keep a query readable: each business rule gets a clear name. This sample also shows that a class method wins over an extension with the same shape.',
        gu: 'Projects માં extensions query ને વાંચવા યોગ્ય રાખે છે: દરેક business નિયમને સ્પષ્ટ નામ મળે છે. આ sample એ પણ બતાવે છે કે સરખા આકારમાં class ની method extension પર જીતે છે.',
      },
    },
    {
      type: 'code',
      code: `List<Invoice> invoices =
[
    new("INV-1", 1200, false, 40),
    new("INV-2", 800, true, 50),
    new("INV-3", 500, false, 5),
    new("INV-4", 900, false, 31)
];

foreach (var invoice in invoices.Overdue())
{
    Console.WriteLine(invoice.Describe());
}

Console.WriteLine($"Total due: {invoices.Overdue().TotalAmount()}");

record Invoice(string Number, int Amount, bool Paid, int AgeInDays)
{
    public string Describe()
    {
        return $"{Number} owes {Amount}";
    }
}

static class InvoiceExtensions
{
    public static IEnumerable<Invoice> Overdue(this IEnumerable<Invoice> invoices)
    {
        return invoices.Where(i => !i.Paid && i.AgeInDays > 30);
    }

    public static int TotalAmount(this IEnumerable<Invoice> invoices)
    {
        return invoices.Sum(i => i.Amount);
    }

    public static string Describe(this Invoice invoice)
    {
        return "This extension is never chosen";
    }
}`,
      output: `INV-1 owes 1200
INV-4 owes 900
Total due: 2100`,
    },
    {
      type: 'list',
      items: [
        { en: '`invoices.Overdue().TotalAmount()` reads like a sentence.', gu: '`invoices.Overdue().TotalAmount()` વાક્ય જેવું વંચાય છે.' },
        { en: '`Describe` exists both in the record and as an extension. The record\'s own method runs.', gu: '`Describe` record માં પણ છે અને extension તરીકે પણ. Record ની પોતાની method ચાલે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Give extension methods names that say exactly what they do, because readers cannot see them inside the type.',
        gu: 'Extension method નું નામ તે શું કરે છે તે બરાબર કહે તેવું રાખો, કારણ કે વાંચનારને તે type ની અંદર દેખાતી નથી.',
      },
    },
  ],
  questions: [
    {
      q: {
        en: 'What happens if a class method and an extension method have the same signature?',
        gu: 'Class ની method અને extension method ની signature સરખી હોય તો શું થાય?',
      },
      a: {
        en: 'The method of the class always wins. The extension method is not called.',
        gu: 'હંમેશા class ની પોતાની method ચાલે છે. Extension method call થતી નથી.',
      },
    },
  ],
};
