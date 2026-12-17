import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-indexing',
  title: { en: 'Indexing', gu: 'Indexing' },
  summary: { en: 'An index is an extra sorted structure that lets you find data without reading all of it.', gu: 'Index એ ગોઠવેલું વધારાનું માળખું છે, જેનાથી બધું વાંચ્યા વગર data મળી જાય છે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **index** is a separate structure that stores some values in a searchable order, along with where the full row lives.',
        gu: '**Index** એ અલગ માળખું છે, જે અમુક values ને શોધી શકાય તેવા ક્રમમાં રાખે છે અને સાથે આખી row ક્યાં છે તે પણ નોંધે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without an index the database reads every row to find a match. This is called a **table scan**. It is fine for 100 rows and very slow for 100 million.',
        gu: 'Index વગર database મેળ શોધવા દરેક row વાંચે છે. આને **table scan** કહે છે. 100 rows માટે ચાલે, પણ 100 million માટે ખૂબ ધીમું છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'The index at the back of a textbook gives the page number for a word. You jump to that page instead of reading the whole book.',
        gu: 'પાઠ્યપુસ્તકના અંતે આપેલી સૂચિ શબ્દનો page number આપે છે. આખું પુસ્તક વાંચવાને બદલે તમે સીધા એ page પર જાઓ છો.',
      },
    },
    { type: 'h', text: { en: 'Kinds of index', gu: 'Index ના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Index', gu: 'Index' },
        { en: 'Best at', gu: 'શેમાં સારું' },
      ],
      rows: [
        [{ en: 'B-tree (the default)', gu: 'B-tree (default)' }, { en: 'Exact match, ranges and sorting.', gu: 'ચોક્કસ મેળ, range અને sorting.' }],
        [{ en: 'Hash', gu: 'Hash' }, { en: 'Exact match only.', gu: 'ફક્ત ચોક્કસ મેળ.' }],
        [{ en: 'Composite', gu: 'Composite' }, { en: 'Queries that filter on several columns.', gu: 'ઘણા columns પર filter કરતી queries.' }],
        [{ en: 'Covering', gu: 'Covering' }, { en: 'Answering a query from the index alone.', gu: 'ફક્ત index માંથી જ query નો જવાબ.' }],
        [{ en: 'Inverted', gu: 'Inverted' }, { en: 'Searching words inside text.', gu: 'Text ની અંદર શબ્દો શોધવા.' }],
      ],
    },
    { type: 'h', text: { en: 'The price of an index', gu: 'Index ની કિંમત' } },
    {
      type: 'list',
      items: [
        { en: 'Every `INSERT`, `DELETE` and many `UPDATE` statements must also update the index, so writes get slower.', gu: 'દરેક `INSERT`, `DELETE` અને ઘણા `UPDATE` એ index પણ બદલવો પડે છે, એટલે writes ધીમા થાય છે.' },
        { en: 'It takes extra disk and memory.', gu: 'તે વધારાની disk અને memory રોકે છે.' },
        { en: 'So index the columns your real queries filter, join and sort on, not every column.', gu: 'એટલે દરેક column પર નહીં, પણ તમારી અસલ queries જેના પર filter, join અને sort કરે છે તેના પર index બનાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Wrapping the column in a function, such as `YEAR(OrderDate) = 2026`. The index can usually not be searched directly; use a date range.', gu: 'Column ને function માં વીંટવો, જેમ કે `YEAR(OrderDate) = 2026`. ત્યારે index માં સામાન્ય રીતે સીધી શોધ થતી નથી; date range વાપરો.' },
        { en: 'Indexing a column with very few different values, such as a yes/no flag, and expecting a big speed gain.', gu: 'હા/ના જેવા બહુ ઓછી અલગ values વાળા column પર index બનાવીને મોટી ઝડપની આશા રાખવી.' },
        { en: 'Guessing. Check the execution plan to see whether the index is really used.', gu: 'અનુમાન કરવું. Index ખરેખર વપરાય છે કે નહીં તે execution plan માં જુઓ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Scan against search', gu: 'ઉદાહરણ 1: Scan સામે search' } },
    {
      type: 'p',
      text: {
        en: 'We look for one number among a million. First one by one, then with binary search on the same sorted data, and count the checks.',
        gu: 'દસ લાખમાંથી એક number શોધીએ છીએ. પહેલાં એક એક કરીને, પછી એ જ ગોઠવેલા data પર binary search થી, અને કેટલી ચકાસણી થઈ તે ગણીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `int[] ids = Enumerable.Range(1, 1_000_000).ToArray();
int wanted = 987_654;

int scanChecks = 0;
foreach (int id in ids)
{
    scanChecks++;
    if (id == wanted) break;
}

int searchChecks = 0;
int low = 0, high = ids.Length - 1;
while (low <= high)
{
    searchChecks++;
    int mid = (low + high) / 2;
    if (ids[mid] == wanted) break;
    if (ids[mid] < wanted) low = mid + 1;
    else high = mid - 1;
}

Console.WriteLine($"Scan checks:   {scanChecks}");
Console.WriteLine($"Search checks: {searchChecks}");`,
      output: `Scan checks:   987654
Search checks: 16`,
    },
    {
      type: 'p',
      text: {
        en: 'A scan grows with the data, `O(n)`. A sorted search grows very slowly, `O(log n)`.',
        gu: 'Scan data સાથે સીધું વધે છે, `O(n)`. ગોઠવેલા data માં શોધ ખૂબ ધીમે વધે છે, `O(log n)`.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Inside a B-tree', gu: 'ઉદાહરણ 2: B-tree ની અંદર' } },
    {
      type: 'p',
      text: {
        en: 'A real database uses a tree with hundreds of keys per page, so even huge tables are only a few levels deep. Here is a tiny one while finding 57.',
        gu: 'અસલ database દરેક page માં સેંકડો keys વાળું tree વાપરે છે, એટલે બહુ મોટા tables પણ થોડા જ level ઊંડા હોય છે. અહીં 57 શોધતું નાનું tree છે.',
      },
    },
    {
      type: 'code',
      code: `                 [ 40 | 70 ]                  step 1: 57 is between 40 and 70
               /      |      \\
      [ 10 | 25 ]  [ 50 | 60 ]  [ 80 | 90 ]   step 2: 57 is between 50 and 60
                    /    |    \\
             [41..49] [51..59] [61..69]       step 3: read this leaf, find 57`,
    },
    { type: 'h', text: { en: 'Example 3: A composite index', gu: 'ઉદાહરણ 3: Composite index' } },
    {
      type: 'p',
      text: {
        en: 'The index is sorted by `CustomerId` first and then by `OrderDate`, like a phone book sorted by surname and then by first name.',
        gu: 'Index પહેલાં `CustomerId` પ્રમાણે અને પછી `OrderDate` પ્રમાણે ગોઠવાય છે, જેમ phone book પહેલાં અટક અને પછી નામ પ્રમાણે ગોઠવાય છે.',
      },
    },
    {
      type: 'code',
      code: `CREATE INDEX IX_Orders_Customer_Date
ON Orders (CustomerId, OrderDate);

-- Can seek: uses the first column
SELECT * FROM Orders WHERE CustomerId = 5;

-- Can seek: uses both columns
SELECT * FROM Orders
WHERE CustomerId = 5 AND OrderDate >= '2026-12-01';

-- Cannot seek: the first column is missing
SELECT * FROM Orders WHERE OrderDate >= '2026-12-01';`,
    },
    { type: 'h', text: { en: 'Example 4: A covering index', gu: 'ઉદાહરણ 4: Covering index' } },
    {
      type: 'p',
      text: {
        en: 'If the index already has every column the query needs, the table is not touched at all. This is SQL Server syntax.',
        gu: 'Query ને જોઈતા બધા columns index માં જ હોય તો table ને અડવું પણ પડતું નથી. આ SQL Server નું syntax છે.',
      },
    },
    {
      type: 'code',
      code: `CREATE INDEX IX_Orders_Customer_Covering
ON Orders (CustomerId, OrderDate)
INCLUDE (Amount, Status);

SELECT OrderDate, Amount, Status
FROM Orders
WHERE CustomerId = 5
ORDER BY OrderDate DESC;`,
    },
    {
      type: 'p',
      text: {
        en: '`INCLUDE` columns are stored in the leaf pages only. They are not used for searching, only for returning values.',
        gu: '`INCLUDE` ના columns ફક્ત leaf pages માં સચવાય છે. તે શોધવા માટે નહીં, ફક્ત values પાછી આપવા માટે વપરાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A tiny inverted index', gu: 'ઉદાહરણ 5: નાનો inverted index' } },
    {
      type: 'p',
      text: {
        en: 'Search engines map each word to the documents that contain it. Searching two words means finding the ids present in both lists.',
        gu: 'Search engines દરેક શબ્દને તે શબ્દ ધરાવતા documents સાથે જોડે છે. બે શબ્દ શોધવા એટલે બંને યાદીમાં હોય તેવા ids શોધવા.',
      },
    },
    {
      type: 'code',
      code: `string[] docs = { "red cotton shirt", "blue cotton saree", "red silk saree" };
var index = new SortedDictionary<string, List<int>>();

for (int id = 0; id < docs.Length; id++)
{
    foreach (string word in docs[id].Split(' '))
    {
        if (!index.TryGetValue(word, out var ids))
        {
            index[word] = ids = new List<int>();
        }
        ids.Add(id);
    }
}

Console.WriteLine($"red: {string.Join(", ", index["red"])}");
Console.WriteLine($"saree: {string.Join(", ", index["saree"])}");

foreach (int id in index["red"].Intersect(index["saree"]))
{
    Console.WriteLine($"red saree -> {docs[id]}");
}`,
      output: `red: 0, 2
saree: 1, 2
red saree -> red silk saree`,
    },
    {
      type: 'tip',
      text: {
        en: 'In a design discussion, name the main queries first, then say which index serves each one and what it costs on writes.',
        gu: 'Design ની ચર્ચામાં પહેલાં મુખ્ય queries ગણાવો, પછી કહો કે કયો index કઈ query માટે છે અને writes પર તેની શી કિંમત છે.',
      },
    },
  ],
  questions: [],
};
