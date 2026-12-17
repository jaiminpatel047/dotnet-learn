import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-arrays',
  title: { en: 'Arrays', gu: 'Arrays' },
  summary: {
    en: 'Store many values side by side, and learn Big O to measure how fast your code is.',
    gu: 'ઘણી values ને બાજુબાજુમાં સાચવો, અને code કેટલો ઝડપી છે તે માપવા Big O શીખો.',
  },
  difficulty: 'Easy',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **array** is a fixed number of values of the same type, kept one after another in memory. Each value has a position number called an **index**, which starts at `0`.',
        gu: '**Array** એટલે એક જ type ની નક્કી સંખ્યાની values, જે memory માં એક પછી એક રહે છે. દરેક value નો એક સ્થાન નંબર હોય છે, જેને **index** કહે છે. તે `0` થી શરૂ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Making 100 variables for 100 marks is not practical. One array holds them all, a loop can visit them, and any item can be reached directly by its index.',
        gu: '100 ગુણ માટે 100 variables બનાવવા શક્ય નથી. એક array બધાને રાખે છે, loop તે બધા પર ફરી શકે છે, અને index થી કોઈ પણ item સીધી મળે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a row of numbered lockers. You can walk straight to locker 7. But to put a new locker in the middle, every locker after it has to move.',
        gu: 'નંબર વાળા lockers ની એક હાર વિચારો. તમે સીધા 7 નંબરના locker પાસે જઈ શકો. પણ વચ્ચે નવું locker મૂકવું હોય તો પછીના બધા lockers ખસેડવા પડે.',
      },
    },
    { type: 'h', text: { en: 'Big O in simple words', gu: 'Big O સરળ શબ્દોમાં' } },
    {
      type: 'p',
      text: {
        en: '**Big O** tells how the work grows when the input grows. We call the input size `n`. We do not count seconds, because every computer is different. We count how the number of steps grows. **Time complexity** is about steps, and **space complexity** is about extra memory.',
        gu: '**Big O** બતાવે છે કે input વધે ત્યારે કામ કેટલું વધે છે. Input ના size ને આપણે `n` કહીએ છીએ. આપણે seconds ગણતા નથી, કારણ કે દરેક computer અલગ હોય છે. આપણે steps ની સંખ્યા કેવી રીતે વધે છે તે ગણીએ છીએ. **Time complexity** steps વિશે છે, અને **space complexity** વધારાની memory વિશે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Big O', gu: 'Big O' },
        { en: 'Meaning', gu: 'અર્થ' },
        { en: 'Steps when n = 1000', gu: 'n = 1000 હોય ત્યારે steps' },
      ],
      rows: [
        [{ en: 'O(1)', gu: 'O(1)' }, { en: 'Same work for any size', gu: 'કોઈ પણ size માટે સરખું કામ' }, { en: '1', gu: '1' }],
        [{ en: 'O(log n)', gu: 'O(log n)' }, { en: 'Halves the problem each step', gu: 'દરેક step માં પ્રશ્ન અડધો થાય' }, { en: 'about 10', gu: 'લગભગ 10' }],
        [{ en: 'O(n)', gu: 'O(n)' }, { en: 'Looks at every item once', gu: 'દરેક item એક વાર જુએ' }, { en: '1,000', gu: '1,000' }],
        [{ en: 'O(n log n)', gu: 'O(n log n)' }, { en: 'Good sorting', gu: 'સારું sorting' }, { en: 'about 10,000', gu: 'લગભગ 10,000' }],
        [{ en: 'O(n²)', gu: 'O(n²)' }, { en: 'A loop inside a loop', gu: 'Loop ની અંદર loop' }, { en: '1,000,000', gu: '1,000,000' }],
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Array operation', gu: 'Array operation' },
        { en: 'Time', gu: 'Time' },
      ],
      rows: [
        [{ en: 'Read or change by index', gu: 'Index થી વાંચવું કે બદલવું' }, { en: 'O(1)', gu: 'O(1)' }],
        [{ en: 'Search an unsorted array', gu: 'Sort ન કરેલા array માં શોધવું' }, { en: 'O(n)', gu: 'O(n)' }],
        [{ en: 'Insert or delete in the middle', gu: 'વચ્ચે ઉમેરવું કે કાઢવું' }, { en: 'O(n)', gu: 'O(n)' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use an array when the size is known. Use `List<T>` when it keeps growing. A `List<T>` uses an array inside.', gu: 'Size ખબર હોય ત્યારે array વાપરો. Size વધતું રહે તો `List<T>` વાપરો. `List<T>` અંદર array જ વાપરે છે.' },
        { en: 'The last index is `Length - 1`. Reading `arr[arr.Length]` throws `IndexOutOfRangeException`.', gu: 'છેલ્લો index `Length - 1` છે. `arr[arr.Length]` વાંચશો તો `IndexOutOfRangeException` આવે છે.' },
        { en: '`var b = a;` does not copy the array. Both names point to the same one. Use `a.ToArray()` or `Array.Copy` to copy.', gu: '`var b = a;` array ની copy નથી બનાવતું. બંને નામ એક જ array બતાવે છે. Copy માટે `a.ToArray()` કે `Array.Copy` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Create, read and change', gu: 'ઉદાહરણ 1: બનાવો, વાંચો અને બદલો' } },
    {
      type: 'p',
      text: {
        en: 'All of these are O(1) because the index takes us straight to the item.',
        gu: 'આ બધું O(1) છે કારણ કે index આપણને સીધા item પર લઈ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `int[] marks = { 70, 85, 90 };

Console.WriteLine(marks[0]);
Console.WriteLine(marks[marks.Length - 1]);

marks[1] = 88;
Console.WriteLine(string.Join(", ", marks));`,
      output: `70
90
70, 88, 90`,
    },
    { type: 'h', text: { en: 'Example 2: Find the total and the largest', gu: 'ઉદાહરણ 2: સરવાળો અને સૌથી મોટી value શોધો' } },
    {
      type: 'p',
      text: {
        en: 'We visit every item once, so time is **O(n)**. We keep only two extra variables, so space is **O(1)**.',
        gu: 'આપણે દરેક item એક વાર જોઈએ છીએ, એટલે time **O(n)** છે. ફક્ત બે વધારાના variables છે, એટલે space **O(1)** છે.',
      },
    },
    {
      type: 'code',
      code: `int[] prices = { 40, 15, 75, 30 };

int total = 0;
int largest = prices[0];

foreach (int price in prices)
{
    total += price;
    if (price > largest)
    {
        largest = price;
    }
}

Console.WriteLine($"Total: {total}");
Console.WriteLine($"Largest: {largest}");`,
      output: `Total: 160
Largest: 75`,
    },
    { type: 'h', text: { en: 'Example 3: Insert in the middle', gu: 'ઉદાહરણ 3: વચ્ચે ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'An array cannot grow, so we keep one empty slot at the end. To make room we move items one step right, starting from the back. This is **O(n)** time and **O(1)** space.',
        gu: 'Array મોટું થઈ શકતું નથી, એટલે છેડે એક ખાલી જગ્યા રાખીએ છીએ. જગ્યા કરવા છેડેથી શરૂ કરીને items ને એક step જમણે ખસેડીએ છીએ. Time **O(n)** અને space **O(1)** છે.',
      },
    },
    {
      type: 'code',
      code: `int[] data = { 10, 20, 40, 50, 0 };
int count = 4;
int position = 2;
int value = 30;

for (int i = count; i > position; i--)
{
    data[i] = data[i - 1];
    Console.WriteLine($"moved {data[i]} to index {i}");
}

data[position] = value;
Console.WriteLine(string.Join(", ", data));`,
      output: `moved 50 to index 4
moved 40 to index 3
10, 20, 30, 40, 50`,
    },
    { type: 'h', text: { en: 'Example 4: Reverse in place', gu: 'ઉદાહરણ 4: એ જ array ને ઊલટું કરો' } },
    {
      type: 'p',
      text: {
        en: 'Swap the first and last items, then move inward. No second array is needed: **O(n)** time and **O(1)** space.',
        gu: 'પહેલી અને છેલ્લી item ની અદલાબદલી કરો, પછી અંદર તરફ વધો. બીજું array જોઈતું નથી: **O(n)** time અને **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] numbers = { 1, 2, 3, 4, 5 };

int left = 0;
int right = numbers.Length - 1;

while (left < right)
{
    (numbers[left], numbers[right]) = (numbers[right], numbers[left]);
    left++;
    right--;
}

Console.WriteLine(string.Join(" ", numbers));`,
      output: `5 4 3 2 1`,
    },
    { type: 'h', text: { en: 'Example 5: Sales between any two days', gu: 'ઉદાહરણ 5: કોઈ પણ બે દિવસ વચ્ચેનું વેચાણ' } },
    {
      type: 'p',
      text: {
        en: 'A shop is asked many times for the total from day A to day B. A **prefix sum** array stores the running total. Building it costs O(n) once and O(n) space, and then every question costs only O(1).',
        gu: 'એક દુકાનને વારંવાર પૂછાય છે કે દિવસ A થી દિવસ B સુધી કુલ કેટલું. **Prefix sum** array ચાલુ સરવાળો સાચવે છે. તે બનાવવામાં એક વાર O(n) time અને O(n) space લાગે છે, પછી દરેક સવાલ ફક્ત O(1) માં થાય છે.',
      },
    },
    {
      type: 'code',
      code: `int[] sales = { 500, 300, 700, 200, 900 };
int[] prefix = new int[sales.Length + 1];

for (int i = 0; i < sales.Length; i++)
{
    prefix[i + 1] = prefix[i] + sales[i];
}

Console.WriteLine($"Day 1 to 3: {Total(1, 3)}");
Console.WriteLine($"Day 2 to 5: {Total(2, 5)}");
Console.WriteLine($"Day 4 only: {Total(4, 4)}");

int Total(int fromDay, int toDay)
{
    return prefix[toDay] - prefix[fromDay - 1];
}`,
      output: `Day 1 to 3: 1500
Day 2 to 5: 2100
Day 4 only: 200`,
    },
    {
      type: 'tip',
      text: {
        en: 'In Big O we drop constants. A code that loops over the array twice is still O(n), not O(2n).',
        gu: 'Big O માં આપણે constants છોડી દઈએ છીએ. Array પર બે વાર loop ફેરવતો code પણ O(n) જ છે, O(2n) નહીં.',
      },
    },
  ],
  questions: [],
};
