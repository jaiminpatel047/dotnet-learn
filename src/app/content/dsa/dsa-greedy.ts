import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-greedy',
  title: { en: 'Greedy', gu: 'Greedy Algorithms' },
  summary: { en: 'Take the best looking choice at each step, and know when that is safe.', gu: 'દરેક પગલે સૌથી સારો લાગતો વિકલ્પ લો, અને તે ક્યારે સલામત છે તે જાણો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **greedy** algorithm builds an answer step by step. At each step it takes what looks best **right now**, and never changes that decision later.',
        gu: '**Greedy** algorithm પગલે પગલે જવાબ બનાવે છે. દરેક પગલે તે **અત્યારે** સૌથી સારું લાગે તે લે છે, અને પછી નિર્ણય બદલતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Greedy code is short and fast. For some problems it gives the best answer without trying all choices. For others it gives a wrong answer, so you must check.',
        gu: 'Greedy કોડ ટૂંકો અને ઝડપી હોય છે. કેટલીક problems માં બધા વિકલ્પ અજમાવ્યા વગર સૌથી સારો જવાબ આપે છે. બીજી કેટલીકમાં ખોટો જવાબ આપે છે, એટલે તપાસવું પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A shopkeeper returning change gives the biggest note first, then the next biggest, until the amount is complete. With normal Indian notes this works well.',
        gu: 'છૂટા પૈસા પાછા આપતો દુકાનદાર પહેલાં સૌથી મોટી note આપે, પછી તેનાથી નાની, રકમ પૂરી થાય ત્યાં સુધી. સામાન્ય ભારતીય notes માં આ બરાબર ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Decide the **rule** for "best": smallest end time, highest value per kg, and so on.', gu: '"સૌથી સારું" નો **rule** નક્કી કરો: સૌથી વહેલો end time, kg દીઠ સૌથી વધુ value, વગેરે.' },
        { en: 'Usually **sort** by that rule, or use a priority queue.', gu: 'સામાન્ય રીતે તે rule પ્રમાણે **sort** કરો, અથવા priority queue વાપરો.' },
        { en: 'Go through the items once and take each one that still fits.', gu: 'Items પર એક વાર ફરો અને બેસતી હોય તે દરેક લો.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: '', gu: '' },
        { en: 'Greedy', gu: 'Greedy' },
        { en: 'Dynamic programming', gu: 'Dynamic programming' },
      ],
      rows: [
        [{ en: 'Choices', gu: 'વિકલ્પ' }, { en: 'Takes one, never goes back.', gu: 'એક લે છે, પાછું જતું નથી.' }, { en: 'Compares all useful choices.', gu: 'બધા ઉપયોગી વિકલ્પ સરખાવે છે.' }],
        [{ en: 'Speed', gu: 'ઝડપ' }, { en: 'Often O(n log n).', gu: 'ઘણી વાર O(n log n).' }, { en: 'Usually slower.', gu: 'સામાન્ય રીતે ધીમું.' }],
        [{ en: 'Always correct?', gu: 'હંમેશા સાચું?' }, { en: 'Only for some problems.', gu: 'ફક્ત કેટલીક problems માં.' }, { en: 'Yes, if the rule is right.', gu: 'હા, rule સાચો હોય તો.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Believing a rule works because it passed one test. Try small tricky inputs.', gu: 'એક test પાસ થયો એટલે rule સાચો માનવો. નાના અટપટા inputs અજમાવો.' },
        { en: 'Sorting by the wrong thing, for example start time instead of end time.', gu: 'ખોટી બાબત પ્રમાણે sort કરવું, જેમ કે end time ને બદલે start time.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Give change', gu: 'ઉદાહરણ 1: છૂટા પૈસા આપો' } },
    {
      type: 'p',
      text: {
        en: 'Take the biggest note as many times as possible, then move to the next. With `k` note types the time is O(k).',
        gu: 'સૌથી મોટી note શક્ય એટલી વાર લો, પછી આગળની પર જાઓ. `k` પ્રકારની notes માટે time O(k) છે.',
      },
    },
    {
      type: 'code',
      code: `int[] notes = { 500, 200, 100, 50, 20, 10 };
int change = 880;

foreach (var note in notes)
{
    int count = change / note;
    if (count == 0) continue;

    Console.WriteLine($"{note} x {count}");
    change -= note * count;
}`,
      output: `500 x 1
200 x 1
100 x 1
50 x 1
20 x 1
10 x 1`,
    },
    { type: 'h', text: { en: 'Example 2: When greedy fails', gu: 'ઉદાહરણ 2: Greedy ક્યારે નિષ્ફળ જાય' } },
    {
      type: 'p',
      text: {
        en: 'With coins 4, 3 and 1, greedy makes 6 with three coins. Two coins (3 + 3) are enough. Dynamic programming finds that.',
        gu: '4, 3 અને 1 ના સિક્કા સાથે greedy 6 માટે ત્રણ સિક્કા લે છે. બે સિક્કા (3 + 3) પૂરતા છે. Dynamic programming તે શોધે છે.',
      },
    },
    {
      type: 'code',
      code: `int[] coins = { 4, 3, 1 };
int amount = 6;

var greedy = new List<int>();
int left = amount;
foreach (var coin in coins)
{
    while (left >= coin)
    {
        greedy.Add(coin);
        left -= coin;
    }
}

var dp = new int[amount + 1];
for (int a = 1; a <= amount; a++)
{
    dp[a] = 1 + coins.Where(c => c <= a).Min(c => dp[a - c]);
}

Console.WriteLine($"Greedy: {greedy.Count} coins ({string.Join(" + ", greedy)})");
Console.WriteLine($"Best:   {dp[amount]} coins");`,
      output: `Greedy: 3 coins (4 + 1 + 1)
Best:   2 coins`,
    },
    { type: 'h', text: { en: 'Example 3: Most meetings in one room', gu: 'ઉદાહરણ 3: એક room માં વધુમાં વધુ meetings' } },
    {
      type: 'p',
      text: {
        en: 'Always pick the meeting that **ends first**, because it leaves the most free time. This rule is proven to be best. Sorting makes it O(n log n). Times are hours on a 24-hour clock.',
        gu: 'હંમેશા **સૌથી પહેલી પૂરી થતી** meeting પસંદ કરો, કારણ કે તે સૌથી વધુ સમય ખાલી રાખે છે. આ rule સૌથી સારો સાબિત થયેલો છે. Sorting ને લીધે O(n log n). સમય 24-hour clock ના કલાક છે.',
      },
    },
    {
      type: 'code',
      code: `var meetings = new (string Name, int Start, int End)[]
{
    ("Review", 9, 12), ("Standup", 9, 10), ("Demo", 10, 11),
    ("Training", 11, 14), ("Planning", 12, 13), ("Retro", 14, 15),
};

int freeFrom = 0;

foreach (var (name, start, end) in meetings.OrderBy(m => m.End))
{
    if (start < freeFrom) continue;

    Console.WriteLine($"{name} {start}-{end}");
    freeFrom = end;
}`,
      output: `Standup 9-10
Demo 10-11
Planning 12-13
Retro 14-15`,
    },
    { type: 'h', text: { en: 'Example 4: Fractional knapsack', gu: 'ઉદાહરણ 4: Fractional knapsack' } },
    {
      type: 'p',
      text: {
        en: 'Here you may take **part** of an item, like grain from a sack. Take the highest value per kg first. It is O(n log n). The same rule fails if items cannot be broken.',
        gu: 'અહીં તમે item નો **ભાગ** લઈ શકો, જેમ કે કોથળામાંથી અનાજ. Kg દીઠ સૌથી વધુ value વાળું પહેલાં લો. O(n log n). Item તોડી ન શકાય તો આ જ rule નિષ્ફળ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `var sacks = new (string Name, int Kg, int Value)[]
{
    ("Wheat", 30, 120), ("Cashew", 10, 60), ("Rice", 20, 100),
};

int space = 50;
double total = 0;

foreach (var sack in sacks.OrderByDescending(s => (double)s.Value / s.Kg))
{
    int take = Math.Min(space, sack.Kg);
    total += (double)sack.Value * take / sack.Kg;
    space -= take;

    Console.WriteLine($"{sack.Name}: {take} of {sack.Kg} kg");
    if (space == 0) break;
}

Console.WriteLine($"Total value: {total}");`,
      output: `Cashew: 10 of 10 kg
Rice: 20 of 20 kg
Wheat: 20 of 30 kg
Total value: 240`,
    },
    { type: 'h', text: { en: 'Example 5: How many counters are needed?', gu: 'ઉદાહરણ 5: કેટલા counters જોઈએ?' } },
    {
      type: 'p',
      text: {
        en: 'Customers have an arrival and a leaving time. Handle them by arrival. Reuse the counter that becomes free first, kept in a min-heap. Otherwise open a new one. O(n log n) time, O(n) space.',
        gu: 'Customers નો આવવા અને જવાનો સમય છે. તેમને આવવાના ક્રમમાં લો. સૌથી પહેલું ખાલી થતું counter ફરી વાપરો, જે min-heap માં રાખેલું છે. નહીંતર નવું ખોલો. O(n log n) time, O(n) space.',
      },
    },
    {
      type: 'code',
      code: `var visits = new (int From, int To)[] { (0, 30), (5, 10), (15, 20), (10, 25), (32, 40) };
var freeAt = new PriorityQueue<int, int>();
var busyUntil = new PriorityQueue<int, int>();
int counters = 0;

foreach (var (from, to) in visits.OrderBy(v => v.From))
{
    int counter;

    if (busyUntil.TryPeek(out _, out var earliest) && earliest <= from)
    {
        counter = busyUntil.Dequeue();
    }
    else
    {
        counter = ++counters;
    }

    busyUntil.Enqueue(counter, to);
    Console.WriteLine($"{from}-{to} -> counter {counter}");
}

Console.WriteLine($"Counters needed: {counters}");`,
      output: `0-30 -> counter 1
5-10 -> counter 2
10-25 -> counter 2
15-20 -> counter 3
32-40 -> counter 3
Counters needed: 3`,
    },
    {
      type: 'tip',
      text: {
        en: 'Before trusting a greedy rule, ask: "Can one early choice ever block a better total later?"',
        gu: 'Greedy rule પર ભરોસો કરતા પહેલાં પૂછો: "શું શરૂઆતનો કોઈ એક નિર્ણય પછી વધુ સારો કુલ જવાબ રોકી શકે?"',
      },
    },
  ],
  questions: [],
};
