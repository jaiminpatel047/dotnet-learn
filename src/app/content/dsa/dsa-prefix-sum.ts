import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-prefix-sum',
  title: { en: 'Prefix Sum', gu: 'Prefix Sum' },
  summary: {
    en: 'Store running totals once so that questions about any range become a single subtraction.',
    gu: 'ચાલુ સરવાળો એક વાર સાચવો, જેથી કોઈ પણ range નો સવાલ એક જ બાદબાકીથી ઉકેલાય.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **prefix sum** is the total of all items from the start up to a position. For `3, 1, 4` the prefix sums are `0, 3, 4, 8`. The extra `0` at the front removes special cases.',
        gu: '**Prefix sum** એટલે શરૂઆતથી કોઈ સ્થાન સુધીની બધી items નો સરવાળો. `3, 1, 4` ના prefix sums `0, 3, 4, 8` છે. આગળનો વધારાનો `0` ખાસ કિસ્સાઓ દૂર કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Adding a range with a loop costs **O(n)** each time. With prefix sums you pay O(n) once, and then `sum(from..to) = prefix[to + 1] - prefix[from]` costs **O(1)**.',
        gu: 'દર વખતે loop થી range નો સરવાળો કરવામાં **O(n)** લાગે છે. Prefix sums માં O(n) એક જ વાર ખર્ચાય છે, પછી `sum(from..to) = prefix[to + 1] - prefix[from]` **O(1)** માં થાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An electricity meter shows the total units used since it was installed. To get this month\'s use you do not add every day. You subtract last month\'s reading from today\'s reading.',
        gu: 'Electricity meter લગાવ્યા ત્યારથી વપરાયેલા કુલ units બતાવે છે. આ મહિનાનો વપરાશ જાણવા દરેક દિવસ ઉમેરવો પડતો નથી. આજના reading માંથી ગયા મહિનાનું reading બાદ કરો.',
      },
    },
    { type: 'h', text: { en: 'Forms of the idea', gu: 'આ વિચારના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Form', gu: 'પ્રકાર' },
        { en: 'Answers', gu: 'શું ઉકેલે' },
      ],
      rows: [
        [{ en: '1D prefix sum', gu: '1D prefix sum' }, { en: 'Total of any range', gu: 'કોઈ પણ range નો સરવાળો' }],
        [{ en: 'Prefix sum + `Dictionary`', gu: 'Prefix sum + `Dictionary`' }, { en: 'Ranges with a given total', gu: 'આપેલા સરવાળાવાળી ranges' }],
        [{ en: '2D prefix sum', gu: '2D prefix sum' }, { en: 'Total of any rectangle', gu: 'કોઈ પણ લંબચોરસનો સરવાળો' }],
        [{ en: 'Difference array', gu: 'Difference array' }, { en: 'Many range updates', gu: 'ઘણા range updates' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it when the data **rarely changes** but is asked about many times.', gu: 'Data **ભાગ્યે જ બદલાતો** હોય પણ વારંવાર પૂછાતો હોય ત્યારે વાપરો.' },
        { en: 'If one item changes, all later totals are wrong. For frequent updates use a Fenwick tree or segment tree.', gu: 'એક item બદલાય તો પછીના બધા સરવાળા ખોટા થાય. વારંવાર update માટે Fenwick tree કે segment tree વાપરો.' },
        { en: 'Large totals can overflow `int`. Use `long` when needed.', gu: 'મોટા સરવાળા `int` માં overflow થઈ શકે. જરૂર હોય ત્યાં `long` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Find the balance point', gu: 'ઉદાહરણ 1: Balance point શોધો' } },
    {
      type: 'p',
      text: {
        en: 'Find the position where the total on the left equals the total on the right. Right total is just `total - left - current`. **O(n)** time, **O(1)** space.',
        gu: 'એવું સ્થાન શોધો જ્યાં ડાબી બાજુનો સરવાળો જમણી બાજુ જેટલો હોય. જમણો સરવાળો ફક્ત `total - left - current` છે. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] weights = { 4, 2, 7, 5, 1, 3, 9 };
int total = weights.Sum();
int left = 0;

for (int i = 0; i < weights.Length; i++)
{
    int right = total - left - weights[i];
    Console.WriteLine($"index {i}: left {left}, right {right}");

    if (left == right)
    {
        Console.WriteLine($"Balance point: index {i}");
        break;
    }

    left += weights[i];
}`,
      output: `index 0: left 0, right 27
index 1: left 4, right 25
index 2: left 6, right 18
index 3: left 13, right 13
Balance point: index 3`,
    },
    { type: 'h', text: { en: 'Example 2: Count stretches with an exact total', gu: 'ઉદાહરણ 2: ચોક્કસ સરવાળાવાળા ટુકડા ગણો' } },
    {
      type: 'p',
      text: {
        en: 'How many continuous stretches add up to `k`? A stretch ends here with total `k` when an earlier prefix was `running - k`. This also works with negative numbers. **O(n)** time, **O(n)** space.',
        gu: 'કેટલા સળંગ ટુકડાનો સરવાળો `k` થાય છે? પહેલાંનો કોઈ prefix `running - k` હોય તો અહીં `k` વાળો ટુકડો પૂરો થાય છે. Negative સંખ્યા સાથે પણ ચાલે છે. **O(n)** time, **O(n)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] changes = { 3, 4, -7, 1, 3, 3, 1, -4 };
int k = 7;

var seen = new Dictionary<int, int> { [0] = 1 };
int running = 0;
int count = 0;

foreach (var change in changes)
{
    running += change;
    count += seen.GetValueOrDefault(running - k);
    seen[running] = seen.GetValueOrDefault(running) + 1;
}

Console.WriteLine($"Stretches with total {k}: {count}");`,
      output: `Stretches with total 7: 4`,
    },
    { type: 'h', text: { en: 'Example 3: Longest period with equal wins and losses', gu: 'ઉદાહરણ 3: સરખી જીત અને હારવાળો સૌથી લાંબો સમય' } },
    {
      type: 'p',
      text: {
        en: 'Count a win as `+1` and a loss as `-1`. When the same running total appears twice, the games between them are balanced. We remember only the first time each total was seen. **O(n)** time, **O(n)** space.',
        gu: 'જીતને `+1` અને હારને `-1` ગણો. એક જ ચાલુ સરવાળો બે વાર આવે, તો વચ્ચેની રમતો સરખી છે. દરેક સરવાળો પહેલી વાર ક્યારે દેખાયો તે જ યાદ રાખીએ છીએ. **O(n)** time, **O(n)** space.',
      },
    },
    {
      type: 'code',
      code: `string results = "WWLWLLLWWW";

var firstAt = new Dictionary<int, int> { [0] = -1 };
int score = 0;
int best = 0;
int start = 0;

for (int i = 0; i < results.Length; i++)
{
    score += results[i] == 'W' ? 1 : -1;

    if (!firstAt.TryAdd(score, i) && i - firstAt[score] > best)
    {
        best = i - firstAt[score];
        start = firstAt[score] + 1;
    }
}

Console.WriteLine($"Length: {best}");
Console.WriteLine($"Games {start + 1} to {start + best}: {results.Substring(start, best)}");`,
      output: `Length: 8
Games 1 to 8: WWLWLLLW`,
    },
    { type: 'h', text: { en: 'Example 4: Seats sold in any block of a hall', gu: 'ઉદાહરણ 4: Hall ના કોઈ પણ ભાગમાં વેચાયેલી seats' } },
    {
      type: 'p',
      text: {
        en: 'For a grid, `p[r, c]` holds the total of the rectangle above and left. A block is the big rectangle minus the top and left parts, plus the corner that was removed twice. Build **O(rows × cols)**, each query **O(1)**.',
        gu: 'Grid માં `p[r, c]` ઉપર અને ડાબી બાજુના લંબચોરસનો સરવાળો રાખે છે. કોઈ block એટલે મોટો લંબચોરસ ઓછા ઉપરનો અને ડાબો ભાગ, વત્તા બે વાર કપાયેલો ખૂણો. બનાવવામાં **O(rows × cols)**, દરેક query **O(1)**.',
      },
    },
    {
      type: 'code',
      code: `int[,] sold =
{
    { 1, 0, 1, 1 },
    { 1, 1, 1, 0 },
    { 0, 1, 1, 1 },
};

var p = new int[4, 5];

for (int r = 0; r < 3; r++)
{
    for (int c = 0; c < 4; c++)
    {
        p[r + 1, c + 1] = sold[r, c] + p[r, c + 1] + p[r + 1, c] - p[r, c];
    }
}

Console.WriteLine($"Whole hall: {Block(0, 0, 2, 3)}");
Console.WriteLine($"Rows 1-2, columns 1-2: {Block(1, 1, 2, 2)}");

int Block(int r1, int c1, int r2, int c2)
{
    return p[r2 + 1, c2 + 1] - p[r1, c2 + 1] - p[r2 + 1, c1] + p[r1, c1];
}`,
      output: `Whole hall: 9
Rows 1-2, columns 1-2: 4`,
    },
    { type: 'h', text: { en: 'Example 5: Many hotel bookings at once', gu: 'ઉદાહરણ 5: ઘણી hotel bookings એક સાથે' } },
    {
      type: 'p',
      text: {
        en: 'Each booking adds rooms for a range of nights. A **difference array** marks only the start and the end. One prefix sum at the end gives every night. **O(n + bookings)** time instead of O(n × bookings).',
        gu: 'દરેક booking અમુક રાતો માટે rooms ઉમેરે છે. **Difference array** ફક્ત શરૂઆત અને અંત નોંધે છે. છેલ્લે એક prefix sum દરેક રાતનો જવાબ આપે છે. O(n × bookings) ને બદલે **O(n + bookings)** time.',
      },
    },
    {
      type: 'code',
      code: `int nights = 7;
var bookings = new (int First, int Last, int Rooms)[] { (1, 3, 2), (2, 5, 3), (5, 7, 4) };

var diff = new int[nights + 2];

foreach (var (first, last, rooms) in bookings)
{
    diff[first] += rooms;
    diff[last + 1] -= rooms;
}

int inUse = 0;

for (int night = 1; night <= nights; night++)
{
    inUse += diff[night];
    Console.WriteLine($"Night {night}: {inUse} rooms{(inUse > 6 ? " (overbooked)" : "")}");
}`,
      output: `Night 1: 2 rooms
Night 2: 5 rooms
Night 3: 5 rooms
Night 4: 3 rooms
Night 5: 7 rooms (overbooked)
Night 6: 4 rooms
Night 7: 4 rooms`,
    },
    {
      type: 'tip',
      text: {
        en: 'If you catch yourself adding the same numbers again and again, save the running total.',
        gu: 'એ જ સંખ્યાઓ વારંવાર ઉમેરતા હો તો ચાલુ સરવાળો સાચવી લો.',
      },
    },
  ],
  questions: [],
};
