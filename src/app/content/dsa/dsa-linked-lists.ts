import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-linked-lists',
  title: { en: 'Linked Lists', gu: 'Linked Lists' },
  summary: {
    en: 'Join separate nodes with links so that adding and removing becomes cheap.',
    gu: 'અલગ-અલગ nodes ને links થી જોડો, જેથી ઉમેરવું અને કાઢવું સસ્તું બને.',
  },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **linked list** is a chain of **nodes**. Each node holds a value and a link called `Next` to the following node. The first node is the **head**, and the last one links to `null`. A **doubly linked list** also links backwards.',
        gu: '**Linked list** એટલે **nodes** ની સાંકળ. દરેક node માં value અને આગળના node ની `Next` નામની link હોય છે. પહેલો node **head** કહેવાય, અને છેલ્લાની link `null` હોય છે. **Doubly linked list** માં પાછળની link પણ હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'In an array, inserting at the front moves every item. In a linked list you only change a link or two. The price is that you cannot jump to an index; you must walk there.',
        gu: 'Array માં શરૂઆતમાં ઉમેરવા બધી items ખસેડવી પડે. Linked list માં ફક્ત એક-બે links બદલવી પડે. કિંમત એ છે કે index પર સીધા કૂદી શકાતું નથી; ચાલીને પહોંચવું પડે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a treasure hunt each paper tells you only where the next paper is. To add a new stop, you change one paper to point to it.',
        gu: 'ખજાનાની શોધની રમતમાં દરેક ચિઠ્ઠી ફક્ત આગળની ચિઠ્ઠી ક્યાં છે તે કહે છે. નવો પડાવ ઉમેરવા એક ચિઠ્ઠીમાં સરનામું બદલો.',
      },
    },
    { type: 'h', text: { en: 'Array compared with linked list', gu: 'Array અને linked list ની સરખામણી' } },
    {
      type: 'table',
      head: [
        { en: 'Operation', gu: 'Operation' },
        { en: 'Array', gu: 'Array' },
        { en: 'Linked list', gu: 'Linked list' },
      ],
      rows: [
        [{ en: 'Read item at index i', gu: 'index i વાળી item વાંચવી' }, { en: 'O(1)', gu: 'O(1)' }, { en: 'O(n)', gu: 'O(n)' }],
        [{ en: 'Insert at the front', gu: 'શરૂઆતમાં ઉમેરવું' }, { en: 'O(n)', gu: 'O(n)' }, { en: 'O(1)', gu: 'O(1)' }],
        [{ en: 'Delete a node you already hold', gu: 'હાથમાં હોય તે node કાઢવો' }, { en: 'O(n)', gu: 'O(n)' }, { en: 'O(1) if doubly linked', gu: 'Doubly linked હોય તો O(1)' }],
        [{ en: 'Search a value', gu: 'Value શોધવી' }, { en: 'O(n)', gu: 'O(n)' }, { en: 'O(n)', gu: 'O(n)' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it when you add and remove often and rarely need an index. Otherwise `List<T>` is usually faster.', gu: 'વારંવાર ઉમેરવું-કાઢવું હોય અને index ભાગ્યે જ જોઈએ ત્યારે વાપરો. નહીં તો `List<T>` મોટે ભાગે ઝડપી હોય છે.' },
        { en: 'Changing a link before saving the old one loses the rest of the list.', gu: 'જૂની link સાચવ્યા પહેલાં બદલી નાખશો તો બાકીની list ખોવાઈ જશે.' },
        { en: 'Forgetting the special cases: an empty list, and removing the head.', gu: 'ખાસ કિસ્સા ભૂલી જવા: ખાલી list, અને head કાઢવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Make nodes and walk them', gu: 'ઉદાહરણ 1: Nodes બનાવો અને તેના પર ફરો' } },
    {
      type: 'p',
      text: {
        en: 'We start at the head and follow `Next` until `null`. **O(n)** time, **O(1)** extra space.',
        gu: 'Head થી શરૂ કરીને `null` આવે ત્યાં સુધી `Next` પર ચાલીએ છીએ. **O(n)** time, **O(1)** વધારાની space.',
      },
    },
    {
      type: 'code',
      code: `var third = new Node(30);
var second = new Node(20) { Next = third };
var head = new Node(10) { Next = second };

for (var node = head; node != null; node = node.Next)
{
    Console.Write($"{node.Value} -> ");
}

Console.WriteLine("null");

class Node
{
    public Node(int value)
    {
        Value = value;
    }

    public int Value { get; }
    public Node? Next { get; set; }
}`,
      output: `10 -> 20 -> 30 -> null`,
    },
    { type: 'h', text: { en: 'Example 2: Insert at the front and the end', gu: 'ઉદાહરણ 2: શરૂઆતમાં અને છેડે ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'Adding at the front is **O(1)**. Because we also keep a `tail` link, adding at the end is **O(1)** too.',
        gu: 'શરૂઆતમાં ઉમેરવું **O(1)** છે. આપણે `tail` link પણ રાખી છે, એટલે છેડે ઉમેરવું પણ **O(1)** છે.',
      },
    },
    {
      type: 'code',
      code: `Node? head = null;
Node? tail = null;

AddLast("B");
AddLast("C");
AddFirst("A");

for (var node = head; node != null; node = node.Next)
{
    Console.WriteLine(node.Name);
}

void AddFirst(string name)
{
    var node = new Node(name) { Next = head };
    head = node;
    tail ??= node;
}

void AddLast(string name)
{
    var node = new Node(name);

    if (tail == null)
    {
        head = tail = node;
        return;
    }

    tail.Next = node;
    tail = node;
}

class Node(string name)
{
    public string Name { get; } = name;
    public Node? Next { get; set; }
}`,
      output: `A
B
C`,
    },
    { type: 'h', text: { en: 'Example 3: Remove a value', gu: 'ઉદાહરણ 3: એક value કાઢો' } },
    {
      type: 'p',
      text: {
        en: 'A **dummy** node before the head means removing the first item needs no special code. **O(n)** time to find it, **O(1)** space.',
        gu: 'Head ની આગળ એક **dummy** node રાખવાથી પહેલી item કાઢવા અલગ code લખવો પડતો નથી. શોધવામાં **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `Node? head = new Node(5, new Node(8, new Node(13, null)));

head = Remove(head, 8);
Print(head);

head = Remove(head, 5);
Print(head);

Node? Remove(Node? start, int value)
{
    var dummy = new Node(0, start);
    var previous = dummy;

    while (previous.Next != null)
    {
        if (previous.Next.Value == value)
        {
            previous.Next = previous.Next.Next;
            break;
        }

        previous = previous.Next;
    }

    return dummy.Next;
}

void Print(Node? node)
{
    var values = new List<int>();

    for (; node != null; node = node.Next)
    {
        values.Add(node.Value);
    }

    Console.WriteLine(string.Join(" -> ", values));
}

class Node(int value, Node? next)
{
    public int Value { get; } = value;
    public Node? Next { get; set; } = next;
}`,
      output: `5 -> 13
13`,
    },
    { type: 'h', text: { en: 'Example 4: Reverse the list', gu: 'ઉદાહરણ 4: List ઊલટી કરો' } },
    {
      type: 'p',
      text: {
        en: 'Walk once and turn each link backwards, saving the next node first. **O(n)** time, **O(1)** space.',
        gu: 'એક વાર ફરો અને દરેક link પાછળ તરફ વાળો, પહેલાં આગળનો node સાચવી લો. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `Node? head = new Node(1, new Node(2, new Node(3, new Node(4, null))));
Node? previous = null;

while (head != null)
{
    Node? next = head.Next;
    head.Next = previous;
    previous = head;
    head = next;
}

for (var node = previous; node != null; node = node.Next)
{
    Console.Write($"{node.Value} ");
}

Console.WriteLine();

class Node(int value, Node? next)
{
    public int Value { get; } = value;
    public Node? Next { get; set; } = next;
}`,
      output: `4 3 2 1 `,
    },
    { type: 'h', text: { en: 'Example 5: A music playlist', gu: 'ઉદાહરણ 5: Music playlist' } },
    {
      type: 'p',
      text: {
        en: 'C# has `LinkedList<T>`, which is doubly linked. With a node in hand, adding next to it or removing it is **O(1)**. `Find` still costs O(n).',
        gu: 'C# માં `LinkedList<T>` તૈયાર છે, જે doubly linked છે. Node હાથમાં હોય તો તેની બાજુમાં ઉમેરવું કે તેને કાઢવો **O(1)** છે. `Find` માં હજી O(n) લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `var playlist = new LinkedList<string>(new[] { "Intro", "Garba", "Outro" });

LinkedListNode<string> current = playlist.Find("Garba")!;

playlist.AddAfter(current, "Bhajan");
playlist.AddBefore(current, "Folk");
Console.WriteLine(string.Join(", ", playlist));

Console.WriteLine($"Previous: {current.Previous!.Value}");
Console.WriteLine($"Next: {current.Next!.Value}");

playlist.Remove(current);
Console.WriteLine(string.Join(", ", playlist));`,
      output: `Intro, Folk, Garba, Bhajan, Outro
Previous: Folk
Next: Bhajan
Intro, Folk, Bhajan, Outro`,
    },
    {
      type: 'tip',
      text: {
        en: 'Draw boxes and arrows before writing the code. Change the arrows on paper in the same order as in your program.',
        gu: 'Code લખતા પહેલાં ખોખાં અને તીર દોરો. Program માં જે ક્રમમાં લખો તે જ ક્રમમાં કાગળ પર તીર બદલો.',
      },
    },
  ],
  questions: [],
};
