import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-top-k',
  title: { en: 'Top K Elements', gu: 'Top K Elements' },
  summary: {
    en: 'Find the K best items with a small heap or quickselect instead of sorting everything.',
    gu: 'બધું sort કરવાને બદલે નાના heap કે quickselect થી સૌથી સારી K items શોધો.',
  },
  difficulty: 'Medium',
  minutes: 19,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **top K** problem asks for the K largest, smallest, closest or most frequent items out of `n`. Usually K is tiny compared with `n`, like 10 products out of a million.',
        gu: '**Top K** પ્રશ્નમાં `n` માંથી K સૌથી મોટી, નાની, નજીકની કે વધુ વાર આવતી items જોઈએ. સામાન્ય રીતે `n` ની સામે K બહુ નાનો હોય છે, જેમ કે દસ લાખ products માંથી 10.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Sorting everything costs **O(n log n)** and puts items in order that you never look at. A min-heap of size K costs **O(n log k)** and keeps only **K** items in memory.',
        gu: 'બધું sort કરવામાં **O(n log n)** લાગે છે અને જે items જોવાની જ નથી તે પણ ગોઠવાય છે. K size નું min-heap **O(n log k)** લે છે અને memory માં ફક્ત **K** items રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A competition has three prize chairs. A new performer only has to beat the **weakest** of the three seated. If they do, that one stands up. Nobody ranks the whole crowd.',
        gu: 'એક સ્પર્ધામાં ત્રણ ઇનામી ખુરશી છે. નવા કલાકારે બેઠેલા ત્રણમાંથી ફક્ત **સૌથી નબળા** ને હરાવવાનો છે. હરાવે તો તે ઊભો થાય. આખી ભીડને ક્રમ આપવો પડતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Choosing a method', gu: 'રીત પસંદ કરવી' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'રીત' },
        { en: 'Time', gu: 'Time' },
        { en: 'Good when', gu: 'ક્યારે સારી' },
      ],
      rows: [
        [{ en: 'Sort and take K', gu: 'Sort કરીને K લો' }, { en: 'O(n log n)', gu: 'O(n log n)' }, { en: 'Small data', gu: 'નાનો data' }],
        [{ en: 'Heap of size K', gu: 'K size નું heap' }, { en: 'O(n log k)', gu: 'O(n log k)' }, { en: 'Streams, big data', gu: 'Streams, મોટો data' }],
        [{ en: 'Quickselect', gu: 'Quickselect' }, { en: 'O(n) average', gu: 'સરેરાશ O(n)' }, { en: 'All data in an array', gu: 'બધો data array માં હોય' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'For the K **largest** use a **min**-heap, so the weakest survivor is on top and easy to remove.', gu: 'K **સૌથી મોટી** માટે **min**-heap વાપરો, જેથી સૌથી નબળી item top પર હોય અને સહેલાઈથી નીકળે.' },
        { en: 'C# `PriorityQueue` is a min-heap. For a max-heap, give a negative priority.', gu: 'C# નું `PriorityQueue` min-heap છે. Max-heap માટે negative priority આપો.' },
        { en: 'Ignoring ties. Decide what happens when two items have the same score.', gu: 'Tie ભૂલી જવી. બે items નો score સરખો હોય તો શું કરવું તે નક્કી કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The Kth highest score', gu: 'ઉદાહરણ 1: Kth સૌથી વધુ score' } },
    {
      type: 'p',
      text: {
        en: 'Keep only the best K scores. The top of the min-heap is then the Kth highest. `EnqueueDequeue` adds and removes in one step. **O(n log k)** time, **O(k)** space.',
        gu: 'ફક્ત સૌથી સારા K scores રાખો. ત્યારે min-heap નો top એ Kth સૌથી વધુ score છે. `EnqueueDequeue` એક જ પગલામાં ઉમેરે અને કાઢે છે. **O(n log k)** time, **O(k)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] scores = { 61, 93, 47, 88, 72, 99, 55, 80 };
int k = 3;
var best = new PriorityQueue<int, int>();

foreach (var score in scores)
{
    if (best.Count < k)
    {
        best.Enqueue(score, score);
    }
    else
    {
        best.EnqueueDequeue(score, score);
    }
}

Console.WriteLine($"Third highest: {best.Peek()}");`,
      output: `Third highest: 88`,
    },
    { type: 'h', text: { en: 'Example 2: Most frequent search words', gu: 'ઉદાહરણ 2: સૌથી વધુ શોધાયેલા words' } },
    {
      type: 'p',
      text: {
        en: 'First count with a `Dictionary`, then keep the K biggest counts. With `u` different words this is **O(n + u log k)** time and **O(u)** space.',
        gu: 'પહેલાં `Dictionary` થી ગણો, પછી સૌથી મોટી K ગણતરી રાખો. `u` જુદા words હોય તો **O(n + u log k)** time અને **O(u)** space.',
      },
    },
    {
      type: 'code',
      code: `string searches = "phone bag phone shoes phone bag watch bag phone shoes";
var counts = new Dictionary<string, int>();

foreach (var word in searches.Split(' '))
{
    counts[word] = counts.GetValueOrDefault(word) + 1;
}

var top = new PriorityQueue<string, int>();

foreach (var (word, count) in counts)
{
    top.Enqueue(word, count);

    if (top.Count > 2)
    {
        top.Dequeue();
    }
}

var result = new Stack<string>();
while (top.TryDequeue(out var word, out var count))
{
    result.Push($"{word} ({count})");
}

Console.WriteLine(string.Join(", ", result));`,
      output: `phone (4), bag (3)`,
    },
    { type: 'h', text: { en: 'Example 3: K nearest delivery riders', gu: 'ઉદાહરણ 3: K સૌથી નજીકના delivery riders' } },
    {
      type: 'p',
      text: {
        en: 'For the K **smallest** distances we need a max-heap, so the farthest rider kept is on top. We compare squared distances and skip the square root. **O(n log k)** time, **O(k)** space.',
        gu: 'K **સૌથી નાના** અંતર માટે max-heap જોઈએ, જેથી રાખેલામાંથી સૌથી દૂરનો rider top પર રહે. અંતરના વર્ગ સરખાવીએ અને square root છોડી દઈએ. **O(n log k)** time, **O(k)** space.',
      },
    },
    {
      type: 'code',
      code: `var riders = new (string Name, int X, int Y)[]
{
    ("Amit", 5, 4), ("Bina", 1, 2), ("Chirag", -2, 0), ("Dev", 7, -3), ("Esha", 0, 3),
};

var nearest = new PriorityQueue<string, int>();

foreach (var (name, x, y) in riders)
{
    int distance = x * x + y * y;
    nearest.Enqueue(name, -distance);

    if (nearest.Count > 3)
    {
        nearest.Dequeue();
    }
}

var list = new Stack<string>();
while (nearest.TryDequeue(out var name, out var priority))
{
    list.Push($"{name} ({-priority})");
}

Console.WriteLine(string.Join(", ", list));`,
      output: `Chirag (4), Bina (5), Esha (9)`,
    },
    { type: 'h', text: { en: 'Example 4: Quickselect', gu: 'ઉદાહરણ 4: Quickselect' } },
    {
      type: 'p',
      text: {
        en: 'Split the array around a **pivot**: bigger values go left. The pivot lands in its final position. Continue only on the side that holds position K. Average **O(n)** time, worst case O(n²), **O(1)** space.',
        gu: '**Pivot** ની આસપાસ array વહેંચો: મોટી values ડાબે જાય. Pivot તેના અંતિમ સ્થાને બેસે છે. ફક્ત K સ્થાનવાળી બાજુ પર આગળ વધો. સરેરાશ **O(n)** time, સૌથી ખરાબ O(n²), **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] sales = { 450, 1200, 90, 3000, 700, 2500, 60, 1800 };
int k = 4;

int left = 0;
int right = sales.Length - 1;

while (true)
{
    int mid = left + (right - left) / 2;
    (sales[mid], sales[right]) = (sales[right], sales[mid]);

    int store = left;
    for (int i = left; i < right; i++)
    {
        if (sales[i] > sales[right])
        {
            (sales[i], sales[store]) = (sales[store], sales[i]);
            store++;
        }
    }

    (sales[store], sales[right]) = (sales[right], sales[store]);

    if (store == k - 1)
    {
        break;
    }

    if (store < k - 1)
    {
        left = store + 1;
    }
    else
    {
        right = store - 1;
    }
}

Console.WriteLine($"4th largest: {sales[k - 1]}");
Console.WriteLine($"Top 4 (any order): {string.Join(", ", sales.Take(k).Order())}");`,
      output: `4th largest: 1200
Top 4 (any order): 1200, 1800, 2500, 3000`,
    },
    { type: 'h', text: { en: 'Example 5: A live game leaderboard', gu: 'ઉદાહરણ 5: Live game leaderboard' } },
    {
      type: 'p',
      text: {
        en: 'Scores **change** all the time, and a heap cannot update an item in the middle. A `SortedSet` can remove the old entry and add the new one in **O(log n)**. Reading the top K costs O(k + log n).',
        gu: 'Scores સતત **બદલાય** છે, અને heap વચ્ચેની item update કરી શકતું નથી. `SortedSet` જૂની entry કાઢીને નવી **O(log n)** માં ઉમેરી શકે છે. Top K વાંચવામાં O(k + log n) લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `var scores = new Dictionary<string, int>();
var board = new SortedSet<(int Rank, string Name)>();

Add("Asha", 50);
Add("Ravi", 70);
Add("Meera", 65);
Add("Kiran", 40);
Show();

Add("Kiran", 45);
Add("Asha", 30);
Show();

void Add(string name, int points)
{
    int old = scores.GetValueOrDefault(name);
    board.Remove((-old, name));
    scores[name] = old + points;
    board.Add((-scores[name], name));
}

void Show()
{
    Console.WriteLine(string.Join(", ", board.Take(3).Select(p => $"{p.Name} {-p.Rank}")));
}`,
      output: `Ravi 70, Meera 65, Asha 50
Kiran 85, Asha 80, Ravi 70`,
    },
    {
      type: 'tip',
      text: {
        en: 'In a database, `ORDER BY ... ` with `TOP` or `LIMIT` already solves top K. Do not load every row into C# to do it.',
        gu: 'Database માં `ORDER BY` સાથે `TOP` કે `LIMIT` થી top K થઈ જાય છે. તેના માટે બધી rows C# માં load ન કરો.',
      },
    },
  ],
  questions: [],
};
