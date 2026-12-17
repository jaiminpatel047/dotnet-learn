import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-sliding-window',
  title: { en: 'Sliding Window', gu: 'Sliding Window' },
  summary: {
    en: 'Answer questions about a continuous part of the data without recalculating it from the start.',
    gu: 'Data ના સળંગ ભાગ વિશેના સવાલના જવાબ શરૂઆતથી ફરી ગણ્યા વગર મેળવો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **window** is a continuous part of an array or string, from a `left` index to a `right` index. We **slide** it: new items enter from the right and old items leave from the left.',
        gu: '**Window** એટલે array કે string નો સળંગ ભાગ, `left` index થી `right` index સુધી. આપણે તેને **સરકાવીએ** છીએ: જમણેથી નવી items આવે છે અને ડાબેથી જૂની નીકળે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Adding up every group of `k` items again and again costs O(n × k). If we add the new item and subtract the old one, the whole job is **O(n)**.',
        gu: 'દર વખતે `k` items નો સરવાળો ફરી કરવામાં O(n × k) લાગે છે. નવી item ઉમેરીએ અને જૂની બાદ કરીએ તો આખું કામ **O(n)** માં થાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Looking out of a moving train window, a new tree appears at one side as an old one disappears at the other. The view in between stays.',
        gu: 'ચાલતી train ની બારીમાંથી એક બાજુ નવું ઝાડ દેખાય છે અને બીજી બાજુ જૂનું ગાયબ થાય છે. વચ્ચેનું દૃશ્ય એવું જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Two kinds of window', gu: 'Window ના બે પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'How it works', gu: 'કેવી રીતે ચાલે' },
        { en: 'Example question', gu: 'સવાલનું ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'Fixed size', gu: 'નક્કી size' }, { en: 'Add one, remove one', gu: 'એક ઉમેરો, એક કાઢો' }, { en: 'Best total of 3 days', gu: '3 દિવસનો સૌથી સારો સરવાળો' }],
        [{ en: 'Variable size', gu: 'બદલાતું size' }, { en: 'Grow from the right, shrink from the left when a rule breaks or is met', gu: 'જમણેથી વધારો, નિયમ તૂટે કે પૂરો થાય ત્યારે ડાબેથી ઘટાડો' }, { en: 'Longest text without repeats', gu: 'દોહરાવ વગરનો સૌથી લાંબો ભાગ' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Look for words like "continuous", "in a row", "substring" or "last N seconds".', gu: '"સળંગ", "લાગલગાટ", "substring" કે "છેલ્લી N seconds" જેવા શબ્દો શોધો.' },
        { en: 'The window size is `right - left + 1`. Forgetting `+ 1` is a very common mistake.', gu: 'Window નું size `right - left + 1` છે. `+ 1` ભૂલી જવું ખૂબ સામાન્ય ભૂલ છે.' },
        { en: 'Shrinking until a sum is small enough does not work with negative numbers.', gu: 'સરવાળા પ્રમાણે window ઘટાડવાની રીત negative સંખ્યાઓ સાથે કામ કરતી નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Best 3 days in a row', gu: 'ઉદાહરણ 1: સળંગ સૌથી સારા 3 દિવસ' } },
    {
      type: 'p',
      text: {
        en: 'Build the first window, then slide it one day at a time. **O(n)** time, **O(1)** space.',
        gu: 'પહેલી window બનાવો, પછી તેને એક-એક દિવસ સરકાવો. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] sales = { 4, 2, 7, 1, 8, 3 };
int k = 3;

int window = 0;
for (int i = 0; i < k; i++)
{
    window += sales[i];
}

int best = window;

for (int right = k; right < sales.Length; right++)
{
    window += sales[right] - sales[right - k];
    best = Math.Max(best, window);
}

Console.WriteLine($"Best {k} days: {best}");`,
      output: `Best 3 days: 16`,
    },
    { type: 'h', text: { en: 'Example 2: Moving average', gu: 'ઉદાહરણ 2: Moving average' } },
    {
      type: 'p',
      text: {
        en: 'A `Queue` holds the last 3 readings. Each reading costs **O(1)**, and space is **O(k)**.',
        gu: '`Queue` છેલ્લા 3 readings રાખે છે. દરેક reading **O(1)** માં થાય છે, અને space **O(k)** છે.',
      },
    },
    {
      type: 'code',
      code: `int[] temperatures = { 30, 33, 36, 39, 42 };
var window = new Queue<int>();
int sum = 0;

foreach (int temperature in temperatures)
{
    window.Enqueue(temperature);
    sum += temperature;

    if (window.Count > 3)
    {
        sum -= window.Dequeue();
    }

    if (window.Count == 3)
    {
        Console.WriteLine($"Average of last 3: {sum / 3}");
    }
}`,
      output: `Average of last 3: 33
Average of last 3: 36
Average of last 3: 39`,
    },
    { type: 'h', text: { en: 'Example 3: Longest part without a repeated letter', gu: 'ઉદાહરણ 3: અક્ષર દોહરાયા વગરનો સૌથી લાંબો ભાગ' } },
    {
      type: 'p',
      text: {
        en: 'When a letter repeats inside the window, move `left` just past its old position. **O(n)** time, and space depends on the number of different letters.',
        gu: 'Window ની અંદર અક્ષર દોહરાય ત્યારે `left` ને તેના જૂના સ્થાનની તરત પછી લઈ જાઓ. **O(n)** time, અને space અલગ-અલગ અક્ષરોની સંખ્યા પર આધાર રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `string text = "abcabdefab";
var lastSeen = new Dictionary<char, int>();

int left = 0;
int bestStart = 0;
int bestLength = 0;

for (int right = 0; right < text.Length; right++)
{
    if (lastSeen.TryGetValue(text[right], out int old) && old >= left)
    {
        left = old + 1;
    }

    lastSeen[text[right]] = right;

    if (right - left + 1 > bestLength)
    {
        bestLength = right - left + 1;
        bestStart = left;
    }
}

Console.WriteLine(text.Substring(bestStart, bestLength));
Console.WriteLine(bestLength);`,
      output: `cabdef
6`,
    },
    { type: 'h', text: { en: 'Example 4: Fewest days to reach a target', gu: 'ઉદાહરણ 4: લક્ષ્ય માટે સૌથી ઓછા દિવસ' } },
    {
      type: 'p',
      text: {
        en: 'Grow the window until the total reaches 15, then shrink it while it still does. Each item enters and leaves at most once, so time is **O(n)** even with a loop inside a loop.',
        gu: 'કુલ 15 થાય ત્યાં સુધી window વધારો, પછી કુલ 15 કે વધુ રહે ત્યાં સુધી ઘટાડો. દરેક item વધુમાં વધુ એક વાર આવે અને એક વાર નીકળે, એટલે loop ની અંદર loop હોવા છતાં time **O(n)** છે.',
      },
    },
    {
      type: 'code',
      code: `int[] savings = { 2, 3, 1, 6, 4, 9, 7 };
int target = 15;

int left = 0;
int sum = 0;
int shortest = int.MaxValue;

for (int right = 0; right < savings.Length; right++)
{
    sum += savings[right];

    while (sum >= target)
    {
        shortest = Math.Min(shortest, right - left + 1);
        sum -= savings[left];
        left++;
    }
}

Console.WriteLine(shortest == int.MaxValue ? "Not possible" : $"Fewest days: {shortest}");`,
      output: `Fewest days: 2`,
    },
    { type: 'h', text: { en: 'Example 5: A simple rate limiter', gu: 'ઉદાહરણ 5: સાદું rate limiter' } },
    {
      type: 'p',
      text: {
        en: 'An API allows at most 3 requests in any 10 seconds. We keep the times of accepted requests and drop the ones that left the window. Each time is added and removed once, so the average cost per request is **O(1)**.',
        gu: 'એક API કોઈ પણ 10 seconds માં વધુમાં વધુ 3 requests સ્વીકારે છે. સ્વીકારેલી requests ના સમય રાખીએ અને window બહાર ગયેલા કાઢી નાખીએ. દરેક સમય એક વાર ઉમેરાય અને એક વાર નીકળે, એટલે request દીઠ સરેરાશ ખર્ચ **O(1)** છે.',
      },
    },
    {
      type: 'code',
      code: `int[] requestSeconds = { 1, 3, 4, 8, 11, 12, 15 };
int limit = 3;
int windowSeconds = 10;

var accepted = new Queue<int>();

foreach (int now in requestSeconds)
{
    while (accepted.Count > 0 && now - accepted.Peek() >= windowSeconds)
    {
        accepted.Dequeue();
    }

    if (accepted.Count < limit)
    {
        accepted.Enqueue(now);
        Console.WriteLine($"{now}s allowed");
    }
    else
    {
        Console.WriteLine($"{now}s blocked");
    }
}`,
      output: `1s allowed
3s allowed
4s allowed
8s blocked
11s allowed
12s blocked
15s allowed`,
    },
    {
      type: 'tip',
      text: {
        en: 'Write down two things first: what enters the window, and what makes something leave it.',
        gu: 'પહેલાં બે વાત લખી લો: window માં શું આવે છે, અને શું થાય ત્યારે કંઈક બહાર જાય છે.',
      },
    },
  ],
  questions: [],
};
