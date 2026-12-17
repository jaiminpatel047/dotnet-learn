import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-two-pointers',
  title: { en: 'Two Pointers', gu: 'Two Pointers' },
  summary: {
    en: 'Move two positions through the data smartly and replace a slow double loop with one pass.',
    gu: 'Data પર બે સ્થાનને સમજદારીથી ખસેડો અને ધીમી double loop ની જગ્યાએ એક જ ફેરો કરો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'In the **two pointers** technique we keep two indexes in an array or string and move them by a clear rule. A "pointer" here is just an `int` variable holding a position.',
        gu: '**Two pointers** રીતમાં આપણે array કે string માં બે index રાખીએ છીએ અને તેમને એક સ્પષ્ટ નિયમ પ્રમાણે ખસેડીએ છીએ. અહીં "pointer" એટલે સ્થાન રાખતું એક સાદું `int` variable.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Checking every pair takes O(n²). With two pointers each index only moves forward or inward, so the total is **O(n)**, often with **O(1)** extra space.',
        gu: 'દરેક જોડી ચકાસવામાં O(n²) લાગે છે. Two pointers માં દરેક index ફક્ત આગળ કે અંદર તરફ ખસે છે, એટલે કુલ **O(n)**, અને ઘણી વાર વધારાની space **O(1)**.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Two people check a long queue, one from the front and one from the back. They walk towards each other and stop when they meet. Nobody is checked twice.',
        gu: 'લાંબી લાઇન બે જણ તપાસે છે, એક આગળથી અને એક પાછળથી. બંને એકબીજા તરફ ચાલે છે અને મળે ત્યારે અટકે છે. કોઈ બે વાર તપાસાતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Common patterns', gu: 'સામાન્ય રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Pattern', gu: 'Pattern' },
        { en: 'How they move', gu: 'કેવી રીતે ખસે' },
        { en: 'Used for', gu: 'ક્યાં વપરાય' },
      ],
      rows: [
        [{ en: 'Opposite ends', gu: 'સામસામે છેડેથી' }, { en: 'Towards each other', gu: 'એકબીજા તરફ' }, { en: 'Palindrome, pair sum', gu: 'Palindrome, pair sum' }],
        [{ en: 'Slow and fast', gu: 'ધીમો અને ઝડપી' }, { en: 'Same direction', gu: 'એક જ દિશામાં' }, { en: 'Removing items in place', gu: 'એ જ array માંથી items કાઢવા' }],
        [{ en: 'One on each list', gu: 'દરેક list પર એક' }, { en: 'The smaller one moves', gu: 'નાનો હોય તે આગળ વધે' }, { en: 'Merging sorted lists', gu: 'Sorted lists જોડવી' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Think of it when the data is **sorted**, or when you compare items from both ends.', gu: 'Data **sorted** હોય, અથવા બંને છેડેથી સરખાવવાનું હોય ત્યારે આ રીત વિચારો.' },
        { en: 'Using the pair-sum method on unsorted data gives wrong answers. Sort first, which costs O(n log n).', gu: 'Sort ન કરેલા data પર pair-sum રીત ખોટા જવાબ આપે છે. પહેલાં sort કરો, જેમાં O(n log n) લાગે છે.' },
        { en: 'Forgetting to move a pointer in one branch causes an infinite loop.', gu: 'કોઈ એક શાખામાં pointer ખસેડવાનું ભૂલી જવાથી infinite loop થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Check a palindrome', gu: 'ઉદાહરણ 1: Palindrome ચકાસો' } },
    {
      type: 'p',
      text: {
        en: 'A palindrome reads the same both ways. Compare the two ends and move inward: **O(n)** time, **O(1)** space.',
        gu: 'Palindrome બંને બાજુથી સરખું વંચાય છે. બંને છેડા સરખાવો અને અંદર વધો: **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(IsPalindrome("madam"));
Console.WriteLine(IsPalindrome("level"));
Console.WriteLine(IsPalindrome("hello"));

bool IsPalindrome(string text)
{
    int left = 0;
    int right = text.Length - 1;

    while (left < right)
    {
        if (text[left] != text[right])
        {
            return false;
        }

        left++;
        right--;
    }

    return true;
}`,
      output: `True
True
False`,
    },
    { type: 'h', text: { en: 'Example 2: Pair with a given sum', gu: 'ઉદાહરણ 2: આપેલા સરવાળાવાળી જોડી' } },
    {
      type: 'p',
      text: {
        en: 'The array is sorted. If the sum is too small, move `left` to get a bigger number. If it is too big, move `right`. **O(n)** time, **O(1)** space.',
        gu: 'Array sorted છે. સરવાળો નાનો હોય તો મોટી સંખ્યા માટે `left` ખસેડો. મોટો હોય તો `right` ખસેડો. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] numbers = { 2, 5, 8, 12, 16, 20 };
int target = 24;

int left = 0;
int right = numbers.Length - 1;

while (left < right)
{
    int sum = numbers[left] + numbers[right];
    Console.WriteLine($"{numbers[left]} + {numbers[right]} = {sum}");

    if (sum == target)
    {
        break;
    }

    if (sum < target)
    {
        left++;
    }
    else
    {
        right--;
    }
}`,
      output: `2 + 20 = 22
5 + 20 = 25
5 + 16 = 21
8 + 16 = 24`,
    },
    { type: 'h', text: { en: 'Example 3: Remove duplicates in place', gu: 'ઉદાહરણ 3: એ જ array માંથી duplicates કાઢો' } },
    {
      type: 'p',
      text: {
        en: '`fast` reads every item. `slow` marks where the next new value should be written. **O(n)** time, **O(1)** space.',
        gu: '`fast` દરેક item વાંચે છે. `slow` બતાવે છે કે આગળની નવી value ક્યાં લખવી. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] ids = { 1, 1, 2, 3, 3, 3, 4 };

int slow = 1;

for (int fast = 1; fast < ids.Length; fast++)
{
    if (ids[fast] != ids[slow - 1])
    {
        ids[slow] = ids[fast];
        slow++;
    }
}

Console.WriteLine($"Unique count: {slow}");
Console.WriteLine(string.Join(", ", ids.Take(slow)));`,
      output: `Unique count: 4
1, 2, 3, 4`,
    },
    { type: 'h', text: { en: 'Example 4: Merge two sorted lists', gu: 'ઉદાહરણ 4: બે sorted lists જોડો' } },
    {
      type: 'p',
      text: {
        en: 'Keep one pointer on each list and always take the smaller value. Time and space are **O(n + m)**.',
        gu: 'દરેક list પર એક pointer રાખો અને હંમેશા નાની value લો. Time અને space **O(n + m)** છે.',
      },
    },
    {
      type: 'code',
      code: `int[] morning = { 9, 11, 14 };
int[] evening = { 10, 12, 17, 19 };

var merged = new List<int>();
int i = 0;
int j = 0;

while (i < morning.Length && j < evening.Length)
{
    if (morning[i] <= evening[j])
    {
        merged.Add(morning[i++]);
    }
    else
    {
        merged.Add(evening[j++]);
    }
}

while (i < morning.Length)
{
    merged.Add(morning[i++]);
}

while (j < evening.Length)
{
    merged.Add(evening[j++]);
}

Console.WriteLine(string.Join(" ", merged));`,
      output: `9 10 11 12 14 17 19`,
    },
    { type: 'h', text: { en: 'Example 5: The biggest water tank', gu: 'ઉદાહરણ 5: સૌથી મોટી પાણીની ટાંકી' } },
    {
      type: 'p',
      text: {
        en: 'Pick two walls that hold the most water. The shorter wall limits the water, so we move the shorter one and hope for a taller wall. **O(n)** time, **O(1)** space.',
        gu: 'સૌથી વધુ પાણી રાખે તેવી બે દીવાલ પસંદ કરો. નીચી દીવાલ પાણીની મર્યાદા નક્કી કરે છે, એટલે ઊંચી દીવાલની આશામાં નીચી બાજુનો pointer ખસેડીએ છીએ. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] walls = { 3, 7, 2, 5, 4, 8, 1 };

int left = 0;
int right = walls.Length - 1;
int best = 0;
string pair = "";

while (left < right)
{
    int height = Math.Min(walls[left], walls[right]);
    int area = height * (right - left);

    if (area > best)
    {
        best = area;
        pair = $"walls {left} and {right}";
    }

    if (walls[left] < walls[right])
    {
        left++;
    }
    else
    {
        right--;
    }
}

Console.WriteLine($"Most water: {best} using {pair}");`,
      output: `Most water: 28 using walls 1 and 5`,
    },
    {
      type: 'tip',
      text: {
        en: 'Before coding, say the rule in one sentence: "when this happens, move that pointer".',
        gu: 'Code લખતા પહેલાં નિયમ એક વાક્યમાં બોલો: "આવું થાય ત્યારે તે pointer ખસેડો".',
      },
    },
  ],
  questions: [],
};
