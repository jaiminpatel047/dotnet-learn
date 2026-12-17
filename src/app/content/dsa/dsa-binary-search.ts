import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-binary-search',
  title: { en: 'Binary Search', gu: 'Binary Search' },
  summary: {
    en: 'Search sorted data by throwing away half of it at every step.',
    gu: 'Sorted data માં દરેક step પર અડધો ભાગ છોડીને શોધો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Binary search** looks at the middle item of sorted data. If the target is smaller, it continues in the left half, otherwise in the right half, until it finds the item or nothing is left.',
        gu: '**Binary search** sorted data ની વચ્ચેની item જુએ છે. Target નાનો હોય તો ડાબા અડધામાં, નહીં તો જમણા અડધામાં શોધ ચાલુ રાખે છે, જ્યાં સુધી item મળે કે કશું બાકી ન રહે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'In ten lakh sorted numbers, checking one by one may take ten lakh steps. Binary search needs at most 20, because its time is **O(log n)**.',
        gu: 'દસ લાખ sorted સંખ્યાઓમાં એક-એક કરીને તપાસતાં દસ લાખ steps લાગી શકે. Binary search ને વધુમાં વધુ 20 જોઈએ, કારણ કે તેનો time **O(log n)** છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'To find a word in a paper dictionary you open near the middle, see whether your word comes before or after, and repeat with that part only.',
        gu: 'કાગળની dictionary માં શબ્દ શોધવા તમે વચ્ચેથી ખોલો, જુઓ કે શબ્દ પહેલાં આવે કે પછી, અને ફક્ત તે ભાગમાં ફરી એ જ કરો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Keep `low` and `high`, the two ends of the part that may still hold the answer.', gu: '`low` અને `high` રાખો, એટલે જે ભાગમાં જવાબ હોઈ શકે તેના બે છેડા.' },
        { en: 'Take `mid = low + (high - low) / 2`. This form cannot overflow like `(low + high) / 2` can.', gu: '`mid = low + (high - low) / 2` લો. `(low + high) / 2` ની જેમ તેમાં overflow થતું નથી.' },
        { en: 'Move `low` to `mid + 1` or `high` to `mid - 1`.', gu: '`low` ને `mid + 1` પર અથવા `high` ને `mid - 1` પર લઈ જાઓ.' },
        { en: 'The loop version uses **O(1)** space.', gu: 'Loop વાળું version **O(1)** space વાપરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it on sorted data, or when answers go from "no, no, no" to "yes, yes, yes" in one direction.', gu: 'Sorted data પર વાપરો, અથવા જવાબ એક દિશામાં "ના, ના, ના" થી "હા, હા, હા" થતા હોય ત્યારે.' },
        { en: 'Searching unsorted data gives wrong results without any error.', gu: 'Sort ન કરેલા data માં શોધવાથી error વગર ખોટું પરિણામ મળે છે.' },
        { en: 'Writing `low = mid` or `high = mid` carelessly can make the loop run forever.', gu: 'ધ્યાન વગર `low = mid` કે `high = mid` લખવાથી loop કદી ન અટકે એવું બને.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The basic search', gu: 'ઉદાહરણ 1: મૂળ search' } },
    {
      type: 'p',
      text: {
        en: 'Watch how the range shrinks. **O(log n)** time, **O(1)** space.',
        gu: 'શોધનો વિસ્તાર કેવી રીતે નાનો થાય છે તે જુઓ. **O(log n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] numbers = { 3, 8, 12, 17, 23, 31, 44, 56, 70 };
int target = 44;

int low = 0;
int high = numbers.Length - 1;

while (low <= high)
{
    int mid = low + (high - low) / 2;
    Console.WriteLine($"low={low} high={high} mid={mid} value={numbers[mid]}");

    if (numbers[mid] == target)
    {
        Console.WriteLine($"Found at index {mid}");
        break;
    }

    if (numbers[mid] < target)
    {
        low = mid + 1;
    }
    else
    {
        high = mid - 1;
    }
}`,
      output: `low=0 high=8 mid=4 value=23
low=5 high=8 mid=6 value=44
Found at index 6`,
    },
    { type: 'h', text: { en: 'Example 2: Use the built-in method', gu: 'ઉદાહરણ 2: તૈયાર method વાપરો' } },
    {
      type: 'p',
      text: {
        en: '`Array.BinarySearch` returns the index, or a negative number if missing. The `~` operator turns that number into the place where the value should be inserted.',
        gu: '`Array.BinarySearch` index પાછો આપે છે, અથવા value ન હોય તો negative નંબર. `~` operator તે નંબરને value ઉમેરવાની સાચી જગ્યામાં ફેરવે છે.',
      },
    },
    {
      type: 'code',
      code: `int[] scores = { 10, 20, 30, 40, 50 };

Console.WriteLine(Array.BinarySearch(scores, 30));

int result = Array.BinarySearch(scores, 35);
Console.WriteLine(result < 0);
Console.WriteLine($"Insert at index {~result}");`,
      output: `2
True
Insert at index 3`,
    },
    { type: 'h', text: { en: 'Example 3: Count a repeated value', gu: 'ઉદાહરણ 3: દોહરાતી value ગણો' } },
    {
      type: 'p',
      text: {
        en: 'Find the first position that is `>= value`, then the first that is `>= value + 1`. The difference is the count, in **O(log n)**.',
        gu: 'પહેલું એવું સ્થાન શોધો જ્યાં `>= value` હોય, પછી પહેલું `>= value + 1` વાળું. બંનેનો તફાવત એ ગણતરી છે, અને તે **O(log n)** માં થાય છે.',
      },
    },
    {
      type: 'code',
      code: `int[] marks = { 35, 40, 40, 40, 55, 60, 60, 90 };

Console.WriteLine($"40 appears {LowerBound(41) - LowerBound(40)} times");
Console.WriteLine($"60 appears {LowerBound(61) - LowerBound(60)} times");
Console.WriteLine($"70 appears {LowerBound(71) - LowerBound(70)} times");

int LowerBound(int value)
{
    int low = 0;
    int high = marks.Length;

    while (low < high)
    {
        int mid = low + (high - low) / 2;

        if (marks[mid] < value)
        {
            low = mid + 1;
        }
        else
        {
            high = mid;
        }
    }

    return low;
}`,
      output: `40 appears 3 times
60 appears 2 times
70 appears 0 times`,
    },
    { type: 'h', text: { en: 'Example 4: Square root without Math.Sqrt', gu: 'ઉદાહરણ 4: Math.Sqrt વગર વર્ગમૂળ' } },
    {
      type: 'p',
      text: {
        en: 'There is no array here. We search the numbers from 0 to `n` for the largest one whose square is not more than `n`.',
        gu: 'અહીં કોઈ array નથી. 0 થી `n` સુધીની સંખ્યાઓમાં આપણે સૌથી મોટી એવી સંખ્યા શોધીએ છીએ જેનો વર્ગ `n` થી વધુ ન હોય.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(Root(49));
Console.WriteLine(Root(50));
Console.WriteLine(Root(1000000));

long Root(long n)
{
    long low = 0;
    long high = n;
    long answer = 0;

    while (low <= high)
    {
        long mid = low + (high - low) / 2;

        if (mid * mid <= n)
        {
            answer = mid;
            low = mid + 1;
        }
        else
        {
            high = mid - 1;
        }
    }

    return answer;
}`,
      output: `7
7
1000`,
    },
    { type: 'h', text: { en: 'Example 5: Smallest truck for the deadline', gu: 'ઉદાહરણ 5: સમયમર્યાદા માટે સૌથી નાનો truck' } },
    {
      type: 'p',
      text: {
        en: 'Parcels must go in order within 3 days. A bigger truck never needs more days, so we can binary search the capacity. Time is **O(n log S)**, where `S` is the total weight, and space is **O(1)**.',
        gu: 'Parcels ક્રમમાં જ 3 દિવસમાં મોકલવાના છે. મોટા truck ને કદી વધુ દિવસ ન લાગે, એટલે capacity પર binary search કરી શકાય. Time **O(n log S)** છે, જ્યાં `S` કુલ વજન છે, અને space **O(1)**.',
      },
    },
    {
      type: 'code',
      code: `int[] parcels = { 4, 8, 5, 3, 7, 6 };
int days = 3;

int low = parcels.Max();
int high = parcels.Sum();

while (low < high)
{
    int mid = low + (high - low) / 2;
    int needed = DaysNeeded(mid);
    Console.WriteLine($"capacity {mid} needs {needed} days");

    if (needed <= days)
    {
        high = mid;
    }
    else
    {
        low = mid + 1;
    }
}

Console.WriteLine($"Smallest capacity: {low}");

int DaysNeeded(int capacity)
{
    int used = 1;
    int load = 0;

    foreach (int parcel in parcels)
    {
        if (load + parcel > capacity)
        {
            used++;
            load = 0;
        }

        load += parcel;
    }

    return used;
}`,
      output: `capacity 20 needs 2 days
capacity 14 needs 3 days
capacity 11 needs 5 days
capacity 13 needs 3 days
capacity 12 needs 4 days
Smallest capacity: 13`,
    },
    {
      type: 'tip',
      text: {
        en: 'Test your search on an empty array, one item, the first item, the last item and a missing value.',
        gu: 'તમારી search ખાલી array, એક item, પહેલી item, છેલ્લી item અને ન હોય તેવી value પર ચકાસો.',
      },
    },
  ],
  questions: [],
};
