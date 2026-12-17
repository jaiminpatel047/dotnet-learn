import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-monotonic-stack',
  title: { en: 'Monotonic Stack', gu: 'Monotonic Stack' },
  summary: {
    en: 'Keep a stack in increasing or decreasing order to find the next bigger or smaller item in one pass.',
    gu: 'આગળની મોટી કે નાની item એક જ ફેરામાં શોધવા stack ને ચડતા કે ઊતરતા ક્રમમાં રાખો.',
  },
  difficulty: 'Hard',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **monotonic stack** is a normal stack with one extra rule: its items always stay in order, either only increasing or only decreasing. Before pushing, we pop every item that breaks the rule.',
        gu: '**Monotonic stack** એ એક વધારાના નિયમવાળો સામાન્ય stack છે: તેની items હંમેશા ક્રમમાં રહે છે, ફક્ત ચડતા અથવા ફક્ત ઊતરતા. Push કરતા પહેલાં નિયમ તોડતી દરેક item ને pop કરીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Asking "what is the next bigger value on the right?" for every item with a double loop costs O(n²). With this stack each item is pushed once and popped at most once, so the total is **O(n)**.',
        gu: 'દરેક item માટે "જમણી બાજુ આગળની મોટી value કઈ?" double loop થી પૂછવામાં O(n²) લાગે છે. આ stack માં દરેક item એક વાર push અને વધુમાં વધુ એક વાર pop થાય છે, એટલે કુલ **O(n)**.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'People wait in a line to see a taller person ahead. When a tall person arrives, all shorter people who were waiting get their answer at once and leave. Only those still taller keep waiting.',
        gu: 'લાઇનમાં લોકો પોતાનાથી ઊંચી વ્યક્તિની રાહ જુએ છે. કોઈ ઊંચી વ્યક્તિ આવે ત્યારે રાહ જોતા બધા નીચા લોકોને એક સાથે જવાબ મળે છે અને તેઓ નીકળી જાય છે. ફક્ત હજી ઊંચા હોય તે રાહ જોતા રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Which order to keep', gu: 'કયો ક્રમ રાખવો' } },
    {
      type: 'table',
      head: [
        { en: 'You want', gu: 'શું જોઈએ' },
        { en: 'Stack order (bottom to top)', gu: 'Stack ક્રમ (નીચેથી ઉપર)' },
        { en: 'Pop while', gu: 'ક્યાં સુધી pop' },
      ],
      rows: [
        [{ en: 'Next greater', gu: 'આગળની મોટી' }, { en: 'Decreasing', gu: 'ઊતરતો' }, { en: 'top < current', gu: 'top < current' }],
        [{ en: 'Next smaller', gu: 'આગળની નાની' }, { en: 'Increasing', gu: 'ચડતો' }, { en: 'top > current', gu: 'top > current' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Look for "next greater", "previous smaller", "how many days until" or "widest bar".', gu: '"next greater", "previous smaller", "કેટલા દિવસ પછી" કે "સૌથી પહોળો bar" જેવા શબ્દો શોધો.' },
        { en: 'Push **indexes**, not values, when you need a distance or a width.', gu: 'અંતર કે પહોળાઈ જોઈએ તો values નહીં, **indexes** push કરો.' },
        { en: 'Items left in the stack at the end have no answer. Give them a default such as `-1`.', gu: 'છેલ્લે stack માં બચેલી items નો જવાબ નથી. તેમને `-1` જેવી default value આપો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Next greater value', gu: 'ઉદાહરણ 1: આગળની મોટી value' } },
    {
      type: 'p',
      text: {
        en: 'The stack holds indexes that are still waiting for a bigger value. **O(n)** time, **O(n)** space.',
        gu: 'Stack માં એવા indexes છે જે હજી મોટી value ની રાહ જુએ છે. **O(n)** time, **O(n)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] values = { 4, 2, 1, 5, 3, 6 };
var answer = new int[values.Length];
Array.Fill(answer, -1);
var waiting = new Stack<int>();

for (int i = 0; i < values.Length; i++)
{
    while (waiting.Count > 0 && values[waiting.Peek()] < values[i])
    {
        answer[waiting.Pop()] = values[i];
    }

    waiting.Push(i);
}

Console.WriteLine(string.Join(" ", answer));`,
      output: `5 5 5 6 6 -1`,
    },
    { type: 'h', text: { en: 'Example 2: Days until a warmer day', gu: 'ઉદાહરણ 2: ગરમ દિવસ કેટલા દિવસ પછી' } },
    {
      type: 'p',
      text: {
        en: 'The same loop, but the answer is the distance between indexes. **O(n)** time, **O(n)** space.',
        gu: 'એ જ loop, પણ જવાબ બે indexes વચ્ચેનું અંતર છે. **O(n)** time, **O(n)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] temps = { 31, 33, 30, 29, 32, 35, 34 };
var wait = new int[temps.Length];
var colder = new Stack<int>();

for (int today = 0; today < temps.Length; today++)
{
    while (colder.Count > 0 && temps[colder.Peek()] < temps[today])
    {
        int day = colder.Pop();
        wait[day] = today - day;
    }

    colder.Push(today);
}

Console.WriteLine(string.Join(" ", wait));`,
      output: `1 4 2 1 1 0 0`,
    },
    { type: 'h', text: { en: 'Example 3: Stock price span', gu: 'ઉદાહરણ 3: Stock price span' } },
    {
      type: 'p',
      text: {
        en: 'For each day, count how many days in a row (including today) had a price not higher than today. Here we look **backwards**: after popping smaller prices, the top is the previous higher day. **O(n)** time, **O(n)** space.',
        gu: 'દરેક દિવસ માટે ગણો કે સળંગ કેટલા દિવસ (આજ સહિત) ભાવ આજથી વધારે નહોતો. અહીં **પાછળ** જોઈએ છીએ: નાના ભાવ pop કર્યા પછી top પર પહેલાંનો વધુ ભાવવાળો દિવસ હોય છે. **O(n)** time, **O(n)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] prices = { 100, 80, 60, 70, 60, 75, 85 };
var higher = new Stack<int>();

for (int i = 0; i < prices.Length; i++)
{
    while (higher.Count > 0 && prices[higher.Peek()] <= prices[i])
    {
        higher.Pop();
    }

    int span = higher.Count == 0 ? i + 1 : i - higher.Peek();
    Console.WriteLine($"{prices[i]}: {span}");
    higher.Push(i);
}`,
      output: `100: 1
80: 1
60: 1
70: 2
60: 1
75: 4
85: 6`,
    },
    { type: 'h', text: { en: 'Example 4: Largest rectangle in a bar chart', gu: 'ઉદાહરણ 4: Bar chart માં સૌથી મોટો લંબચોરસ' } },
    {
      type: 'p',
      text: {
        en: 'When a shorter bar arrives, taller bars in the stack can grow no further, so we measure them now. A final bar of height 0 empties the stack. **O(n)** time, **O(n)** space.',
        gu: 'નીચો bar આવે ત્યારે stack ના ઊંચા bar આગળ ફેલાઈ શકતા નથી, એટલે તેમને હમણાં માપીએ છીએ. છેલ્લે 0 ઊંચાઈનો bar stack ખાલી કરે છે. **O(n)** time, **O(n)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] heights = { 2, 1, 5, 6, 2, 3 };
var stack = new Stack<int>();
int best = 0;

for (int i = 0; i <= heights.Length; i++)
{
    int current = i == heights.Length ? 0 : heights[i];

    while (stack.Count > 0 && heights[stack.Peek()] >= current)
    {
        int height = heights[stack.Pop()];
        int width = stack.Count == 0 ? i : i - stack.Peek() - 1;
        best = Math.Max(best, height * width);
    }

    stack.Push(i);
}

Console.WriteLine($"Largest area: {best}");`,
      output: `Largest area: 10`,
    },
    { type: 'h', text: { en: 'Example 5: Highest load in the last 3 minutes', gu: 'ઉદાહરણ 5: છેલ્લી 3 મિનિટનો સૌથી વધુ load' } },
    {
      type: 'p',
      text: {
        en: 'A server dashboard needs the maximum of the latest 3 readings. We use a **monotonic deque**: like a monotonic stack, but old items also leave from the front. **O(n)** time, **O(k)** space.',
        gu: 'Server dashboard ને છેલ્લાં 3 readings નું સૌથી મોટું મૂલ્ય જોઈએ. **Monotonic deque** વાપરીએ: monotonic stack જેવું, પણ જૂની items આગળથી પણ નીકળે છે. **O(n)** time, **O(k)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] load = { 40, 72, 55, 61, 30, 25, 20, 90 };
int k = 3;
var deque = new LinkedList<int>();

for (int i = 0; i < load.Length; i++)
{
    if (deque.Count > 0 && deque.First!.Value <= i - k)
    {
        deque.RemoveFirst();
    }

    while (deque.Count > 0 && load[deque.Last!.Value] <= load[i])
    {
        deque.RemoveLast();
    }

    deque.AddLast(i);

    if (i >= k - 1)
    {
        Console.WriteLine($"Minute {i + 1}: max {load[deque.First!.Value]}");
    }
}`,
      output: `Minute 3: max 72
Minute 4: max 72
Minute 5: max 61
Minute 6: max 61
Minute 7: max 30
Minute 8: max 90`,
    },
    {
      type: 'tip',
      text: {
        en: 'There is a `while` inside a `for`, but it is still O(n): count the pops, not the loops.',
        gu: '`for` ની અંદર `while` છે, છતાં તે O(n) જ છે: loops નહીં, pops ગણો.',
      },
    },
  ],
  questions: [],
};
