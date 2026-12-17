import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'collections',
  title: { en: 'Collections', gu: 'Collections (સંગ્રહ)' },
  summary: {
    en: 'Containers that can grow and shrink as you need.',
    gu: 'જરૂર પ્રમાણે નાના-મોટા થઈ શકે તેવા ડબ્બા.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What is a collection?', gu: 'Collection એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: 'An array has a fixed size. A **collection** can grow when you add items and shrink when you remove them. Think of a school bag: you can put in more books or take some out.',
        gu: 'Array ની size fix હોય છે. **Collection** માં item ઉમેરો તો મોટું થાય અને કાઢો તો નાનું થાય. School bag જેવું સમજો: વધુ ચોપડી મૂકી શકો કે કાઢી શકો.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'In real programs you often do not know how many items you will get. A shop does not know how many things a customer will buy. With an array you would have to guess the size. A collection removes that worry and also gives ready-made methods to add, remove, search and sort.',
        gu: 'સાચા programs માં ઘણી વાર ખબર નથી હોતી કે કેટલી item આવશે. દુકાનદારને ખબર નથી કે ગ્રાહક કેટલી વસ્તુ લેશે. Array માં size નો અંદાજ લગાવવો પડે. Collection એ ચિંતા દૂર કરે છે અને ઉમેરવા, કાઢવા, શોધવા અને ગોઠવવા માટે તૈયાર methods પણ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'The five collections you use most', gu: 'સૌથી વધુ વપરાતા પાંચ collections' } },
    {
      type: 'table',
      head: [
        { en: 'Collection', gu: 'Collection' },
        { en: 'Real-life example', gu: 'રોજિંદું ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'List<T>', gu: 'List<T>' }, { en: 'A shopping list, kept in order.', gu: 'ખરીદીની યાદી, ક્રમમાં.' }],
        [{ en: 'Dictionary<TKey, TValue>', gu: 'Dictionary<TKey, TValue>' }, { en: 'A phone book: name gives number.', gu: 'Phone book: નામ પરથી નંબર મળે.' }],
        [{ en: 'HashSet<T>', gu: 'HashSet<T>' }, { en: 'Roll numbers, no repeats.', gu: 'Roll number, કોઈ બે વાર નહીં.' }],
        [{ en: 'Queue<T>', gu: 'Queue<T>' }, { en: 'A ticket line: first come, first served.', gu: 'Ticket ની line: જે પહેલો આવે તે પહેલો જાય.' }],
        [{ en: 'Stack<T>', gu: 'Stack<T>' }, { en: 'A pile of plates: last one goes out first.', gu: 'થાળીઓની થપ્પી: છેલ્લી મૂકેલી પહેલી ઉપડે.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The `<T>` means "put your type here". `List<int>` holds only whole numbers and `List<string>` holds only text, so you cannot mix them by mistake.',
        gu: '`<T>` એટલે "અહીં તમારો type લખો". `List<int>` માં ફક્ત પૂર્ણ સંખ્યા અને `List<string>` માં ફક્ત લખાણ રહે, એટલે ભૂલથી ભેળસેળ ન થાય.',
      },
    },
    { type: 'h', text: { en: 'How they work', gu: 'તે કેવી રીતે કામ કરે છે?' } },
    {
      type: 'list',
      items: [
        {
          en: 'A `List<T>` keeps an array inside. When that array is full, it makes a bigger one and copies the items. You never have to do this yourself.',
          gu: '`List<T>` અંદર એક array રાખે છે. તે ભરાઈ જાય ત્યારે મોટો array બનાવી item તેમાં copy કરે છે. આ કામ તમારે કરવું પડતું નથી.',
        },
        {
          en: 'A `Dictionary` turns each key into a number called a **hash**. The hash tells it where to look, so it does not need to check every item.',
          gu: '`Dictionary` દરેક key ને **hash** નામની સંખ્યામાં ફેરવે છે. Hash થી ખબર પડે કે ક્યાં જોવું, એટલે બધી item તપાસવી પડતી નથી.',
        },
        {
          en: 'A `HashSet` uses the same hash idea to quickly say "I already have this".',
          gu: '`HashSet` પણ hash થી ઝડપથી કહી દે છે કે "આ તો મારી પાસે છે".',
        },
        {
          en: 'A `Queue` gives back the oldest item first (**FIFO**). A `Stack` gives back the newest item first (**LIFO**).',
          gu: '`Queue` સૌથી જૂની item પહેલી આપે (**FIFO**). `Stack` સૌથી નવી item પહેલી આપે (**LIFO**).',
        },
      ],
    },
    { type: 'h', text: { en: 'Which one should I use?', gu: 'કયું વાપરવું?' } },
    {
      type: 'table',
      head: [
        { en: 'Your need', gu: 'તમારી જરૂર' },
        { en: 'Use', gu: 'વાપરો' },
      ],
      rows: [
        [{ en: 'Items in order, read by position.', gu: 'ક્રમમાં item, સ્થાન પરથી વાંચવી.' }, { en: '`List<T>`', gu: '`List<T>`' }],
        [{ en: 'Find something by its name or id.', gu: 'નામ કે id થી શોધવું.' }, { en: '`Dictionary<TKey, TValue>`', gu: '`Dictionary<TKey, TValue>`' }],
        [{ en: 'No duplicates allowed.', gu: 'Duplicate ન ચાલે.' }, { en: '`HashSet<T>`', gu: '`HashSet<T>`' }],
        [{ en: 'Handle work in the order it came.', gu: 'કામ આવ્યાના ક્રમમાં કરવું.' }, { en: '`Queue<T>`', gu: '`Queue<T>`' }],
        [{ en: 'Undo the latest action first.', gu: 'છેલ્લું કામ પહેલું undo કરવું.' }, { en: '`Stack<T>`', gu: '`Stack<T>`' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        {
          en: 'Positions start at 0. In a list of 3 items, the last one is `list[2]`, not `list[3]`.',
          gu: 'સ્થાન 0 થી શરૂ થાય. 3 item ની list માં છેલ્લી item `list[2]` છે, `list[3]` નહીં.',
        },
        {
          en: 'Do not add or remove items inside a `foreach` over the same collection. It throws an error. Use `RemoveAll` or loop over a copy.',
          gu: 'જે collection પર `foreach` ચાલે છે તેમાં item ઉમેરો કે કાઢો નહીં. Error આવે. `RemoveAll` વાપરો અથવા copy પર loop ચલાવો.',
        },
        {
          en: '`Dequeue` or `Pop` on an empty collection throws an error. Check `Count` first.',
          gu: 'ખાલી collection પર `Dequeue` કે `Pop` કરો તો error આવે. પહેલાં `Count` તપાસો.',
        },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Reading a missing key with `phoneBook["Kiran"]` throws an error. Use `TryGetValue` when you are not sure.',
        gu: 'ન હોય તેવી key `phoneBook["Kiran"]` થી વાંચો તો error આવે. ખાતરી ન હોય ત્યારે `TryGetValue` વાપરો.',
      },
    },

    { type: 'h', text: { en: 'Example 1: A shopping list', gu: 'ઉદાહરણ 1: ખરીદીની યાદી' } },
    {
      type: 'p',
      text: {
        en: 'Create a `List<string>`, add one item, remove one item, then read it.',
        gu: '`List<string>` બનાવો, એક item ઉમેરો, એક કાઢો અને પછી વાંચો.',
      },
    },
    {
      type: 'code',
      code: `List<string> cart = ["Milk", "Bread"];

cart.Add("Eggs");
cart.Remove("Milk");

Console.WriteLine(cart.Count);
Console.WriteLine(cart[0]);
Console.WriteLine(string.Join(", ", cart));`,
      output: `2
Bread
Bread, Eggs`,
    },
    {
      type: 'p',
      text: {
        en: '`Count` tells how many items there are now. `string.Join` puts all items into one line with a comma between them.',
        gu: '`Count` હાલમાં કેટલી item છે તે કહે છે. `string.Join` બધી item ને comma સાથે એક line માં જોડે છે.',
      },
    },

    { type: 'h', text: { en: 'Example 2: Search and sort marks', gu: 'ઉદાહરણ 2: Marks શોધો અને ગોઠવો' } },
    {
      type: 'p',
      text: {
        en: 'A list can insert at a position, search, sort and remove many items at once.',
        gu: 'List વચ્ચે item મૂકી શકે, શોધી શકે, ગોઠવી શકે અને એકસાથે ઘણી item કાઢી શકે.',
      },
    },
    {
      type: 'code',
      code: `List<int> marks = [72, 31, 90, 55];

marks.Insert(0, 64);
Console.WriteLine(marks.Contains(90));
Console.WriteLine(marks.IndexOf(90));

marks.Sort();
Console.WriteLine(string.Join(", ", marks));

marks.RemoveAll(m => m < 35);

foreach (int mark in marks)
{
    Console.WriteLine($"Passed with {mark}");
}`,
      output: `True
3
31, 55, 64, 72, 90
Passed with 55
Passed with 64
Passed with 72
Passed with 90`,
    },
    {
      type: 'p',
      text: {
        en: '`m => m < 35` is a short rule saying "marks below 35". You will learn this style in the Lambda lesson.',
        gu: '`m => m < 35` એ ટૂંકો નિયમ છે: "35 થી ઓછા marks". આ રીત Lambda lesson માં શીખશો.',
      },
    },

    { type: 'h', text: { en: 'Example 3: Phone book and roll numbers', gu: 'ઉદાહરણ 3: Phone book અને roll numbers' } },
    {
      type: 'p',
      text: {
        en: 'A `Dictionary` finds a value by its key. A `HashSet` refuses repeats.',
        gu: '`Dictionary` key પરથી value શોધે છે. `HashSet` બીજી વાર આવેલી value સ્વીકારતું નથી.',
      },
    },
    {
      type: 'code',
      code: `var phoneBook = new Dictionary<string, string>
{
    ["Asha"] = "98250",
    ["Ravi"] = "99040"
};

phoneBook["Meena"] = "97120";

if (phoneBook.TryGetValue("Ravi", out string? number))
{
    Console.WriteLine(number);
}

Console.WriteLine(phoneBook.ContainsKey("Kiran"));

var rollNumbers = new HashSet<int> { 1, 2, 3 };
Console.WriteLine(rollNumbers.Add(2));
Console.WriteLine(rollNumbers.Count);`,
      output: `99040
False
False
3`,
    },
    {
      type: 'list',
      items: [
        {
          en: '`phoneBook["Meena"] = ...` adds a new key. If the key is already there, it replaces the value.',
          gu: '`phoneBook["Meena"] = ...` નવી key ઉમેરે છે. Key પહેલેથી હોય તો value બદલી નાખે છે.',
        },
        {
          en: '`Add(2)` returns `False` because 2 is already in the set.',
          gu: '2 set માં પહેલેથી છે, એટલે `Add(2)` `False` આપે છે.',
        },
      ],
    },

    { type: 'h', text: { en: 'Example 4: Ticket line and plates', gu: 'ઉદાહરણ 4: Ticket line અને થાળીઓ' } },
    {
      type: 'p',
      text: {
        en: 'The same two items come out in a different order from a `Queue` and a `Stack`.',
        gu: '`Queue` અને `Stack` માંથી item જુદા ક્રમમાં બહાર આવે છે.',
      },
    },
    {
      type: 'code',
      code: `var line = new Queue<string>();
line.Enqueue("First person");
line.Enqueue("Second person");
Console.WriteLine(line.Dequeue());
Console.WriteLine($"Next: {line.Peek()}");

var plates = new Stack<string>();
plates.Push("Bottom plate");
plates.Push("Top plate");
Console.WriteLine(plates.Pop());
Console.WriteLine($"Left: {plates.Count}");`,
      output: `First person
Next: Second person
Top plate
Left: 1`,
    },
    {
      type: 'p',
      text: {
        en: '`Peek` looks at the next item without removing it. `Dequeue` and `Pop` remove it.',
        gu: '`Peek` આગલી item ને કાઢ્યા વગર જુએ છે. `Dequeue` અને `Pop` તેને કાઢી નાખે છે.',
      },
    },

    { type: 'h', text: { en: 'Example 5: A small food counter', gu: 'ઉદાહરણ 5: નાનું food counter' } },
    {
      type: 'p',
      text: {
        en: 'A realistic program uses several collections together: a menu with prices, a line of orders, a record of customers and a count of what was sold.',
        gu: 'સાચો program ઘણા collections સાથે વાપરે છે: ભાવ સાથેનું menu, order ની line, ગ્રાહકોની નોંધ અને શું કેટલું વેચાયું તેની ગણતરી.',
      },
    },
    {
      type: 'code',
      code: `var menu = new Dictionary<string, int>
{
    ["Tea"] = 15,
    ["Samosa"] = 20
};

var orders = new Queue<(string Customer, string Item)>();
orders.Enqueue(("Asha", "Tea"));
orders.Enqueue(("Ravi", "Samosa"));
orders.Enqueue(("Asha", "Pizza"));
orders.Enqueue(("Meena", "Tea"));

var customers = new HashSet<string>();
var sold = new Dictionary<string, int>();
int total = 0;

while (orders.Count > 0)
{
    var order = orders.Dequeue();

    if (!menu.TryGetValue(order.Item, out int price))
    {
        Console.WriteLine($"{order.Item} is not on the menu");
        continue;
    }

    customers.Add(order.Customer);
    sold[order.Item] = sold.GetValueOrDefault(order.Item) + 1;
    total += price;
    Console.WriteLine($"Served {order.Item} to {order.Customer}");
}

foreach (var (item, count) in sold)
{
    Console.WriteLine($"{item}: {count}");
}

Console.WriteLine($"Customers: {customers.Count}, Total: {total}");`,
      output: `Served Tea to Asha
Served Samosa to Ravi
Pizza is not on the menu
Served Tea to Meena
Tea: 2
Samosa: 1
Customers: 3, Total: 50`,
    },
    {
      type: 'list',
      items: [
        {
          en: '`(string Customer, string Item)` is a **tuple**: two values kept together.',
          gu: '`(string Customer, string Item)` એ **tuple** છે: બે value સાથે રાખેલી.',
        },
        {
          en: '`GetValueOrDefault` gives 0 when the item has not been sold yet.',
          gu: 'Item હજી વેચાઈ ન હોય તો `GetValueOrDefault` 0 આપે છે.',
        },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Start with `List<T>`. Move to another collection only when you need keys, uniqueness or a special order of removal.',
        gu: 'શરૂઆત `List<T>` થી કરો. Key, uniqueness કે કાઢવાનો ખાસ ક્રમ જોઈએ ત્યારે જ બીજું collection લો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the difference between an array and a `List<T>`?', gu: 'Array અને `List<T>` માં શું ફરક છે?' },
      a: {
        en: 'An array has a fixed size. A `List<T>` grows and shrinks on its own and has helpful methods like `Add` and `Remove`.',
        gu: 'Array ની size fix હોય છે. `List<T>` જાતે નાની-મોટી થાય છે અને `Add`, `Remove` જેવી ઉપયોગી methods આપે છે.',
      },
    },
    {
      q: { en: 'Why is searching in a `Dictionary` faster than in a `List`?', gu: '`List` કરતાં `Dictionary` માં શોધવું કેમ ઝડપી છે?' },
      a: {
        en: 'A `Dictionary` uses the hash of the key to jump near the value. A `List` checks items one by one.',
        gu: '`Dictionary` key નો hash વાપરીને સીધા value પાસે પહોંચે છે. `List` એક પછી એક item ચકાસે છે.',
      },
    },
  ],
};
