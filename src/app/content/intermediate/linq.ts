import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linq',
  title: { en: 'LINQ', gu: 'LINQ' },
  summary: {
    en: 'Ask questions to your data in a simple way.',
    gu: 'તમારા data ને સરળ રીતે સવાલ પૂછો.',
  },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What is LINQ?', gu: 'LINQ એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: '**LINQ** (Language Integrated Query) helps you filter, sort and group data. Think of a teacher asking: "Show me students with more than 80 marks, highest first."',
        gu: '**LINQ** (Language Integrated Query) data ને filter, sort અને group કરવામાં મદદ કરે છે. જેમ શિક્ષક કહે: "80 થી વધુ marks વાળા વિદ્યાર્થી બતાવો, સૌથી વધુ પહેલાં."',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'Without LINQ you write loops, temporary lists and `if` blocks for every question. With LINQ you say **what** you want and not **how** to loop. The code is shorter and reads almost like English. The same style works on lists, arrays, XML and databases.',
        gu: 'LINQ વગર દરેક સવાલ માટે loop, કામચલાઉ list અને `if` લખવા પડે. LINQ માં તમે **શું** જોઈએ તે કહો છો, loop **કેવી રીતે** ચલાવવો તે નહીં. કોડ ટૂંકો થાય અને લગભગ વાક્ય જેવો વંચાય. આ જ રીત list, array, XML અને database પર ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Most used methods', gu: 'સૌથી વધુ વપરાતી methods' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'Method' },
        { en: 'What it does', gu: 'શું કરે' },
      ],
      rows: [
        [{ en: 'Where', gu: 'Where' }, { en: 'Keeps only matching items.', gu: 'શરત પૂરી કરતી item જ રાખે.' }],
        [{ en: 'Select', gu: 'Select' }, { en: 'Changes each item into something else.', gu: 'દરેક item ને બીજા રૂપમાં ફેરવે.' }],
        [{ en: 'OrderBy', gu: 'OrderBy' }, { en: 'Sorts items.', gu: 'Item ને ક્રમમાં ગોઠવે.' }],
        [{ en: 'GroupBy', gu: 'GroupBy' }, { en: 'Makes groups.', gu: 'Group બનાવે.' }],
        [{ en: 'FirstOrDefault', gu: 'FirstOrDefault' }, { en: 'Gives the first match, or a default value.', gu: 'પહેલી મળતી item આપે, નહીંતર default value.' }],
        [{ en: 'Any', gu: 'Any' }, { en: 'Is there at least one match?', gu: 'ઓછામાં ઓછી એક item મળે છે?' }],
        [{ en: 'Sum, Count, Max, Average', gu: 'Sum, Count, Max, Average' }, { en: 'Work out one answer from many items.', gu: 'ઘણી item પરથી એક જવાબ કાઢે.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે?' } },
    {
      type: 'list',
      items: [
        { en: 'You start with a source, such as a list.', gu: 'શરૂઆત source થી થાય, જેમ કે list.' },
        { en: 'Each method takes the items from the step before it and passes its result on, like stations on a factory line.', gu: 'દરેક method પાછલા step ની item લે છે અને પરિણામ આગળ આપે છે, જેમ factory ની line ના station.' },
        { en: 'You tell each step the rule with a lambda.', gu: 'દરેક step ને lambda થી નિયમ કહો.' },
        { en: 'The original collection is **not changed**.', gu: 'મૂળ collection **બદલાતું નથી**.' },
      ],
    },
    { type: 'h', text: { en: 'Deferred execution', gu: 'Deferred execution' } },
    {
      type: 'p',
      text: {
        en: 'A query does not run when you write it. It runs when you read the result. It is like writing a food order: the cooking starts only when you hand it over. `Where`, `Select` and `OrderBy` wait; `ToList`, `Count`, `Sum` and `foreach` make the query run.',
        gu: 'Query લખો ત્યારે ચાલતી નથી. પરિણામ વાંચો ત્યારે ચાલે છે. Food order ની ચિઠ્ઠી જેવું: ચિઠ્ઠી આપો ત્યારે જ રસોઈ શરૂ થાય. `Where`, `Select` અને `OrderBy` રાહ જુએ છે; `ToList`, `Count`, `Sum` અને `foreach` query ચલાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `First` when nothing may match. It throws; use `FirstOrDefault` and check the answer.', gu: 'કંઈ ન મળે તેવું બને ત્યાં `First` વાપરવું. Error આવે; `FirstOrDefault` વાપરી જવાબ તપાસો.' },
        { en: 'Running the same query again and again. Save it once with `ToList()`.', gu: 'એક જ query વારંવાર ચલાવવી. `ToList()` થી એક વાર સાચવી લો.' },
        { en: 'Writing `Count() > 0` to check for items. `Any()` is clearer and can stop at the first match.', gu: 'Item છે કે નહીં જોવા `Count() > 0` લખવું. `Any()` વધુ સ્પષ્ટ છે અને પહેલી item મળતાં અટકી શકે છે.' },
        { en: 'Calling `OrderBy` twice for two sort keys. The second call replaces the first; use `ThenBy`.', gu: 'બે sort key માટે `OrderBy` બે વાર call કરવું. બીજું પહેલાને બદલી નાખે; `ThenBy` વાપરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Use `ToList()` when you want to run the query once and keep the result.',
        gu: 'Query એક વાર ચલાવીને પરિણામ સાચવવું હોય તો `ToList()` વાપરો.',
      },
    },

    { type: 'h', text: { en: 'Example 1: Filter and change numbers', gu: 'ઉદાહરણ 1: સંખ્યા filter કરો અને બદલો' } },
    {
      type: 'p',
      text: {
        en: 'Keep the even numbers, then multiply each by 10.',
        gu: 'બેકી સંખ્યા રાખો, પછી દરેકને 10 વડે ગુણો.',
      },
    },
    {
      type: 'code',
      code: `int[] numbers = [5, 2, 8, 1, 4];

var evens = numbers.Where(n => n % 2 == 0);
var bigger = evens.Select(n => n * 10);

Console.WriteLine(string.Join(", ", evens));
Console.WriteLine(string.Join(", ", bigger));
Console.WriteLine(numbers.Sum());
Console.WriteLine(numbers.Max());`,
      output: `2, 8, 4
20, 80, 40
20
8`,
    },

    { type: 'h', text: { en: 'Example 2: Query syntax', gu: 'ઉદાહરણ 2: Query syntax' } },
    {
      type: 'p',
      text: {
        en: 'LINQ can also be written like a sentence. Both styles do the same job.',
        gu: 'LINQ ને વાક્ય જેવું પણ લખી શકાય. બંને રીત એક જ કામ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `int[] numbers = [5, 2, 8, 1, 4];

var evens = from n in numbers
            where n % 2 == 0
            orderby n
            select n;

Console.WriteLine(string.Join(", ", evens));`,
      output: '2, 4, 8',
    },

    { type: 'h', text: { en: 'Example 3: Deferred execution', gu: 'ઉદાહરણ 3: Deferred execution' } },
    {
      type: 'p',
      text: {
        en: 'We add a number **after** writing both queries. Only the query that has not run yet sees it.',
        gu: 'બંને query લખ્યા **પછી** આપણે સંખ્યા ઉમેરીએ છીએ. જે query હજી ચાલી નથી તે જ તેને જુએ છે.',
      },
    },
    {
      type: 'code',
      code: `List<int> numbers = [1, 2, 3];

var big = numbers.Where(n => n > 1);
var saved = numbers.Where(n => n > 1).ToList();

numbers.Add(4);

Console.WriteLine(big.Count());
Console.WriteLine(saved.Count);`,
      output: `3
2`,
    },

    { type: 'h', text: { en: 'Example 4: Questions about students', gu: 'ઉદાહરણ 4: વિદ્યાર્થીઓ વિશે સવાલ' } },
    {
      type: 'p',
      text: {
        en: 'Filter, sort, average and group a list of student records.',
        gu: 'વિદ્યાર્થીઓના records ને filter, sort, average અને group કરો.',
      },
    },
    {
      type: 'code',
      code: `List<Student> students =
[
    new("Asha", "A", 91),
    new("Ravi", "B", 67),
    new("Meena", "A", 84),
    new("Kiran", "B", 40)
];

var toppers = students
    .Where(s => s.Marks > 80)
    .OrderByDescending(s => s.Marks)
    .Select(s => s.Name);

Console.WriteLine(string.Join(", ", toppers));
Console.WriteLine(students.Average(s => s.Marks));
Console.WriteLine(students.Any(s => s.Marks < 35));

foreach (var group in students.GroupBy(s => s.Division))
{
    Console.WriteLine($"{group.Key}: {group.Count()} students, best {group.Max(s => s.Marks)}");
}

record Student(string Name, string Division, int Marks);`,
      output: `Asha, Meena
70.5
False
A: 2 students, best 91
B: 2 students, best 67`,
    },
    {
      type: 'p',
      text: {
        en: 'Each group has a `Key` (the division) and is itself a list of students you can query again.',
        gu: 'દરેક group માં `Key` (division) હોય છે અને group પોતે વિદ્યાર્થીઓની યાદી છે, જેના પર ફરી query ચાલે.',
      },
    },

    { type: 'h', text: { en: 'Example 5: A sales report', gu: 'ઉદાહરણ 5: વેચાણનો report' } },
    {
      type: 'p',
      text: {
        en: 'Join orders with customers, total the amount per city and sort the report. This is the kind of query you write in real applications.',
        gu: 'Order ને customer સાથે જોડો, દરેક city ની કુલ રકમ કાઢો અને report ગોઠવો. સાચા applications માં આવી query લખાય છે.',
      },
    },
    {
      type: 'code',
      code: `List<Customer> customers =
[
    new(1, "Asha", "Surat"),
    new(2, "Ravi", "Rajkot"),
    new(3, "Meena", "Surat")
];

List<Order> orders =
[
    new(1, 500, true),
    new(2, 900, true),
    new(3, 700, true),
    new(1, 300, false)
];

var report = orders
    .Where(o => o.Paid)
    .Join(customers, o => o.CustomerId, c => c.Id, (o, c) => new { c.City, o.Amount })
    .GroupBy(x => x.City)
    .Select(g => new { City = g.Key, Total = g.Sum(x => x.Amount), Orders = g.Count() })
    .OrderByDescending(r => r.Total)
    .ToList();

foreach (var row in report)
{
    Console.WriteLine($"{row.City}: total {row.Total}, orders {row.Orders}");
}

var missing = customers.FirstOrDefault(c => c.City == "Vadodara");
Console.WriteLine(missing?.Name ?? "No customer in Vadodara");

record Customer(int Id, string Name, string City);
record Order(int CustomerId, int Amount, bool Paid);`,
      output: `Surat: total 1200, orders 2
Rajkot: total 900, orders 1
No customer in Vadodara`,
    },
    {
      type: 'list',
      items: [
        { en: '`Join` matches each order with the customer having the same id.', gu: '`Join` દરેક order ને સરખા id વાળા customer સાથે જોડે છે.' },
        { en: '`new { ... }` makes an **anonymous type**: a small object without a named class.', gu: '`new { ... }` **anonymous type** બનાવે છે: નામ વાળા class વગરનો નાનો object.' },
        { en: 'The unpaid order of 300 is removed by `Where` before anything is added up.', gu: 'સરવાળો થાય તે પહેલાં `Where` 300 નો unpaid order કાઢી નાખે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Filter early with `Where`. The later steps then have less work to do.',
        gu: '`Where` થી વહેલું filter કરો. પછીના steps ને ઓછું કામ કરવું પડે.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is deferred execution?', gu: 'Deferred execution શું છે?' },
      a: {
        en: 'The query runs only when the result is used, for example with `foreach`, `ToList()` or `Count()`.',
        gu: 'પરિણામ વપરાય ત્યારે જ query ચાલે છે, જેમ કે `foreach`, `ToList()` કે `Count()` વખતે.',
      },
    },
    {
      q: { en: 'Difference between `First` and `FirstOrDefault`?', gu: '`First` અને `FirstOrDefault` માં ફરક?' },
      a: {
        en: '`First` throws an error if nothing matches. `FirstOrDefault` returns the default value, such as `null` or `0`.',
        gu: 'કંઈ ન મળે તો `First` error આપે છે. `FirstOrDefault` default value આપે છે, જેમ કે `null` કે `0`.',
      },
    },
    {
      q: { en: 'Difference between `IEnumerable` and `IQueryable`?', gu: '`IEnumerable` અને `IQueryable` માં ફરક?' },
      a: {
        en: '`IEnumerable` filters data in memory. `IQueryable` turns the query into something like SQL so the database does the filtering.',
        gu: '`IEnumerable` memory માં data filter કરે છે. `IQueryable` query ને SQL જેવા રૂપમાં ફેરવે છે, એટલે filter database કરે છે.',
      },
    },
  ],
};
