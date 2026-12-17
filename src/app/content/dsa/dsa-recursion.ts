import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-recursion',
  title: { en: 'Recursion', gu: 'Recursion' },
  summary: {
    en: 'Solve a big problem with a method that calls itself on a smaller version of it.',
    gu: 'મોટા પ્રશ્નને એવી method થી ઉકેલો જે તેના નાના રૂપ માટે પોતાને જ બોલાવે.',
  },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Recursion** is when a method calls itself. It needs two parts: a **base case** that stops, and a **recursive case** that makes the problem smaller.',
        gu: 'Method પોતે પોતાને બોલાવે તેને **recursion** કહે છે. તેના બે ભાગ જોઈએ: અટકાવતો **base case**, અને પ્રશ્નને નાનો કરતો **recursive case**.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Some data contains smaller copies of itself: folders inside folders, comments with replies, trees. Recursion matches this shape, so the code stays short.',
        gu: 'કેટલાક data ની અંદર તેના જ નાના રૂપ હોય છે: folder ની અંદર folder, comment ના replies, trees. Recursion આ આકાર સાથે બંધ બેસે છે, એટલે code ટૂંકો રહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You have a box with a smaller box inside, and so on. To find the gift you open a box, and if there is a box inside, you do the same thing again. You stop when there is no box.',
        gu: 'એક ખોખાની અંદર નાનું ખોખું, તેની અંદર વધુ નાનું. Gift શોધવા ખોખું ખોલો, અંદર ખોખું હોય તો ફરી એ જ કરો. ખોખું ન હોય ત્યારે અટકો.',
      },
    },
    { type: 'h', text: { en: 'How it works: the call stack', gu: 'તે કેવી રીતે ચાલે છે: call stack' } },
    {
      type: 'list',
      items: [
        { en: 'Every call gets its own variables and waits on the **call stack**.', gu: 'દરેક call ના પોતાના variables હોય છે અને તે **call stack** પર રાહ જુએ છે.' },
        { en: 'When the base case returns, the waiting calls finish one by one, last call first.', gu: 'Base case પાછો ફરે પછી રાહ જોતા calls એક પછી એક પૂરા થાય છે, છેલ્લો call સૌથી પહેલાં.' },
        { en: 'The depth of calls uses memory, so space is at least **O(depth)**.', gu: 'Calls ની ઊંડાઈ memory વાપરે છે, એટલે space ઓછામાં ઓછી **O(depth)** છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for trees, folders, and divide-and-conquer. For a simple count, a loop is better.', gu: 'Trees, folders અને divide-and-conquer માટે વાપરો. સાદી ગણતરી માટે loop સારી.' },
        { en: 'A missing or unreachable base case causes a **stack overflow**, and the program crashes.', gu: 'Base case ન હોય કે ત્યાં પહોંચાય નહીં તો **stack overflow** થાય છે અને program બંધ પડે છે.' },
        { en: 'Solving the same small problem again and again is very slow. Save the answers (**memoization**).', gu: 'એક જ નાનો પ્રશ્ન વારંવાર ઉકેલવો ખૂબ ધીમું છે. જવાબ સાચવી રાખો (**memoization**).' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Countdown', gu: 'ઉદાહરણ 1: ઊલટી ગણતરી' } },
    {
      type: 'p',
      text: {
        en: 'Code before the call runs on the way down, and code after it runs on the way back. **O(n)** time and **O(n)** stack space.',
        gu: 'Call પહેલાંનો code નીચે ઊતરતાં ચાલે છે, અને પછીનો code પાછા ફરતાં ચાલે છે. **O(n)** time અને **O(n)** stack space.',
      },
    },
    {
      type: 'code',
      code: `Countdown(3);

void Countdown(int n)
{
    if (n == 0)
    {
        Console.WriteLine("Go");
        return;
    }

    Console.WriteLine($"down {n}");
    Countdown(n - 1);
    Console.WriteLine($"back {n}");
}`,
      output: `down 3
down 2
down 1
Go
back 1
back 2
back 3`,
    },
    { type: 'h', text: { en: 'Example 2: Factorial', gu: 'ઉદાહરણ 2: Factorial' } },
    {
      type: 'p',
      text: {
        en: 'The factorial of 5 is 5 × 4 × 3 × 2 × 1. In other words, it is 5 times the factorial of 4. **O(n)** time and space.',
        gu: '5 નો factorial એટલે 5 × 4 × 3 × 2 × 1. બીજા શબ્દોમાં, 5 ગુણ્યા 4 નો factorial. **O(n)** time અને space.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(Factorial(5));
Console.WriteLine(Factorial(10));
Console.WriteLine(Factorial(0));

long Factorial(int n)
{
    if (n <= 1)
    {
        return 1;
    }

    return n * Factorial(n - 1);
}`,
      output: `120
3628800
1`,
    },
    { type: 'h', text: { en: 'Example 3: Fibonacci with memory', gu: 'ઉદાહરણ 3: યાદ રાખીને Fibonacci' } },
    {
      type: 'p',
      text: {
        en: 'Each number is the sum of the two before it. Plain recursion repeats work and grows exponentially. Saving answers in a `Dictionary` makes it **O(n)** time and space.',
        gu: 'દરેક સંખ્યા આગળની બે સંખ્યાનો સરવાળો છે. સાદું recursion એ જ કામ ફરી-ફરી કરે છે અને ખર્ચ exponential રીતે વધે છે. જવાબ `Dictionary` માં સાચવવાથી time અને space **O(n)** થાય છે.',
      },
    },
    {
      type: 'code',
      code: `int plainCalls = 0;
int memoCalls = 0;
var memo = new Dictionary<int, long>();

Console.WriteLine($"{Plain(20)} in {plainCalls} calls");
Console.WriteLine($"{Memo(20)} in {memoCalls} calls");

long Plain(int n)
{
    plainCalls++;
    return n < 2 ? n : Plain(n - 1) + Plain(n - 2);
}

long Memo(int n)
{
    memoCalls++;

    if (n < 2)
    {
        return n;
    }

    if (memo.TryGetValue(n, out long saved))
    {
        return saved;
    }

    long result = Memo(n - 1) + Memo(n - 2);
    memo[n] = result;
    return result;
}`,
      output: `6765 in 21891 calls
6765 in 39 calls`,
    },
    { type: 'h', text: { en: 'Example 4: Tower of Hanoi', gu: 'ઉદાહરણ 4: Tower of Hanoi' } },
    {
      type: 'p',
      text: {
        en: 'Move all discs from A to C, one at a time, never putting a big disc on a small one. Move `n - 1` discs aside, move the biggest, then bring them back. It takes 2ⁿ - 1 moves, so time is **O(2ⁿ)** and stack space is **O(n)**.',
        gu: 'બધી discs A થી C પર લઈ જાઓ, એક વખતે એક, અને નાની પર મોટી કદી ન મૂકો. `n - 1` discs બાજુ પર ખસેડો, સૌથી મોટી મૂકો, પછી બાકીની પાછી લાવો. 2ⁿ - 1 ચાલ લાગે છે, એટલે time **O(2ⁿ)** અને stack space **O(n)**.',
      },
    },
    {
      type: 'code',
      code: `int moves = 0;
Move(3, 'A', 'C', 'B');
Console.WriteLine($"Total moves: {moves}");

void Move(int discs, char from, char to, char spare)
{
    if (discs == 0)
    {
        return;
    }

    Move(discs - 1, from, spare, to);
    Console.WriteLine($"disc {discs}: {from} to {to}");
    moves++;
    Move(discs - 1, spare, to, from);
}`,
      output: `disc 1: A to C
disc 2: A to B
disc 1: C to B
disc 3: A to C
disc 1: B to A
disc 2: B to C
disc 1: A to C
Total moves: 7`,
    },
    { type: 'h', text: { en: 'Example 5: Size of a folder', gu: 'ઉદાહરણ 5: Folder નું size' } },
    {
      type: 'p',
      text: {
        en: 'A folder size is its own files plus the sizes of its sub-folders. Each folder is visited once: **O(n)** time, and stack space equal to the depth of the tree.',
        gu: 'Folder નું size એટલે તેની પોતાની files વત્તા તેના sub-folders નાં size. દરેક folder એક વાર જોવાય છે: **O(n)** time, અને stack space tree ની ઊંડાઈ જેટલી.',
      },
    },
    {
      type: 'code',
      code: `var root = new Folder("project", 2,
    new Folder("src", 40,
        new Folder("models", 15)),
    new Folder("docs", 8));

Console.WriteLine($"Total: {Print(root, 0)} KB");

int Print(Folder folder, int depth)
{
    Console.WriteLine($"{new string(' ', depth * 2)}{folder.Name} ({folder.FilesKb} KB)");

    int total = folder.FilesKb;

    foreach (var child in folder.Children)
    {
        total += Print(child, depth + 1);
    }

    return total;
}

record Folder(string Name, int FilesKb, params Folder[] Children);`,
      output: `project (2 KB)
  src (40 KB)
    models (15 KB)
  docs (8 KB)
Total: 65 KB`,
    },
    {
      type: 'tip',
      text: {
        en: 'Trust the recursive call to solve the smaller problem. Your job is only the base case and how to combine the result.',
        gu: 'નાનો પ્રશ્ન recursive call ઉકેલશે એવો ભરોસો રાખો. તમારું કામ ફક્ત base case અને પરિણામ જોડવાની રીત છે.',
      },
    },
  ],
  questions: [],
};
