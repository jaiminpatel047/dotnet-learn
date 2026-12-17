import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-binary-search-trees',
  title: { en: 'Binary Search Trees', gu: 'Binary Search Trees' },
  summary: { en: 'A tree that keeps data in order, so searching, adding and removing can be fast.', gu: 'Data ને ક્રમમાં રાખતું tree, જેથી શોધવું, ઉમેરવું અને કાઢવું ઝડપી થઈ શકે.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **binary search tree** (BST) is a binary tree with one rule for every node: all values on the **left** are smaller, and all values on the **right** are bigger.',
        gu: '**Binary search tree** (BST) એવું binary tree છે જેમાં દરેક node માટે એક નિયમ છે: **left** બાજુની બધી values નાની, અને **right** બાજુની બધી values મોટી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A sorted array is fast to search but slow to insert into, because items must shift. A BST gives both: at each node you throw away one whole side, and a new item just hangs at an empty place.',
        gu: 'Sorted array માં શોધવું ઝડપી છે પણ ઉમેરવું ધીમું, કારણ કે items ખસેડવી પડે છે. BST બંને આપે છે: દરેક node પર તમે એક આખી બાજુ છોડી દો છો, અને નવી item ખાલી જગ્યાએ લટકાવી દેવાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In the "guess my number" game you say 50, hear "higher", then say 75. Every answer removes half of the choices. A balanced BST works the same way.',
        gu: '"મારો નંબર શોધો" રમતમાં તમે 50 બોલો, "મોટો" સાંભળો, પછી 75 બોલો. દરેક જવાબ અડધા વિકલ્પો કાઢી નાખે છે. Balanced BST પણ આમ જ કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Start at the root. If the value you want is smaller, go left. If it is bigger, go right. Stop when you find it or reach `null`. The work depends on the **height** `h` of the tree.',
        gu: 'Root થી શરૂ કરો. જોઈતી value નાની હોય તો left જાઓ. મોટી હોય તો right. મળી જાય કે `null` આવે ત્યારે અટકો. કામ tree ની **height** `h` પર આધાર રાખે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Tree shape', gu: 'Tree નો આકાર' },
        { en: 'Height', gu: 'Height' },
        { en: 'Search, insert, delete', gu: 'Search, insert, delete' },
      ],
      rows: [
        [{ en: 'Balanced', gu: 'Balanced' }, { en: 'about log n', gu: 'આશરે log n' }, { en: 'O(log n)', gu: 'O(log n)' }],
        [{ en: 'Skewed (like a line)', gu: 'Skewed (લાઇન જેવું)' }, { en: 'n', gu: 'n' }, { en: 'O(n)', gu: 'O(n)' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it when you need data in order **and** it keeps changing: ranges, nearest values, next and previous.', gu: 'Data ક્રમમાં જોઈએ **અને** બદલાતો રહે ત્યારે વાપરો: ranges, નજીકની values, આગળની અને પાછળની.' },
        { en: '**Mistake**: inserting already sorted data into a plain BST. It becomes a long line and gets slow.', gu: '**ભૂલ**: પહેલેથી sorted data સાદા BST માં ઉમેરવો. તે લાંબી લાઇન બની જાય છે અને ધીમું પડે છે.' },
        { en: '**Mistake**: checking only the direct children to validate a BST. The rule is about the whole side.', gu: '**ભૂલ**: BST ચકાસવા ફક્ત સીધા children જોવા. નિયમ આખી બાજુ માટે છે.' },
        { en: 'In real C# code use `SortedSet` or `SortedDictionary`. They are balanced trees.', gu: 'અસલી C# કોડમાં `SortedSet` કે `SortedDictionary` વાપરો. તે balanced trees છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Insert and read in order', gu: 'ઉદાહરણ 1: ઉમેરો અને ક્રમમાં વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'An in-order walk (left, node, right) of a BST gives the values sorted. The walk is O(n).',
        gu: 'BST નો in-order walk (left, node, right) values ક્રમમાં આપે છે. Walk O(n) છે.',
      },
    },
    {
      type: 'code',
      code: `Node? root = null;
foreach (var v in new[] { 50, 30, 70, 20, 40, 80 })
{
    root = Insert(root, v);
}

Print(root);
Console.WriteLine();

Node Insert(Node? node, int value)
{
    if (node == null) return new Node { Value = value };

    if (value < node.Value) node.Left = Insert(node.Left, value);
    else if (value > node.Value) node.Right = Insert(node.Right, value);

    return node;
}

void Print(Node? node)
{
    if (node == null) return;
    Print(node.Left);
    Console.Write($"{node.Value} ");
    Print(node.Right);
}

class Node
{
    public int Value;
    public Node? Left, Right;
}`,
      output: `20 30 40 50 70 80 `,
    },
    { type: 'h', text: { en: 'Example 2: Search and show the path', gu: 'ઉદાહરણ 2: શોધો અને રસ્તો બતાવો' } },
    {
      type: 'p',
      text: {
        en: 'Search needs no recursion and only O(1) extra space. It takes O(h) time.',
        gu: 'Search માં recursion ની જરૂર નથી અને વધારાની space ફક્ત O(1). O(h) time લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `var root = new Node(50,
    new Node(30, new Node(20), new Node(40)),
    new Node(70, new Node(60), new Node(80)));

Search(root, 60);
Search(root, 35);

void Search(Node? node, int target)
{
    var path = new List<int>();

    while (node != null && node.Value != target)
    {
        path.Add(node.Value);
        node = target < node.Value ? node.Left : node.Right;
    }

    if (node != null) path.Add(node.Value);
    var answer = node != null ? "found" : "not found";
    Console.WriteLine($"{target}: {string.Join(" -> ", path)} ({answer})");
}

record Node(int Value, Node? Left = null, Node? Right = null);`,
      output: `60: 50 -> 70 -> 60 (found)
35: 50 -> 30 -> 40 (not found)`,
    },
    { type: 'h', text: { en: 'Example 3: Smallest, largest and floor', gu: 'ઉદાહરણ 3: સૌથી નાની, સૌથી મોટી અને floor' } },
    {
      type: 'p',
      text: {
        en: 'The smallest value is at the far left, the largest at the far right. The **floor** of `x` is the biggest value that is not above `x`. All three are O(h).',
        gu: 'સૌથી નાની value સૌથી ડાબે, સૌથી મોટી સૌથી જમણે હોય છે. `x` નો **floor** એટલે `x` થી વધુ ન હોય એવી સૌથી મોટી value. ત્રણેય O(h) છે.',
      },
    },
    {
      type: 'code',
      code: `var prices = new Node(500,
    new Node(200, new Node(100), new Node(350)),
    new Node(800, new Node(650), new Node(999)));

var low = prices;
while (low.Left != null) low = low.Left;

var high = prices;
while (high.Right != null) high = high.Right;

Console.WriteLine($"Cheapest: {low.Value}, costliest: {high.Value}");
Console.WriteLine($"Best under 700: {Floor(prices, 700)}");
Console.WriteLine($"Best under 400: {Floor(prices, 400)}");

int? Floor(Node? node, int limit)
{
    int? best = null;
    while (node != null)
    {
        if (node.Value <= limit)
        {
            best = node.Value;
            node = node.Right;
        }
        else
        {
            node = node.Left;
        }
    }
    return best;
}

record Node(int Value, Node? Left = null, Node? Right = null);`,
      output: `Cheapest: 100, costliest: 999
Best under 700: 650
Best under 400: 350`,
    },
    { type: 'h', text: { en: 'Example 4: Delete a node', gu: 'ઉદાહરણ 4: Node delete કરો' } },
    {
      type: 'p',
      text: {
        en: 'With no child or one child, the node is replaced by that child. With two children, copy the smallest value of the right side into the node, then delete that value from the right side. Time is O(h).',
        gu: 'Child ન હોય કે એક હોય તો node ની જગ્યાએ તે child આવે છે. બે children હોય તો right બાજુની સૌથી નાની value node માં copy કરો, પછી તેને right બાજુમાંથી કાઢો. Time O(h) છે.',
      },
    },
    {
      type: 'code',
      code: `Node? root = null;
foreach (var v in new[] { 50, 30, 70, 20, 40, 60, 80 })
{
    root = Insert(root, v);
}

foreach (var v in new[] { 20, 30, 50 })
{
    root = Delete(root, v);
    Console.WriteLine($"Deleted {v}: {string.Join(" ", Sorted(root))} (root {root!.Value})");
}

Node Insert(Node? node, int value)
{
    if (node == null) return new Node { Value = value };
    if (value < node.Value) node.Left = Insert(node.Left, value);
    else node.Right = Insert(node.Right, value);
    return node;
}

Node? Delete(Node? node, int value)
{
    if (node == null) return null;

    if (value < node.Value) node.Left = Delete(node.Left, value);
    else if (value > node.Value) node.Right = Delete(node.Right, value);
    else
    {
        if (node.Left == null) return node.Right;
        if (node.Right == null) return node.Left;

        var next = node.Right;
        while (next.Left != null) next = next.Left;

        node.Value = next.Value;
        node.Right = Delete(node.Right, next.Value);
    }

    return node;
}

IEnumerable<int> Sorted(Node? node) =>
    node == null ? [] : Sorted(node.Left).Append(node.Value).Concat(Sorted(node.Right));

class Node
{
    public int Value;
    public Node? Left, Right;
}`,
      output: `Deleted 20: 30 40 50 60 70 80 (root 50)
Deleted 30: 40 50 60 70 80 (root 50)
Deleted 50: 40 60 70 80 (root 60)`,
    },
    { type: 'h', text: { en: 'Example 5: Appointment slots with SortedSet', gu: 'ઉદાહરણ 5: SortedSet થી appointment slots' } },
    {
      type: 'p',
      text: {
        en: 'A clinic stores free times as numbers like 930 for 9:30. `SortedSet` is a balanced search tree, so `Add` and `Remove` are O(log n). `GetViewBetween` reads only one range.',
        gu: 'Clinic ખાલી times ને 930 (એટલે 9:30) જેવા numbers રૂપે રાખે છે. `SortedSet` balanced search tree છે, એટલે `Add` અને `Remove` O(log n) છે. `GetViewBetween` ફક્ત એક range વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `var free = new SortedSet<int> { 1100, 930, 1600, 1000, 1430 };

Console.WriteLine($"All free: {string.Join(", ", free)}");
Console.WriteLine($"Earliest: {free.Min}");

var morning = free.GetViewBetween(900, 1200);
Console.WriteLine($"Morning: {string.Join(", ", morning)}");

free.Remove(930);
free.Add(1130);

var next = free.GetViewBetween(1015, 2000).Min;
Console.WriteLine($"Next after 10:15: {next}");`,
      output: `All free: 930, 1000, 1100, 1430, 1600
Earliest: 930
Morning: 930, 1000, 1100
Next after 10:15: 1100`,
    },
    {
      type: 'tip',
      text: {
        en: 'Need only "is it there?" Use a `HashSet`. Need order or ranges too? Use a `SortedSet`.',
        gu: 'ફક્ત "છે કે નહીં?" જાણવું હોય તો `HashSet` વાપરો. ક્રમ કે range પણ જોઈએ તો `SortedSet` વાપરો.',
      },
    },
  ],
  questions: [],
};
