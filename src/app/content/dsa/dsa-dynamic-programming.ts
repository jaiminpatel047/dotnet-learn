import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-dynamic-programming',
  title: { en: 'Dynamic Programming', gu: 'Dynamic Programming' },
  summary: { en: 'Solve a big problem by solving small ones once and reusing their answers.', gu: 'નાની problems એક જ વાર ઉકેલી તેમના જવાબ ફરી વાપરીને મોટી problem ઉકેલો.' },
  difficulty: 'Hard',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Dynamic programming** (DP) means breaking a problem into smaller problems, saving each answer, and reusing it. It helps when the same small problem appears again and again (**overlapping subproblems**), and the best answer is built from best smaller answers (**optimal substructure**).',
        gu: '**Dynamic programming** (DP) એટલે problem ને નાની problems માં વહેંચવી, દરેક જવાબ સાચવવો અને ફરી વાપરવો. એક જ નાની problem વારંવાર આવે (**overlapping subproblems**) અને સારામાં સારો જવાબ નાના સારા જવાબોમાંથી બને (**optimal substructure**) ત્યારે તે કામ લાગે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Plain recursion may solve the same small problem millions of times. Saving answers can turn an exponential program into a fast one.',
        gu: 'સાદું recursion એક જ નાની problem લાખો વાર ઉકેલી શકે છે. જવાબ સાચવવાથી exponential program ઝડપી program બની શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'If someone asks what 1+1+1+1+1 is, you count and say 5. If they add one more "+1", you do not count again. You remember 5 and say 6.',
        gu: 'કોઈ પૂછે કે 1+1+1+1+1 કેટલા, તો તમે ગણીને 5 કહો. તેઓ હજી એક "+1" ઉમેરે તો તમે ફરી ગણતા નથી. 5 યાદ રાખી 6 કહો છો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Style', gu: 'રીત' },
        { en: 'How', gu: 'કેવી રીતે' },
      ],
      rows: [
        [{ en: 'Memoization (top down)', gu: 'Memoization (ઉપરથી નીચે)' }, { en: 'Recursion that stores answers.', gu: 'જવાબ સાચવતું recursion.' }],
        [{ en: 'Tabulation (bottom up)', gu: 'Tabulation (નીચેથી ઉપર)' }, { en: 'Fill a table from the smallest case.', gu: 'સૌથી નાના કેસથી table ભરો.' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: '**State**: what does `dp[i]` mean? Say it in one sentence.', gu: '**State**: `dp[i]` નો અર્થ શું? એક વાક્યમાં કહો.' },
        { en: '**Rule**: how is it built from smaller states?', gu: '**Rule**: તે નાની states માંથી કેવી રીતે બને છે?' },
        { en: '**Base case**: which answers are known without any work?', gu: '**Base case**: કયા જવાબ કામ કર્યા વગર ખબર છે?' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Think of DP for "how many ways", "minimum cost" or "maximum value" questions with many choices.', gu: '"કેટલી રીત", "ઓછામાં ઓછો ખર્ચ" કે "વધુમાં વધુ value" વાળા ઘણા વિકલ્પના પ્રશ્નોમાં DP વિચારો.' },
        { en: '**Mistake**: writing code before the state is clear.', gu: '**ભૂલ**: state સ્પષ્ટ થયા પહેલાં કોડ લખવો.' },
        { en: '**Mistake**: wrong base case or table size. Often the table needs `n + 1` places.', gu: '**ભૂલ**: ખોટો base case કે table નું કદ. ઘણી વાર table માં `n + 1` જગ્યા જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Fibonacci with memoization', gu: 'ઉદાહરણ 1: Memoization સાથે Fibonacci' } },
    {
      type: 'p',
      text: {
        en: 'Count the function calls. Plain recursion is O(2ⁿ) at most. With a memo each number is solved once: O(n) time and O(n) space.',
        gu: 'Function calls ગણો. સાદું recursion વધુમાં વધુ O(2ⁿ) છે. Memo સાથે દરેક નંબર એક જ વાર ઉકેલાય છે: O(n) time અને O(n) space.',
      },
    },
    {
      type: 'code',
      code: `long calls = 0;
Console.WriteLine($"Plain: {Slow(30)} in {calls} calls");

calls = 0;
var memo = new Dictionary<int, long>();
Console.WriteLine($"Memo:  {Fast(30)} in {calls} calls");

long Slow(int n)
{
    calls++;
    return n < 2 ? n : Slow(n - 1) + Slow(n - 2);
}

long Fast(int n)
{
    calls++;
    if (n < 2) return n;
    if (memo.TryGetValue(n, out var saved)) return saved;

    return memo[n] = Fast(n - 1) + Fast(n - 2);
}`,
      output: `Plain: 832040 in 2692537 calls
Memo:  832040 in 59 calls`,
    },
    { type: 'h', text: { en: 'Example 2: Climbing stairs', gu: 'ઉદાહરણ 2: સીડી ચઢવી' } },
    {
      type: 'p',
      text: {
        en: 'You climb 1 or 2 steps at a time. **State**: `ways` to reach step `i`. **Rule**: you came from step `i-1` or `i-2`. We keep only the last two values: O(n) time, O(1) space.',
        gu: 'તમે એક વારમાં 1 કે 2 પગથિયાં ચઢો છો. **State**: પગથિયા `i` પર પહોંચવાની રીતો. **Rule**: તમે `i-1` કે `i-2` પરથી આવ્યા. ફક્ત છેલ્લી બે values રાખીએ છીએ: O(n) time, O(1) space.',
      },
    },
    {
      type: 'code',
      code: `int before = 1;
int current = 1;

for (int step = 2; step <= 6; step++)
{
    (before, current) = (current, before + current);
    Console.WriteLine($"Step {step}: {current} ways");
}`,
      output: `Step 2: 2 ways
Step 3: 3 ways
Step 4: 5 ways
Step 5: 8 ways
Step 6: 13 ways`,
    },
    { type: 'h', text: { en: 'Example 3: Fewest coins', gu: 'ઉદાહરણ 3: સૌથી ઓછા સિક્કા' } },
    {
      type: 'p',
      text: {
        en: '`dp[a]` is the fewest coins to make amount `a`. Try each coin as the last one. Time O(amount x coins), space O(amount).',
        gu: '`dp[a]` એટલે રકમ `a` બનાવવા સૌથી ઓછા સિક્કા. દરેક સિક્કાને છેલ્લા સિક્કા તરીકે અજમાવો. Time O(amount x coins), space O(amount).',
      },
    },
    {
      type: 'code',
      code: `int[] coins = { 1, 3, 4 };
int amount = 6;

var dp = new int[amount + 1];
var used = new int[amount + 1];

for (int a = 1; a <= amount; a++)
{
    dp[a] = int.MaxValue;

    foreach (var coin in coins)
    {
        if (coin <= a && dp[a - coin] + 1 < dp[a])
        {
            dp[a] = dp[a - coin] + 1;
            used[a] = coin;
        }
    }
}

Console.WriteLine($"dp = {string.Join(" ", dp)}");

var picked = new List<int>();
for (int a = amount; a > 0; a -= used[a]) picked.Add(used[a]);

Console.WriteLine($"{amount} = {string.Join(" + ", picked)}");`,
      output: `dp = 0 1 2 1 1 2 2
6 = 3 + 3`,
    },
    { type: 'h', text: { en: 'Example 4: Longest common subsequence', gu: 'ઉદાહરણ 4: સૌથી લાંબી common subsequence' } },
    {
      type: 'p',
      text: {
        en: 'Find the longest set of letters that appears in both words in the same order. Tools that compare two files use this idea. Time and space are O(n x m).',
        gu: 'બંને words માં એક જ ક્રમમાં આવતા સૌથી વધુ અક્ષરો શોધો. બે files સરખાવતા tools આ વિચાર વાપરે છે. Time અને space O(n x m) છે.',
      },
    },
    {
      type: 'code',
      code: `string a = "PROGRAM";
string b = "PROBLEM";

var dp = new int[a.Length + 1, b.Length + 1];

for (int i = 1; i <= a.Length; i++)
{
    for (int j = 1; j <= b.Length; j++)
    {
        dp[i, j] = a[i - 1] == b[j - 1]
            ? dp[i - 1, j - 1] + 1
            : Math.Max(dp[i - 1, j], dp[i, j - 1]);
    }
}

var text = "";
for (int i = a.Length, j = b.Length; i > 0 && j > 0;)
{
    if (a[i - 1] == b[j - 1]) { text = a[i - 1] + text; i--; j--; }
    else if (dp[i - 1, j] >= dp[i, j - 1]) i--;
    else j--;
}

Console.WriteLine($"Length: {dp[a.Length, b.Length]}");
Console.WriteLine($"Common: {text}");`,
      output: `Length: 4
Common: PROM`,
    },
    { type: 'h', text: { en: 'Example 5: Pack a delivery bag', gu: 'ઉદાહરણ 5: Delivery bag ભરો' } },
    {
      type: 'p',
      text: {
        en: 'This is the **0/1 knapsack**: take an item fully or leave it. `dp[i, w]` is the best value using the first `i` items with limit `w`. Time and space are O(items x capacity).',
        gu: 'આ **0/1 knapsack** છે: item આખી લો અથવા છોડો. `dp[i, w]` એટલે પહેલી `i` items અને `w` limit સાથેની સૌથી વધુ value. Time અને space O(items x capacity) છે.',
      },
    },
    {
      type: 'code',
      code: `var items = new (string Name, int Weight, int Value)[]
{
    ("TV", 4, 4000), ("Mixer", 3, 3000), ("Fan", 2, 1800), ("Iron", 1, 1500),
};
int capacity = 6;

var dp = new int[items.Length + 1, capacity + 1];

for (int i = 1; i <= items.Length; i++)
{
    var (_, weight, value) = items[i - 1];

    for (int w = 0; w <= capacity; w++)
    {
        dp[i, w] = dp[i - 1, w];
        if (weight <= w)
        {
            dp[i, w] = Math.Max(dp[i, w], dp[i - 1, w - weight] + value);
        }
    }
}

Console.WriteLine($"Best value: {dp[items.Length, capacity]}");

for (int i = items.Length, w = capacity; i > 0; i--)
{
    if (dp[i, w] != dp[i - 1, w])
    {
        Console.WriteLine($"Take {items[i - 1].Name}");
        w -= items[i - 1].Weight;
    }
}`,
      output: `Best value: 6300
Take Iron
Take Fan
Take Mixer`,
    },
    {
      type: 'tip',
      text: {
        en: 'First write the plain recursion. Then add a memo. Change to a table only if you need to.',
        gu: 'પહેલાં સાદું recursion લખો. પછી memo ઉમેરો. જરૂર પડે તો જ table માં બદલો.',
      },
    },
  ],
  questions: [],
};
