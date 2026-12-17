import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-cyclic-sort',
  title: { en: 'Cyclic Sort', gu: 'Cyclic Sort' },
  summary: {
    en: 'When numbers belong to a known range, swap each one to its own index in linear time.',
    gu: 'સંખ્યાઓ જાણીતી range ની હોય ત્યારે દરેકને linear time માં તેના પોતાના index પર swap કરો.',
  },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Cyclic sort** works when the values are from a small known range, such as `1..n`. Then every value has a home: value `v` belongs at index `v - 1`. We keep swapping until each item is home.',
        gu: '**Cyclic sort** ત્યારે કામ કરે છે જ્યારે values નાની જાણીતી range, જેમ કે `1..n`, ની હોય. ત્યારે દરેક value નું એક ઘર હોય છે: value `v` નું સ્થાન index `v - 1` છે. દરેક item ઘરે પહોંચે ત્યાં સુધી swap કરતા રહીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Normal sorting costs O(n log n). A `HashSet` finds missing values in O(n) but needs O(n) memory. Cyclic sort uses **O(n)** time and **O(1)** extra space.',
        gu: 'સામાન્ય sorting માં O(n log n) લાગે છે. `HashSet` ખૂટતી values O(n) માં શોધે છે પણ O(n) memory લે છે. Cyclic sort **O(n)** time અને **O(1)** વધારાની space વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Students have roll numbers and the benches are numbered. Pick the student on bench 1 and send them to their own bench. Whoever was sitting there comes back, and you send that one home too.',
        gu: 'વિદ્યાર્થીઓના roll number છે અને બેન્ચ પર પણ નંબર છે. બેન્ચ 1 પરના વિદ્યાર્થીને તેની પોતાની બેન્ચ પર મોકલો. ત્યાં જે બેઠો હતો તે પાછો આવે, અને તેને પણ તેના ઘરે મોકલો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Stand at index `i`. Find the home of `a[i]`.', gu: 'Index `i` પર ઊભા રહો. `a[i]` નું ઘર શોધો.' },
        { en: 'If the home holds a different value, **swap**. Do not move `i` yet.', gu: 'ઘરમાં જુદી value હોય તો **swap** કરો. હજી `i` આગળ ન વધારો.' },
        { en: 'Otherwise move to `i + 1`.', gu: 'નહીંતર `i + 1` પર જાઓ.' },
        { en: 'Each swap puts at least one value home, so there are at most `n` swaps in total.', gu: 'દરેક swap ઓછામાં ઓછી એક value ને ઘરે પહોંચાડે છે, એટલે કુલ swaps વધુમાં વધુ `n` છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Look for words like "numbers from 1 to n", "find the missing one" or "find the duplicate".', gu: '"1 થી n સુધીની સંખ્યા", "ખૂટતી શોધો" કે "duplicate શોધો" જેવા શબ્દો પર ધ્યાન આપો.' },
        { en: 'Compare the **value at home**, not the index. Otherwise a duplicate swaps forever.', gu: 'Index નહીં, **ઘરમાં રહેલી value** સરખાવો. નહીંતર duplicate કાયમ swap થતું રહે છે.' },
        { en: 'It changes the input array. Make a copy if the caller still needs the old order.', gu: 'તે input array બદલે છે. જૂનો ક્રમ પછી જોઈએ તો copy બનાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Sort numbers from 1 to n', gu: 'ઉદાહરણ 1: 1 થી n સુધીની સંખ્યા sort કરો' } },
    {
      type: 'p',
      text: {
        en: 'We print the array after every swap so you can watch values go home. **O(n)** time, **O(1)** space (printing aside).',
        gu: 'Values ઘરે જતી દેખાય એટલે દરેક swap પછી array print કરીએ છીએ. **O(n)** time, **O(1)** space (print સિવાય).',
      },
    },
    {
      type: 'code',
      code: `int[] a = { 3, 5, 2, 1, 4 };
int i = 0;

while (i < a.Length)
{
    int home = a[i] - 1;

    if (a[i] != a[home])
    {
        (a[i], a[home]) = (a[home], a[i]);
        Console.WriteLine(string.Join(" ", a));
    }
    else
    {
        i++;
    }
}`,
      output: `2 5 3 1 4
5 2 3 1 4
4 2 3 1 5
1 2 3 4 5`,
    },
    { type: 'h', text: { en: 'Example 2: One number is missing from 0 to n', gu: 'ઉદાહરણ 2: 0 થી n માં એક સંખ્યા ખૂટે છે' } },
    {
      type: 'p',
      text: {
        en: 'Now value `v` belongs at index `v`. The value `n` has no home, so we leave it. The first wrong index is the answer. **O(n)** time, **O(1)** space.',
        gu: 'હવે value `v` નું ઘર index `v` છે. Value `n` નું ઘર નથી, એટલે તેને રહેવા દઈએ. પહેલો ખોટો index જ જવાબ છે. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] a = { 6, 3, 0, 1, 5, 4 };
int i = 0;

while (i < a.Length)
{
    int home = a[i];

    if (home < a.Length && a[i] != a[home])
    {
        (a[i], a[home]) = (a[home], a[i]);
    }
    else
    {
        i++;
    }
}

int missing = 0;
while (missing < a.Length && a[missing] == missing)
{
    missing++;
}

Console.WriteLine($"Missing: {missing}");`,
      output: `Missing: 2`,
    },
    { type: 'h', text: { en: 'Example 3: Find all absent roll numbers', gu: 'ઉદાહરણ 3: બધા ગેરહાજર roll numbers શોધો' } },
    {
      type: 'p',
      text: {
        en: 'The entry machine recorded some students twice. After cyclic sort, every index with the wrong value is an absent student. **O(n)** time, **O(1)** space besides the answer.',
        gu: 'Entry machine એ કેટલાક વિદ્યાર્થી બે વાર નોંધ્યા. Cyclic sort પછી ખોટી value વાળો દરેક index ગેરહાજર વિદ્યાર્થી છે. **O(n)** time, જવાબ સિવાય **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] entries = { 4, 3, 2, 7, 8, 2, 3, 1 };
int i = 0;

while (i < entries.Length)
{
    int home = entries[i] - 1;

    if (entries[i] != entries[home])
    {
        (entries[i], entries[home]) = (entries[home], entries[i]);
    }
    else
    {
        i++;
    }
}

var absent = new List<int>();

for (int index = 0; index < entries.Length; index++)
{
    if (entries[index] != index + 1)
    {
        absent.Add(index + 1);
    }
}

Console.WriteLine($"Absent: {string.Join(", ", absent)}");`,
      output: `Absent: 5, 6`,
    },
    { type: 'h', text: { en: 'Example 4: One ticket printed twice, one never', gu: 'ઉદાહરણ 4: એક ticket બે વાર છપાઈ, એક છપાઈ જ નહીં' } },
    {
      type: 'p',
      text: {
        en: 'After sorting, the single wrong position tells both answers: the value there is the duplicate, and the position is the missing number. **O(n)** time, **O(1)** space.',
        gu: 'Sort પછી એક ખોટું સ્થાન બંને જવાબ આપે છે: ત્યાંની value duplicate છે, અને સ્થાન ખૂટતી સંખ્યા છે. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] tickets = { 3, 1, 6, 4, 3, 2 };
int i = 0;

while (i < tickets.Length)
{
    int home = tickets[i] - 1;

    if (tickets[i] != tickets[home])
    {
        (tickets[i], tickets[home]) = (tickets[home], tickets[i]);
    }
    else
    {
        i++;
    }
}

for (int index = 0; index < tickets.Length; index++)
{
    if (tickets[index] != index + 1)
    {
        Console.WriteLine($"Printed twice: {tickets[index]}");
        Console.WriteLine($"Never printed: {index + 1}");
    }
}`,
      output: `Printed twice: 3
Never printed: 5`,
    },
    { type: 'h', text: { en: 'Example 5: Smallest free seat number', gu: 'ઉદાહરણ 5: સૌથી નાનો ખાલી seat number' } },
    {
      type: 'p',
      text: {
        en: 'The list can hold zero, negative and very large numbers. The answer is always between 1 and `n + 1`, so we only send values in `1..n` home and ignore the rest. **O(n)** time, **O(1)** space.',
        gu: 'List માં zero, negative અને ઘણી મોટી સંખ્યા હોઈ શકે. જવાબ હંમેશા 1 અને `n + 1` વચ્ચે હોય, એટલે ફક્ત `1..n` ની values ને ઘરે મોકલીએ અને બાકીને અવગણીએ. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(FirstFree(new[] { 3, 4, -1, 1 }));
Console.WriteLine(FirstFree(new[] { 1, 2, 3 }));
Console.WriteLine(FirstFree(new[] { 90, 2, 0, 2, 1 }));

int FirstFree(int[] seats)
{
    int n = seats.Length;
    int i = 0;

    while (i < n)
    {
        int value = seats[i];

        if (value >= 1 && value <= n && seats[value - 1] != value)
        {
            (seats[i], seats[value - 1]) = (seats[value - 1], value);
        }
        else
        {
            i++;
        }
    }

    for (int index = 0; index < n; index++)
    {
        if (seats[index] != index + 1)
        {
            return index + 1;
        }
    }

    return n + 1;
}`,
      output: `2
4
3`,
    },
    {
      type: 'tip',
      text: {
        en: 'If the range of values is not close to the length of the array, use a `HashSet` or normal sorting instead.',
        gu: 'Values ની range array ની length ની નજીક ન હોય તો `HashSet` કે સામાન્ય sorting વાપરો.',
      },
    },
  ],
  questions: [],
};
