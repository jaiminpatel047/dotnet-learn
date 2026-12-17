import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-k-way-merge',
  title: { en: 'K-way Merge', gu: 'K-way Merge' },
  summary: {
    en: 'Combine many sorted lists by always taking the smallest front item, usually with a heap.',
    gu: 'સામાન્ય રીતે heap વાપરીને, હંમેશા સૌથી નાની આગળની item લઈને ઘણી sorted lists જોડો.',
  },
  difficulty: 'Hard',
  minutes: 19,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**K-way merge** combines **K** lists that are each already sorted into one sorted result. Only the first unused item of each list can be the next answer.',
        gu: '**K-way merge** પહેલેથી sorted એવી **K** lists ને એક sorted પરિણામમાં જોડે છે. દરેક list ની ફક્ત પહેલી ન વપરાયેલી item જ આગળનો જવાબ બની શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Joining all lists and sorting again costs **O(n log n)** and throws away the order you already have. A heap of K front items costs **O(n log k)**. It can also stop early and can work with data too big for memory.',
        gu: 'બધી lists જોડીને ફરી sort કરવામાં **O(n log n)** લાગે છે અને હાજર ક્રમ વેડફાય છે. K આગળની items નું heap **O(n log k)** લે છે. તે વહેલું અટકી શકે છે અને memory માં ન સમાય તેવા data પર પણ ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Four queues of students stand by height, and you want one line. You look only at the front child of each queue, take the shortest, and that queue moves forward by one.',
        gu: 'ઊંચાઈ પ્રમાણે ઊભેલી વિદ્યાર્થીઓની ચાર લાઇન છે અને તમારે એક લાઇન બનાવવી છે. દરેક લાઇનના ફક્ત આગળના બાળકને જુઓ, સૌથી નીચાને લો, અને તે લાઇન એક પગલું આગળ વધે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Put the first item of every list into a min-heap, remembering which list and position it came from.', gu: 'દરેક list ની પહેલી item min-heap માં મૂકો અને તે કઈ list અને કયા સ્થાનેથી આવી તે યાદ રાખો.' },
        { en: 'Take the smallest and add it to the result.', gu: 'સૌથી નાની item લો અને પરિણામમાં ઉમેરો.' },
        { en: 'Push the next item from the **same list**.', gu: '**એ જ list** ની આગળની item push કરો.' },
        { en: 'Repeat until the heap is empty, or until you have enough.', gu: 'Heap ખાલી થાય, અથવા પૂરતી items મળે ત્યાં સુધી ફરી કરો.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for results from several servers, sorted files, or a matrix with sorted rows.', gu: 'ઘણા servers નાં પરિણામ, sorted files કે sorted rows વાળા matrix માટે વાપરો.' },
        { en: 'Every input **must** be sorted the same way. One unsorted list breaks the result silently.', gu: 'દરેક input એક જ રીતે sorted **હોવો જ** જોઈએ. એક unsorted list ચૂપચાપ પરિણામ બગાડે છે.' },
        { en: 'Forgetting empty lists causes an index error on the first push.', gu: 'ખાલી list ભૂલી જવાથી પહેલા push પર જ index error આવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Without a heap', gu: 'ઉદાહરણ 1: Heap વગર' } },
    {
      type: 'p',
      text: {
        en: 'Look at every front and pick the smallest. It is easy to understand and fine for a small K. **O(n × k)** time, **O(k)** extra space.',
        gu: 'દરેક આગળની item જુઓ અને સૌથી નાની પસંદ કરો. સમજવામાં સહેલું અને નાના K માટે પૂરતું. **O(n × k)** time, **O(k)** વધારાની space.',
      },
    },
    {
      type: 'code',
      code: `int[][] lists = { new[] { 2, 9, 15 }, new[] { 4, 5, 20 }, new[] { 1, 11 } };
var front = new int[lists.Length];
var result = new List<int>();

while (true)
{
    int pick = -1;

    for (int i = 0; i < lists.Length; i++)
    {
        if (front[i] < lists[i].Length && (pick == -1 || lists[i][front[i]] < lists[pick][front[pick]]))
        {
            pick = i;
        }
    }

    if (pick == -1)
    {
        break;
    }

    result.Add(lists[pick][front[pick]++]);
}

Console.WriteLine(string.Join(" ", result));`,
      output: `1 2 4 5 9 11 15 20`,
    },
    { type: 'h', text: { en: 'Example 2: Merge in pairs', gu: 'ઉદાહરણ 2: જોડીમાં merge કરો' } },
    {
      type: 'p',
      text: {
        en: 'Merge list 1 with 2, list 3 with 4, and so on. Each round halves the number of lists. **O(n log k)** time, **O(n)** space, and no heap.',
        gu: 'List 1 ને 2 સાથે, 3 ને 4 સાથે, એમ merge કરો. દરેક round માં lists અડધી થાય છે. **O(n log k)** time, **O(n)** space, અને heap વગર.',
      },
    },
    {
      type: 'code',
      code: `var lists = new List<List<int>>
{
    new() { 3, 8 }, new() { 1, 12 }, new() { 6, 7 }, new() { 2, 10 }, new() { 5 },
};

int round = 1;

while (lists.Count > 1)
{
    var next = new List<List<int>>();

    for (int i = 0; i < lists.Count; i += 2)
    {
        next.Add(i + 1 < lists.Count ? Merge(lists[i], lists[i + 1]) : lists[i]);
    }

    lists = next;
    Console.WriteLine($"Round {round++}: {lists.Count} lists");
}

Console.WriteLine(string.Join(" ", lists[0]));

List<int> Merge(List<int> a, List<int> b)
{
    var merged = new List<int>();
    int i = 0, j = 0;

    while (i < a.Count || j < b.Count)
    {
        bool takeA = j == b.Count || (i < a.Count && a[i] <= b[j]);
        merged.Add(takeA ? a[i++] : b[j++]);
    }

    return merged;
}`,
      output: `Round 1: 3 lists
Round 2: 2 lists
Round 3: 1 lists
1 2 3 5 6 7 8 10 12`,
    },
    { type: 'h', text: { en: 'Example 3: Kth smallest in a sorted matrix', gu: 'ઉદાહરણ 3: Sorted matrix માં Kth સૌથી નાની' } },
    {
      type: 'p',
      text: {
        en: 'Each row is a sorted list. Take items from the heap only K times and stop. **O((r + k) log r)** time for `r` rows, **O(r)** space.',
        gu: 'દરેક row એક sorted list છે. Heap માંથી ફક્ત K વાર item લો અને અટકો. `r` rows માટે **O((r + k) log r)** time, **O(r)** space.',
      },
    },
    {
      type: 'code',
      code: `int[][] matrix =
{
    new[] { 10, 20, 30 },
    new[] { 12, 25, 35 },
    new[] { 18, 28, 40 },
};

int k = 5;
var heap = new PriorityQueue<(int Row, int Col), int>();

for (int r = 0; r < matrix.Length; r++)
{
    heap.Enqueue((r, 0), matrix[r][0]);
}

for (int taken = 1; taken < k; taken++)
{
    var (row, col) = heap.Dequeue();

    if (col + 1 < matrix[row].Length)
    {
        heap.Enqueue((row, col + 1), matrix[row][col + 1]);
    }
}

var (lastRow, lastCol) = heap.Peek();
Console.WriteLine($"5th smallest: {matrix[lastRow][lastCol]}");`,
      output: `5th smallest: 25`,
    },
    { type: 'h', text: { en: 'Example 4: Smallest range touching every list', gu: 'ઉદાહરણ 4: દરેક list ને સ્પર્શતી સૌથી નાની range' } },
    {
      type: 'p',
      text: {
        en: 'Three shops list the days they can deliver. Find the shortest window that includes one day from each. The heap gives the smallest front, and we track the largest front. **O(n log k)** time, **O(k)** space.',
        gu: 'ત્રણ દુકાનો delivery ના દિવસ આપે છે. દરેકનો એક દિવસ આવે તેવો સૌથી ટૂંકો ગાળો શોધો. Heap સૌથી નાની આગળની item આપે છે, અને સૌથી મોટી આપણે નોંધીએ છીએ. **O(n log k)** time, **O(k)** space.',
      },
    },
    {
      type: 'code',
      code: `int[][] days = { new[] { 1, 9, 20 }, new[] { 6, 12, 22 }, new[] { 11, 14, 30 } };
var heap = new PriorityQueue<(int Shop, int Index), int>();
int high = 0;

for (int s = 0; s < days.Length; s++)
{
    heap.Enqueue((s, 0), days[s][0]);
    high = Math.Max(high, days[s][0]);
}

int bestLow = 0;
int bestHigh = int.MaxValue;

while (true)
{
    var (shop, index) = heap.Dequeue();
    int low = days[shop][index];

    if (high - low < bestHigh - bestLow)
    {
        (bestLow, bestHigh) = (low, high);
    }

    if (index + 1 == days[shop].Length)
    {
        break;
    }

    heap.Enqueue((shop, index + 1), days[shop][index + 1]);
    high = Math.Max(high, days[shop][index + 1]);
}

Console.WriteLine($"Best window: day {bestLow} to day {bestHigh}");`,
      output: `Best window: day 9 to day 12`,
    },
    { type: 'h', text: { en: 'Example 5: First page of a combined feed', gu: 'ઉદાહરણ 5: ભેગા feed નું પહેલું page' } },
    {
      type: 'p',
      text: {
        en: 'News, offers and alerts are each sorted newest first. With `IEnumerable` and `yield`, items are read only when needed, so showing 4 items does not read everything. Each item costs **O(log k)**, space **O(k)**.',
        gu: 'News, offers અને alerts દરેક નવાથી જૂના ક્રમમાં છે. `IEnumerable` અને `yield` થી item જરૂર પડે ત્યારે જ વંચાય છે, એટલે 4 items બતાવવા બધું વાંચવું પડતું નથી. દરેક item **O(log k)**, space **O(k)**.',
      },
    },
    {
      type: 'code',
      code: `var news = new[] { (Time: 1400, Text: "News: rain"), (Time: 900, Text: "News: budget") };
var offers = new[] { (Time: 1330, Text: "Offer: 10% off"), (Time: 1000, Text: "Offer: free ride") };
var alerts = new[] { (Time: 1415, Text: "Alert: login"), (Time: 1100, Text: "Alert: backup") };

foreach (var item in MergeFeeds(news, offers, alerts).Take(4))
{
    Console.WriteLine($"{item.Time} {item.Text}");
}

IEnumerable<(int Time, string Text)> MergeFeeds(params IEnumerable<(int Time, string Text)>[] feeds)
{
    var heap = new PriorityQueue<IEnumerator<(int Time, string Text)>, int>();

    foreach (var feed in feeds)
    {
        var reader = feed.GetEnumerator();

        if (reader.MoveNext())
        {
            heap.Enqueue(reader, -reader.Current.Time);
        }
    }

    while (heap.TryDequeue(out var reader, out _))
    {
        yield return reader.Current;

        if (reader.MoveNext())
        {
            heap.Enqueue(reader, -reader.Current.Time);
        }
    }
}`,
      output: `1415 Alert: login
1400 News: rain
1330 Offer: 10% off
1100 Alert: backup`,
    },
    {
      type: 'tip',
      text: {
        en: 'The heap never holds more than one item per list. If it grows bigger, check your push step.',
        gu: 'Heap માં દરેક list ની એકથી વધુ item ક્યારેય હોતી નથી. તે મોટું થાય તો push વાળું પગલું ચકાસો.',
      },
    },
  ],
  questions: [],
};
