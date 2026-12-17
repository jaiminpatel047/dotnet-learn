import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'generics',
  title: { en: 'Generics', gu: 'Generics' },
  summary: {
    en: 'Write code once and use it with many types.',
    gu: 'કોડ એક વાર લખો અને ઘણા type સાથે વાપરો.',
  },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What is a generic?', gu: 'Generic એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: 'A **generic** is code where the type is left blank and filled in later. We usually call that blank `T`. Think of a lunch box: the same box design can hold rotli, rice or fruit.',
        gu: '**Generic** એટલે એવો કોડ જેમાં type ખાલી રાખીએ અને પછી ભરીએ. તે ખાલી જગ્યાને સામાન્ય રીતે `T` કહે છે. Tiffin box જેવું: એક જ ડબ્બામાં રોટલી, ભાત કે ફળ મૂકી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'Without generics you have two poor choices. You can copy the same class for every type (`IntBox`, `StringBox`, ...), or you can store everything as `object` and convert it back later. Copying means fixing the same bug many times. Using `object` means a wrong type is found only while the program is running.',
        gu: 'Generics વગર બે નબળા રસ્તા રહે. દરેક type માટે એક જ class ફરી ફરી લખો (`IntBox`, `StringBox`, ...), અથવા બધું `object` તરીકે રાખી પછી પાછું convert કરો. Copy કરો તો એક જ ભૂલ ઘણી વાર સુધારવી પડે. `object` વાપરો તો ખોટો type program ચાલે ત્યારે જ પકડાય.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Way', gu: 'રીત' },
        { en: 'Type safe?', gu: 'Type safe?' },
        { en: 'Written once?', gu: 'એક વાર લખવું?' },
      ],
      rows: [
        [{ en: 'One class per type', gu: 'દરેક type માટે અલગ class' }, { en: 'Yes', gu: 'હા' }, { en: 'No', gu: 'ના' }],
        [{ en: 'Using `object`', gu: '`object` વાપરવું' }, { en: 'No', gu: 'ના' }, { en: 'Yes', gu: 'હા' }],
        [{ en: 'Generic `<T>`', gu: 'Generic `<T>`' }, { en: 'Yes', gu: 'હા' }, { en: 'Yes', gu: 'હા' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે?' } },
    {
      type: 'list',
      items: [
        { en: 'You write `<T>` after the name of a class, method, interface or record.', gu: 'Class, method, interface કે record ના નામ પછી `<T>` લખો.' },
        { en: 'Inside it, you use `T` like any normal type.', gu: 'અંદર `T` ને સામાન્ય type ની જેમ વાપરો.' },
        { en: 'The user of the code chooses the real type, for example `Box<int>`.', gu: 'કોડ વાપરનાર સાચો type પસંદ કરે, જેમ કે `Box<int>`.' },
        { en: 'The compiler checks every use against that type. For methods it can often guess `T` from the arguments.', gu: 'Compiler દરેક વપરાશ તે type સાથે ચકાસે છે. Method માં તે argument પરથી `T` જાતે સમજી લે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Constraints', gu: 'Constraints' } },
    {
      type: 'p',
      text: {
        en: 'A **constraint** (`where`) sets a rule for `T`. Because of the rule, you are allowed to do more with `T`. For example, if `T` must be comparable, you may call `CompareTo` on it.',
        gu: '**Constraint** (`where`) `T` માટે નિયમ મૂકે છે. નિયમને લીધે `T` સાથે વધુ કામ કરી શકાય. જેમ કે `T` સરખામણી થઈ શકે તેવો હોય તો જ તેના પર `CompareTo` call કરી શકો.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '`where T : class` means `T` must be a reference type.', gu: '`where T : class` એટલે `T` reference type હોવો જોઈએ.' },
        { en: '`where T : struct` means `T` must be a value type.', gu: '`where T : struct` એટલે `T` value type હોવો જોઈએ.' },
        { en: '`where T : new()` means you can create `new T()`.', gu: '`where T : new()` એટલે `new T()` બનાવી શકાય.' },
        { en: '`where T : IComparable<T>` means `T` must implement that interface.', gu: '`where T : IComparable<T>` એટલે `T` માં તે interface હોવો જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું?' } },
    {
      type: 'p',
      text: {
        en: 'Use generics when the **same logic** works for many types: lists, boxes, caches, API results, "find the biggest" helpers. If the logic is different for each type, write separate methods instead.',
        gu: 'જ્યારે **એક જ logic** ઘણા type માટે ચાલે ત્યારે generics વાપરો: list, box, cache, API result, "સૌથી મોટું શોધો" જેવા helper. દરેક type માટે logic જુદું હોય તો અલગ methods લખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Trying `a + b` or `a > b` on a plain `T`. The compiler does not know that `T` supports it, so add a constraint.', gu: 'સાદા `T` પર `a + b` કે `a > b` કરવું. Compiler ને ખબર નથી કે `T` તે કરી શકે, એટલે constraint ઉમેરો.' },
        { en: 'Thinking `List<int>` and `List<string>` are interchangeable. They are different types.', gu: '`List<int>` અને `List<string>` એકબીજાની જગ્યાએ ચાલશે તેમ માનવું. બંને અલગ type છે.' },
        { en: 'Making something generic when only one type will ever be used. It only makes the code harder to read.', gu: 'ફક્ત એક જ type વપરાવાનો હોય છતાં generic બનાવવું. તેનાથી કોડ વાંચવો અઘરો જ બને.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'You already use generics: `List<int>` and `List<string>` are the same `List<T>` with a different `T`.',
        gu: 'તમે generics પહેલેથી વાપરો છો: `List<int>` અને `List<string>` એક જ `List<T>` છે, ફક્ત `T` અલગ.',
      },
    },

    { type: 'h', text: { en: 'Example 1: One box, many things', gu: 'ઉદાહરણ 1: એક ડબ્બો, ઘણી વસ્તુ' } },
    {
      type: 'p',
      text: {
        en: 'One `Box<T>` class holds a number in one place and a word in another.',
        gu: 'એક જ `Box<T>` class એક જગ્યાએ સંખ્યા અને બીજી જગ્યાએ શબ્દ રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `var numberBox = new Box<int>(10);
var textBox = new Box<string>("Mango");

Console.WriteLine(numberBox.Value + 5);
Console.WriteLine(textBox.Value.ToUpper());

class Box<T>
{
    public T Value { get; }

    public Box(T value)
    {
        Value = value;
    }
}`,
      output: `15
MANGO`,
    },
    {
      type: 'p',
      text: {
        en: 'No casting is needed: `numberBox.Value` is already an `int` and `textBox.Value` is already a `string`.',
        gu: 'Casting ની જરૂર નથી: `numberBox.Value` પહેલેથી `int` છે અને `textBox.Value` પહેલેથી `string` છે.',
      },
    },

    { type: 'h', text: { en: 'Example 2: A generic method', gu: 'ઉદાહરણ 2: Generic method' } },
    {
      type: 'p',
      text: {
        en: 'A method can be generic too. This one swaps two values of any type.',
        gu: 'Method પણ generic હોઈ શકે. આ method કોઈ પણ type ની બે value ની અદલાબદલી કરે છે.',
      },
    },
    {
      type: 'code',
      code: `void Swap<T>(ref T first, ref T second)
{
    T temp = first;
    first = second;
    second = temp;
}

int a = 1;
int b = 2;
Swap(ref a, ref b);
Console.WriteLine($"{a} {b}");

string left = "Sun";
string right = "Moon";
Swap(ref left, ref right);
Console.WriteLine($"{left} {right}");`,
      output: `2 1
Moon Sun`,
    },
    {
      type: 'p',
      text: {
        en: '`ref` lets the method change the original variables. You did not have to write `Swap<int>`; the compiler worked out `T` by itself.',
        gu: '`ref` થી method મૂળ variable બદલી શકે છે. `Swap<int>` લખવું ન પડ્યું; compiler એ `T` જાતે સમજી લીધો.',
      },
    },

    { type: 'h', text: { en: 'Example 3: Find the bigger one', gu: 'ઉદાહરણ 3: મોટું કયું તે શોધો' } },
    {
      type: 'p',
      text: {
        en: 'Here `T` must be something that can be compared, like numbers or words.',
        gu: 'અહીં `T` એવી વસ્તુ હોવી જોઈએ જેની સરખામણી થઈ શકે, જેમ કે સંખ્યા કે શબ્દ.',
      },
    },
    {
      type: 'code',
      code: `T Bigger<T>(T first, T second) where T : IComparable<T>
{
    return first.CompareTo(second) >= 0 ? first : second;
}

Console.WriteLine(Bigger(10, 25));
Console.WriteLine(Bigger("apple", "mango"));`,
      output: `25
mango`,
    },
    {
      type: 'p',
      text: {
        en: '`CompareTo` returns a positive number if the first value is bigger, 0 if equal and a negative number if smaller.',
        gu: 'પહેલી value મોટી હોય તો `CompareTo` ધન સંખ્યા આપે, સરખી હોય તો 0 અને નાની હોય તો ઋણ સંખ્યા આપે.',
      },
    },

    { type: 'h', text: { en: 'Example 4: Two type blanks', gu: 'ઉદાહરણ 4: બે type ની ખાલી જગ્યા' } },
    {
      type: 'p',
      text: {
        en: 'A generic can have more than one type blank. This `Pair` keeps a key of one type and a value of another.',
        gu: 'Generic માં એક કરતાં વધુ ખાલી જગ્યા હોઈ શકે. આ `Pair` એક type ની key અને બીજા type ની value રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `var roll = new Pair<int, string>(7, "Asha");
var price = new Pair<string, decimal>("Pen", 12.50m);

Console.WriteLine($"{roll.Key} = {roll.Value}");
Console.WriteLine($"{price.Key} = {price.Value}");
Console.WriteLine(roll.GetType().GetGenericArguments()[1].Name);

record Pair<TKey, TValue>(TKey Key, TValue Value);`,
      output: `7 = Asha
Pen = 12.50
String`,
    },
    {
      type: 'p',
      text: {
        en: 'Names like `TKey` and `TValue` explain the job of each blank. The last line shows that .NET still knows the real type while the program runs.',
        gu: '`TKey` અને `TValue` જેવાં નામ દરેક ખાલી જગ્યાનું કામ સમજાવે છે. છેલ્લી line બતાવે છે કે program ચાલતી વખતે પણ .NET સાચો type જાણે છે.',
      },
    },

    { type: 'h', text: { en: 'Example 5: A small repository', gu: 'ઉદાહરણ 5: નાનું repository' } },
    {
      type: 'p',
      text: {
        en: 'Real projects often use one generic class to store and find any kind of record. The constraint says every record must have an `Id`.',
        gu: 'સાચા projects માં કોઈ પણ જાતના record સાચવવા અને શોધવા એક generic class વપરાય છે. Constraint કહે છે કે દરેક record માં `Id` હોવો જ જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `var students = new Repository<Student>();
students.Add(new Student(1, "Asha"));
students.Add(new Student(2, "Ravi"));

var books = new Repository<Book>();
books.Add(new Book(10, "Panchatantra"));

Console.WriteLine(students.Find(2)?.Name ?? "Not found");
Console.WriteLine(books.Find(10)?.Title ?? "Not found");
Console.WriteLine(books.Find(99)?.Title ?? "Not found");
Console.WriteLine(students.Count);

interface IHasId
{
    int Id { get; }
}

record Student(int Id, string Name) : IHasId;
record Book(int Id, string Title) : IHasId;

class Repository<T> where T : class, IHasId
{
    private readonly Dictionary<int, T> items = [];

    public int Count
    {
        get { return items.Count; }
    }

    public void Add(T item)
    {
        items.Add(item.Id, item);
    }

    public T? Find(int id)
    {
        return items.GetValueOrDefault(id);
    }
}`,
      output: `Ravi
Panchatantra
Not found
2`,
    },
    {
      type: 'list',
      items: [
        { en: '`where T : class, IHasId` has two rules: a reference type, and it must have an `Id`.', gu: '`where T : class, IHasId` માં બે નિયમ છે: reference type હોય અને તેમાં `Id` હોય.' },
        { en: '`students` accepts only `Student`. Adding a `Book` to it is a compile error.', gu: '`students` ફક્ત `Student` સ્વીકારે છે. તેમાં `Book` ઉમેરો તો compile error આવે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Start with a normal class. Make it generic when you notice you are about to copy it only to change a type.',
        gu: 'પહેલાં સાદો class લખો. ફક્ત type બદલવા તેની copy કરવાની નોબત આવે ત્યારે generic બનાવો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Why use generics instead of `object`?', gu: '`object` ને બદલે generics કેમ વાપરવા?' },
      a: {
        en: 'Generics give type safety at compile time, need no casting, and avoid boxing for value types.',
        gu: 'Generics compile time પર type ની સલામતી આપે છે, casting કરવું પડતું નથી અને value type માં boxing થતું નથી.',
      },
    },
  ],
};
