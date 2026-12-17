import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-binary-trees',
  title: { en: 'Binary Trees', gu: 'Binary Trees' },
  summary: { en: 'Store data as parents and children, and visit every node in different orders.', gu: 'Data ને parent અને children રૂપે રાખો, અને દરેક node ને જુદા જુદા ક્રમમાં જુઓ.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **tree** is made of **nodes** joined from top to bottom. In a **binary tree** each node has at most two children, called **left** and **right**. The top node is the **root**, and a node with no children is a **leaf**.',
        gu: '**Tree** ઉપરથી નીચે જોડાયેલા **nodes** નું બનેલું હોય છે. **Binary tree** માં દરેક node ને વધુમાં વધુ બે children હોય છે, જેને **left** અને **right** કહે છે. સૌથી ઉપરનો node **root** છે, અને children વગરનો node **leaf** છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'An array or list is a straight line. Some data is not a line: folders, menus, categories, or a maths expression. A tree shows "this belongs under that". It is also the base for search trees and heaps.',
        gu: 'Array કે list સીધી લાઇન છે. કેટલોક data લાઇન જેવો નથી: folders, menus, categories કે ગણિતનો expression. Tree બતાવે છે કે "આ તેની નીચે આવે છે". Search trees અને heaps નો પાયો પણ તે જ છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a knockout cricket tournament chart. The final is at the top, it comes from two semi-finals, and each semi-final comes from two earlier matches.',
        gu: 'Knockout cricket tournament નો chart વિચારો. Final ઉપર છે, તે બે semi-finals માંથી આવે છે, અને દરેક semi-final પહેલાંની બે matches માંથી.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Each node keeps a value and two references. Most tree work uses **recursion**: solve the left side, solve the right side, then join the answers. The **height** is the number of nodes on the longest path from the root to a leaf.',
        gu: 'દરેક node એક value અને બે references રાખે છે. Tree નું મોટાભાગનું કામ **recursion** થી થાય છે: ડાબી બાજુ ઉકેલો, જમણી બાજુ ઉકેલો, પછી જવાબ જોડો. Root થી leaf સુધીના સૌથી લાંબા રસ્તા પરના nodes ની સંખ્યા **height** છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Traversal', gu: 'Traversal' },
        { en: 'Order', gu: 'ક્રમ' },
        { en: 'Common use', gu: 'સામાન્ય ઉપયોગ' },
      ],
      rows: [
        [{ en: 'Pre-order', gu: 'Pre-order' }, { en: 'Node, left, right', gu: 'Node, left, right' }, { en: 'Copy or print a structure.', gu: 'Structure copy કે print કરવા.' }],
        [{ en: 'In-order', gu: 'In-order' }, { en: 'Left, node, right', gu: 'Left, node, right' }, { en: 'Sorted output from a search tree.', gu: 'Search tree માંથી sorted output.' }],
        [{ en: 'Post-order', gu: 'Post-order' }, { en: 'Left, right, node', gu: 'Left, right, node' }, { en: 'When children must be finished first.', gu: 'Children પહેલાં પૂરા કરવા પડે ત્યારે.' }],
        [{ en: 'Level-order', gu: 'Level-order' }, { en: 'Level by level', gu: 'Level પ્રમાણે' }, { en: 'Find the nearest item, using a queue.', gu: 'Queue વાપરીને સૌથી નજીકની item શોધવા.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use a tree when data has a parent-child shape.', gu: 'Data નો આકાર parent-child હોય ત્યારે tree વાપરો.' },
        { en: '**Mistake**: forgetting the `null` check. It is the stop condition of the recursion.', gu: '**ભૂલ**: `null` check ભૂલી જવો. તે recursion અટકવાની condition છે.' },
        { en: '**Mistake**: assuming a binary tree is sorted. Only a binary **search** tree has that rule.', gu: '**ભૂલ**: binary tree ને sorted માનવું. એ નિયમ ફક્ત binary **search** tree માં હોય છે.' },
        { en: '**Mistake**: using recursion on a very deep tree. It can cause a stack overflow.', gu: '**ભૂલ**: ખૂબ ઊંડા tree પર recursion વાપરવું. તેનાથી stack overflow થઈ શકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Build a tree and count nodes', gu: 'ઉદાહરણ 1: Tree બનાવો અને nodes ગણો' } },
    {
      type: 'p',
      text: {
        en: 'A node is a small record. Counting visits every node once: O(n) time, and O(h) space for the recursion, where `h` is the height.',
        gu: 'Node એક નાનો record છે. ગણતરી દરેક node ને એક વાર જુએ છે: O(n) time, અને recursion માટે O(h) space, જ્યાં `h` height છે.',
      },
    },
    {
      type: 'code',
      code: `var root = new Node(1,
    new Node(2, new Node(4), new Node(5)),
    new Node(3));

Console.WriteLine($"Root: {root.Value}");
Console.WriteLine($"Nodes: {Count(root)}");

int Count(Node? node)
{
    if (node == null) return 0;
    return 1 + Count(node.Left) + Count(node.Right);
}

record Node(int Value, Node? Left = null, Node? Right = null);`,
      output: `Root: 1
Nodes: 5`,
    },
    { type: 'h', text: { en: 'Example 2: Height and leaves', gu: 'ઉદાહરણ 2: Height અને leaves' } },
    {
      type: 'p',
      text: {
        en: 'The height of a node is 1 plus the taller of its two sides. A leaf has both sides `null`. Both functions run in O(n) time.',
        gu: 'Node ની height એટલે 1 વત્તા બે બાજુમાંથી જે ઊંચી હોય તે. Leaf ની બંને બાજુ `null` હોય છે. બંને functions O(n) time માં ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `var root = new Node("A",
    new Node("B", new Node("D"), new Node("E", new Node("F"))),
    new Node("C"));

Console.WriteLine($"Height: {Height(root)}");
Console.WriteLine($"Leaves: {string.Join(" ", Leaves(root))}");

int Height(Node? node)
{
    if (node == null) return 0;
    return 1 + Math.Max(Height(node.Left), Height(node.Right));
}

IEnumerable<string> Leaves(Node? node)
{
    if (node == null) return [];
    if (node.Left == null && node.Right == null) return [node.Value];
    return Leaves(node.Left).Concat(Leaves(node.Right));
}

record Node(string Value, Node? Left = null, Node? Right = null);`,
      output: `Height: 4
Leaves: D F C`,
    },
    { type: 'h', text: { en: 'Example 3: Three depth-first orders', gu: 'ઉદાહરણ 3: ત્રણ depth-first ક્રમ' } },
    {
      type: 'p',
      text: {
        en: 'The code is the same. Only the place where we print the node changes. Each traversal is O(n) time.',
        gu: 'કોડ સરખો છે. ફક્ત node ક્યાં print કરીએ તે જગ્યા બદલાય છે. દરેક traversal O(n) time છે.',
      },
    },
    {
      type: 'code',
      code: `var root = new Node(1,
    new Node(2, new Node(4), new Node(5)),
    new Node(3));

foreach (var order in new[] { "pre", "in", "post" })
{
    var seen = new List<int>();
    Walk(root, order, seen);
    Console.WriteLine($"{order}: {string.Join(" ", seen)}");
}

void Walk(Node? node, string order, List<int> seen)
{
    if (node == null) return;

    if (order == "pre") seen.Add(node.Value);
    Walk(node.Left, order, seen);
    if (order == "in") seen.Add(node.Value);
    Walk(node.Right, order, seen);
    if (order == "post") seen.Add(node.Value);
}

record Node(int Value, Node? Left = null, Node? Right = null);`,
      output: `pre: 1 2 4 5 3
in: 4 2 5 1 3
post: 4 5 2 3 1`,
    },
    { type: 'h', text: { en: 'Example 4: Level by level with a queue', gu: 'ઉદાહરણ 4: Queue થી level પ્રમાણે' } },
    {
      type: 'p',
      text: {
        en: 'Take a node from the queue, print it, and add its children at the back. It takes O(n) time and O(w) space, where `w` is the widest level.',
        gu: 'Queue માંથી node લો, print કરો, અને તેના children પાછળ ઉમેરો. O(n) time અને O(w) space લાગે છે, જ્યાં `w` સૌથી પહોળું level છે.',
      },
    },
    {
      type: 'code',
      code: `var company = new Node("CEO",
    new Node("Tech Head", new Node("Developer"), new Node("Tester")),
    new Node("Sales Head", new Node("Executive")));

var queue = new Queue<Node>();
queue.Enqueue(company);
int level = 1;

while (queue.Count > 0)
{
    int size = queue.Count;
    var names = new List<string>();

    for (int i = 0; i < size; i++)
    {
        var node = queue.Dequeue();
        names.Add(node.Name);

        if (node.Left != null) queue.Enqueue(node.Left);
        if (node.Right != null) queue.Enqueue(node.Right);
    }

    Console.WriteLine($"Level {level++}: {string.Join(", ", names)}");
}

record Node(string Name, Node? Left = null, Node? Right = null);`,
      output: `Level 1: CEO
Level 2: Tech Head, Sales Head
Level 3: Developer, Tester, Executive`,
    },
    { type: 'h', text: { en: 'Example 5: Calculate an expression tree', gu: 'ઉદાહરણ 5: Expression tree ની ગણતરી' } },
    {
      type: 'p',
      text: {
        en: 'Calculators and compilers store a formula as a tree. We need the answers of both children before we can use the operator, so this is a post-order walk. It takes O(n) time.',
        gu: 'Calculators અને compilers formula ને tree રૂપે રાખે છે. Operator વાપરતા પહેલાં બંને children ના જવાબ જોઈએ, એટલે આ post-order walk છે. O(n) time લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `var bill = new Node("-",
    new Node("*", new Node("120"), new Node("3")),
    new Node("+", new Node("40"), new Node("10")));

Console.WriteLine($"{Show(bill)} = {Solve(bill)}");

int Solve(Node node)
{
    if (node.Left == null || node.Right == null) return int.Parse(node.Value);

    int left = Solve(node.Left);
    int right = Solve(node.Right);

    return node.Value switch
    {
        "+" => left + right,
        "-" => left - right,
        "*" => left * right,
        _ => left / right,
    };
}

string Show(Node node)
{
    if (node.Left == null || node.Right == null) return node.Value;
    return $"({Show(node.Left)} {node.Value} {Show(node.Right)})";
}

record Node(string Value, Node? Left = null, Node? Right = null);`,
      output: `((120 * 3) - (40 + 10)) = 310`,
    },
    {
      type: 'tip',
      text: {
        en: 'For almost any tree problem, first ask: "What do I return for `null`, and how do I join the left and right answers?"',
        gu: 'લગભગ દરેક tree problem માં પહેલાં પૂછો: "`null` માટે શું return કરવું, અને left અને right ના જવાબ કેવી રીતે જોડવા?"',
      },
    },
  ],
  questions: [],
};
