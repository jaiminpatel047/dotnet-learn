import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linq-expression-trees',
  title: { en: 'LINQ Internals and Expression Trees', gu: 'LINQ ની અંદરની રીત અને Expression Trees' },
  summary: {
    en: 'How LINQ really runs, IEnumerable vs IQueryable, and building filters while the program is running.',
    gu: 'LINQ ખરેખર કેવી રીતે ચાલે છે, IEnumerable અને IQueryable નો ફરક, અને program ચાલતી વખતે filters બનાવવા.',
  },
  difficulty: 'Hard',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'LINQ has two engines behind the same method names. On `IEnumerable<T>` your lambda is **compiled code** that runs on objects in memory. On `IQueryable<T>` your lambda becomes an **expression tree**: data that describes the code, which a provider such as EF Core translates into SQL.',
        gu: 'એક જ method નામો પાછળ LINQ નાં બે engine છે. `IEnumerable<T>` પર તમારી lambda **compile થયેલો code** છે જે memory ના objects પર ચાલે છે. `IQueryable<T>` પર તમારી lambda **expression tree** બને છે: code નું વર્ણન કરતો data, જેને EF Core જેવો provider SQL માં ફેરવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તે કેમ જોઈએ' } },
    {
      type: 'p',
      text: {
        en: 'One wrong type can make an application load a million rows and filter them in memory, with code that looks perfectly correct. Search screens with many optional filters also need queries that are built at run time.',
        gu: 'એક ખોટો type application ને દસ લાખ rows load કરાવી memory માં filter કરાવી શકે, અને code બિલકુલ સાચો દેખાય. ઘણા optional filters વાળી search screens માટે run time પર બનતી queries પણ જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A compiled lambda is a **cooked dish**: you can eat it but you cannot read the recipe from it. An expression tree is the **written recipe**: someone else can read it, translate it into another language, or change one step before cooking.',
        gu: 'Compile થયેલી lambda **રંધાયેલી વાનગી** છે: ખાઈ શકો પણ તેમાંથી recipe વાંચી ન શકો. Expression tree **લખેલી recipe** છે: બીજું કોઈ તેને વાંચી શકે, બીજી ભાષામાં અનુવાદ કરી શકે, કે રાંધતાં પહેલાં એક પગલું બદલી શકે.',
      },
    },
    { type: 'h', text: { en: 'How LINQ runs', gu: 'LINQ કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: '`Where` and `Select` do **no work** when called. They return an object that remembers the source and the lambda. This is **deferred execution**.', gu: '`Where` અને `Select` call થાય ત્યારે **કંઈ કામ કરતાં નથી**. તે source અને lambda યાદ રાખતો object પાછો આપે છે. આ **deferred execution** છે.' },
        { en: 'Work starts when something **asks for items**: `foreach`, `ToList`, `Count`, `First`, `Any`, `Sum`.', gu: 'કોઈ **items માંગે** ત્યારે કામ શરૂ થાય છે: `foreach`, `ToList`, `Count`, `First`, `Any`, `Sum`.' },
        { en: 'Items flow **one at a time** through the whole chain, not step by step over the whole list.', gu: 'Items આખી chain માંથી **એક પછી એક** પસાર થાય છે, આખી list પર એક એક પગલું નહીં.' },
        { en: 'Some operators such as `OrderBy` and `GroupBy` must read **everything** before giving the first result.', gu: '`OrderBy` અને `GroupBy` જેવા અમુક operators ને પહેલું પરિણામ આપતાં પહેલાં **બધું** વાંચવું પડે.' },
        { en: 'Every new enumeration runs the whole chain **again**.', gu: 'દરેક નવું enumeration આખી chain **ફરીથી** ચલાવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'IEnumerable vs IQueryable', gu: 'IEnumerable અને IQueryable' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'IEnumerable<T>', gu: 'IEnumerable<T>' },
        { en: 'IQueryable<T>', gu: 'IQueryable<T>' },
      ],
      rows: [
        [{ en: 'The lambda is', gu: 'Lambda એટલે' }, { en: '`Func<T, bool>`, code', gu: '`Func<T, bool>`, code' }, { en: '`Expression<Func<T, bool>>`, data', gu: '`Expression<Func<T, bool>>`, data' }],
        [{ en: 'Runs in', gu: 'ક્યાં ચાલે' }, { en: 'Your application memory.', gu: 'તમારી application ની memory.' }, { en: 'The data source, for example SQL Server.', gu: 'Data source, જેમ કે SQL Server.' }],
        [{ en: 'Any C# method allowed?', gu: 'કોઈ પણ C# method ચાલે?' }, { en: 'Yes.', gu: 'હા.' }, { en: 'Only what the provider can translate.', gu: 'ફક્ત provider અનુવાદ કરી શકે તે જ.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The moment you call `AsEnumerable()` or `ToList()`, everything written **after** it runs in memory.',
        gu: '`AsEnumerable()` કે `ToList()` call કરો તે ક્ષણથી તેની **પછી** લખેલું બધું memory માં ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'The shape of an expression tree', gu: 'Expression tree નો આકાર' } },
    {
      type: 'p',
      text: {
        en: 'The lambda `p => p.Price > 100` is a tree: a **lambda** node holding a **parameter** `p` and a **greater than** node. That node has a **member access** `p.Price` on the left and a **constant** `100` on the right. You can read these nodes, or create them yourself with the methods of the `Expression` class.',
        gu: 'Lambda `p => p.Price > 100` એક tree છે: **lambda** node માં **parameter** `p` અને **greater than** node છે. તે node ની ડાબી બાજુ **member access** `p.Price` અને જમણી બાજુ **constant** `100` છે. તમે આ nodes વાંચી શકો, અથવા `Expression` class ના methods થી જાતે બનાવી શકો.',
      },
    },
    { type: 'h', text: { en: 'When to build expressions', gu: 'Expressions ક્યારે બનાવવા' } },
    {
      type: 'list',
      items: [
        { en: 'Optional filters: usually just add `Where` calls one by one. This is enough most of the time.', gu: 'Optional filters: સામાન્ય રીતે એક પછી એક `Where` ઉમેરો. મોટાભાગે આટલું પૂરતું છે.' },
        { en: 'Sorting or filtering by a **column name sent by the user**: build the expression, and allow only names from a fixed list.', gu: '**User એ મોકલેલા column નામ** થી sort કે filter: expression બનાવો, અને ફક્ત નક્કી કરેલી યાદીનાં નામ જ ચાલવા દો.' },
        { en: 'Combining conditions with **OR** at run time, which chaining `Where` cannot do (chaining means AND).', gu: 'Run time પર conditions ને **OR** થી જોડવી, જે `Where` ની chain થી ન થાય (chain એટલે AND).' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Declaring a repository method that returns `IEnumerable<T>` and then filtering the result: the filter happens in memory.', gu: 'Repository method `IEnumerable<T>` પાછું આપે અને પછી તેના પર filter કરો: filter memory માં થાય છે.' },
        { en: 'Passing a `Func<T, bool>` to a database query instead of an `Expression<Func<T, bool>>`.', gu: 'Database query ને `Expression<Func<T, bool>>` ને બદલે `Func<T, bool>` આપવું.' },
        { en: 'Enumerating the same query two or three times and hitting the database each time.', gu: 'એક જ query ને બે ત્રણ વાર enumerate કરવી અને દરેક વખતે database પર જવું.' },
        { en: 'Calling `Compile()` on every request. Compiling is slow, so cache the delegate.', gu: 'દરેક request પર `Compile()` call કરવું. Compile ધીમું છે, એટલે delegate cache કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Items flow one at a time', gu: 'ઉદાહરણ 1: Items એક પછી એક વહે છે' } },
    {
      type: 'p',
      text: {
        en: 'The messages show when each lambda really runs. Number 4 is never even looked at.',
        gu: 'સંદેશા બતાવે છે કે દરેક lambda ખરેખર ક્યારે ચાલે છે. સંખ્યા 4 ને તો જોવામાં પણ આવતી નથી.',
      },
    },
    {
      type: 'code',
      code: `int[] numbers = { 1, 2, 3, 4 };

var query = numbers
    .Where(n =>
    {
        Console.WriteLine($"Where {n}");
        return n % 2 == 1;
    })
    .Select(n =>
    {
        Console.WriteLine($"Select {n}");
        return n * 10;
    });

Console.WriteLine("Query is built");

foreach (var value in query.Take(2))
{
    Console.WriteLine($"Got {value}");
}`,
      output: `Query is built
Where 1
Select 1
Got 10
Where 2
Where 3
Select 3
Got 30`,
    },
    { type: 'h', text: { en: 'Example 2: Write your own Where', gu: 'ઉદાહરણ 2: પોતાનું Where લખો' } },
    {
      type: 'p',
      text: {
        en: '`yield return` makes the compiler build an iterator, another state machine. That is why nothing runs until the first item is asked for, and why a second `foreach` starts again.',
        gu: '`yield return` થી compiler iterator બનાવે છે, જે બીજું state machine છે. એટલે પહેલી item ન મંગાય ત્યાં સુધી કંઈ ચાલતું નથી, અને બીજું `foreach` ફરી શરૂઆતથી ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `var marks = new List<int> { 20, 80 };

var passed = marks.MyWhere(m => m >= 35);
Console.WriteLine("Created, nothing ran yet");

Console.WriteLine(string.Join(", ", passed));
marks.Add(90);
Console.WriteLine(string.Join(", ", passed));

static class MyLinq
{
    public static IEnumerable<T> MyWhere<T>(this IEnumerable<T> source, Func<T, bool> match)
    {
        Console.WriteLine("Iterator started");
        foreach (var item in source)
        {
            if (match(item))
            {
                yield return item;
            }
        }
    }
}`,
      output: `Created, nothing ran yet
Iterator started
80
Iterator started
80, 90`,
    },
    { type: 'h', text: { en: 'Example 3: Read an expression tree', gu: 'ઉદાહરણ 3: Expression tree વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'The same lambda is stored as data. We walk into it, then compile it to run it. A tiny translator at the end turns it into a SQL-like condition, which is the idea behind EF Core, in a very small form.',
        gu: 'એ જ lambda data તરીકે સચવાય છે. આપણે તેની અંદર જઈએ છીએ, પછી ચલાવવા compile કરીએ છીએ. છેલ્લે એક નાનો translator તેને SQL જેવી condition માં ફેરવે છે, જે EF Core પાછળનો વિચાર છે, ઘણા નાના રૂપમાં.',
      },
    },
    {
      type: 'code',
      code: `using System.Linq.Expressions;

Expression<Func<Product, bool>> filter = p => p.Price > 100;

var body = (BinaryExpression)filter.Body;
var left = (MemberExpression)body.Left;
var right = (ConstantExpression)body.Right;

Console.WriteLine(filter);
Console.WriteLine($"Node: {body.NodeType}");
Console.WriteLine($"Member: {left.Member.Name}");
Console.WriteLine($"Value: {right.Value}");

Func<Product, bool> compiled = filter.Compile();
Console.WriteLine($"Pen matches: {compiled(new Product("Pen", 20))}");

string op = body.NodeType == ExpressionType.GreaterThan ? ">" : "?";
Console.WriteLine($"WHERE [{left.Member.Name}] {op} {right.Value}");

record Product(string Name, int Price);`,
      output: `p => (p.Price > 100)
Node: GreaterThan
Member: Price
Value: 100
Pen matches: False
WHERE [Price] > 100`,
    },
    {
      type: 'p',
      text: {
        en: 'A real provider handles many node types and sends values as **parameters**, never by joining them into the SQL text.',
        gu: 'ખરો provider ઘણા node types સંભાળે છે અને values ને **parameters** તરીકે મોકલે છે, SQL text માં જોડીને કદી નહીં.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Build a filter from nothing', gu: 'ઉદાહરણ 4: શૂન્યથી filter બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'We create `p => p.City == "Surat" || p.City == "Rajkot"` for any list of cities. With `AsQueryable`, the query keeps the whole tree, so a database provider could translate it.',
        gu: 'કોઈ પણ શહેરોની યાદી માટે આપણે `p => p.City == "Surat" || p.City == "Rajkot"` બનાવીએ છીએ. `AsQueryable` સાથે query આખું tree રાખે છે, એટલે database provider તેનો અનુવાદ કરી શકે.',
      },
    },
    {
      type: 'code',
      code: `using System.Linq.Expressions;

var people = new List<Person>
{
    new("Asha", "Surat"),
    new("Ravi", "Vadodara"),
    new("Meera", "Rajkot")
};

string[] cities = { "Surat", "Rajkot" };

var p = Expression.Parameter(typeof(Person), "p");
var city = Expression.Property(p, nameof(Person.City));

Expression body = Expression.Constant(false);
foreach (var name in cities)
{
    body = Expression.OrElse(body, Expression.Equal(city, Expression.Constant(name)));
}

var filter = Expression.Lambda<Func<Person, bool>>(body, p);
Console.WriteLine(filter);

foreach (var person in people.AsQueryable().Where(filter))
{
    Console.WriteLine(person.Name);
}

record Person(string Name, string City);`,
      output: `p => ((False OrElse (p.City == "Surat")) OrElse (p.City == "Rajkot"))
Asha
Meera`,
    },
    { type: 'h', text: { en: 'Example 5: A safe dynamic search', gu: 'ઉદાહરણ 5: સલામત dynamic search' } },
    {
      type: 'p',
      text: {
        en: 'A grid screen sends optional filters and a column name to sort by. We add filters only when they are given, and we **map** the column name to a known expression. Unknown names fall back to a default, so a user can never sort by a hidden column.',
        gu: 'Grid screen optional filters અને sort માટે column નું નામ મોકલે છે. Filters આપેલા હોય ત્યારે જ ઉમેરીએ છીએ, અને column નામને જાણીતા expression સાથે **map** કરીએ છીએ. અજાણ્યાં નામ default પર જાય છે, એટલે user કદી છુપાયેલા column થી sort ન કરી શકે.',
      },
    },
    {
      type: 'code',
      code: `using System.Linq.Expressions;

var tasks = new List<TaskItem>
{
    new("Pay rent", "Asha", 3),
    new("Call bank", "Ravi", 1),
    new("Pay tax", "Asha", 2)
}.AsQueryable();

Show(Search(tasks, text: "Pay", owner: null, sort: "priority"));
Show(Search(tasks, text: null, owner: "Ravi", sort: "salary"));

static IQueryable<TaskItem> Search(IQueryable<TaskItem> query, string? text, string? owner, string sort)
{
    if (!string.IsNullOrWhiteSpace(text))
    {
        query = query.Where(t => t.Title.Contains(text));
    }

    if (!string.IsNullOrWhiteSpace(owner))
    {
        query = query.Where(t => t.Owner == owner);
    }

    var sorts = new Dictionary<string, Expression<Func<TaskItem, object>>>(StringComparer.OrdinalIgnoreCase)
    {
        ["title"] = t => t.Title,
        ["priority"] = t => t.Priority
    };

    return query.OrderBy(sorts.GetValueOrDefault(sort, sorts["title"]));
}

static void Show(IEnumerable<TaskItem> items)
{
    Console.WriteLine(string.Join(" | ", items.Select(t => $"{t.Title} ({t.Priority})")));
}

record TaskItem(string Title, string Owner, int Priority);`,
      output: `Pay tax (2) | Pay rent (3)
Call bank (1)`,
    },
    {
      type: 'list',
      items: [
        { en: 'The method takes and returns `IQueryable<T>`, so with EF Core the filtering and sorting happen in the database.', gu: 'Method `IQueryable<T>` લે છે અને પાછું આપે છે, એટલે EF Core સાથે filtering અને sorting database માં થાય છે.' },
        { en: 'A sort key typed as `object` boxes numbers. EF Core usually handles this, but for several value types a `switch` with separate `OrderBy` calls is the clearest and safest choice.', gu: '`object` type ની sort key સંખ્યાને box કરે છે. EF Core સામાન્ય રીતે તે સંભાળે છે, પણ અનેક value types હોય તો અલગ `OrderBy` વાળું `switch` સૌથી સ્પષ્ટ અને સલામત છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'With EF Core, call `ToQueryString()` on a query to see the SQL it will send. Do not guess, read it.',
        gu: 'EF Core માં query પર `ToQueryString()` call કરીને તે કયું SQL મોકલશે તે જુઓ. અંદાજ ન લગાવો, વાંચો.',
      },
    },
  ],
  questions: [],
};
