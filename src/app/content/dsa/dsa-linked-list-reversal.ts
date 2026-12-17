import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-linked-list-reversal',
  title: { en: 'Linked List Reversal', gu: 'Linked List Reversal' },
  summary: {
    en: 'Turn links around in place to reverse a whole list, a part of it, or blocks inside it.',
    gu: 'આખી list, તેનો એક ભાગ કે અંદરના blocks ઊલટા કરવા links ને એ જ જગ્યાએ પાછા વાળો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Reversal means changing each node\'s `Next` so that it points to the node before it. No new nodes are made. The linked lists lesson showed the basic loop. Here we build the harder variations on top of it.',
        gu: 'Reversal એટલે દરેક node નો `Next` બદલીને તેને પાછળના node તરફ વાળવો. કોઈ નવો node બનતો નથી. Linked lists lesson માં મૂળ loop જોઈ હતી. અહીં તેના પરથી અઘરા પ્રકાર બનાવીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A singly linked list cannot walk backwards. Copying values into an array works but costs **O(n)** memory. Turning the links costs **O(1)** memory.',
        gu: 'Singly linked list માં પાછળ જઈ શકાતું નથી. Values ને array માં copy કરી શકાય પણ તેમાં **O(n)** memory લાગે છે. Links વાળવામાં **O(1)** memory લાગે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Children stand in a line, each with a hand on the shoulder of the child ahead. To turn the line around, one child at a time moves the hand to the child behind. Remember who was ahead before you let go.',
        gu: 'બાળકો લાઇનમાં ઊભાં છે અને દરેકનો હાથ આગળના બાળકના ખભા પર છે. લાઇન ઊલટી કરવા દરેક બાળક વારાફરતી હાથ પાછળના બાળક પર મૂકે છે. હાથ છોડતા પહેલાં આગળ કોણ હતું તે યાદ રાખો.',
      },
    },
    { type: 'h', text: { en: 'The four moves', gu: 'ચાર પગલાં' } },
    {
      type: 'list',
      items: [
        { en: '**Save** the next node: `next = current.Next`.', gu: 'આગળનો node **સાચવો**: `next = current.Next`.' },
        { en: '**Turn** the link: `current.Next = previous`.', gu: 'Link **વાળો**: `current.Next = previous`.' },
        { en: '**Step** forward: `previous = current`, then `current = next`.', gu: 'આગળ **વધો**: `previous = current`, પછી `current = next`.' },
        { en: 'For a partial reversal, **reconnect** the two ends to the rest of the list.', gu: 'અમુક ભાગ ઊલટો કર્યો હોય તો બંને છેડા બાકીની list સાથે **ફરી જોડો**.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it when a question needs the list, or part of it, in the opposite order without extra memory.', gu: 'વધારાની memory વગર list કે તેનો ભાગ ઊલટા ક્રમમાં જોઈએ ત્યારે વાપરો.' },
        { en: 'Changing `Next` before saving it loses the rest of the list.', gu: '`Next` સાચવ્યા પહેલાં બદલવાથી બાકીની list ખોવાઈ જાય છે.' },
        { en: 'A **dummy** node placed before the head avoids special code when the head itself changes.', gu: 'Head ની પહેલાં મૂકેલો **dummy** node, head બદલાય ત્યારે ખાસ code લખવામાંથી બચાવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Reverse with recursion', gu: 'ઉદાહરણ 1: Recursion થી ઊલટું કરો' } },
    {
      type: 'p',
      text: {
        en: 'First reverse everything after the head. Then make the next node point back to the head. **O(n)** time, but **O(n)** stack space, so prefer the loop for long lists.',
        gu: 'પહેલાં head પછીનું બધું ઊલટું કરો. પછી આગળના node ને head તરફ વાળો. **O(n)** time, પણ **O(n)** stack space, એટલે લાંબી list માટે loop વધુ સારી.',
      },
    },
    {
      type: 'code',
      code: `Node? head = null;
for (int i = 5; i >= 1; i--)
{
    head = new Node(i) { Next = head };
}

for (var node = Reverse(head!); node != null; node = node.Next)
{
    Console.Write($"{node.Value} ");
}

Console.WriteLine();

Node Reverse(Node node)
{
    if (node.Next == null)
    {
        return node;
    }

    Node newHead = Reverse(node.Next);
    node.Next.Next = node;
    node.Next = null;
    return newHead;
}

class Node(int value)
{
    public int Value = value;
    public Node? Next;
}`,
      output: `5 4 3 2 1 `,
    },
    { type: 'h', text: { en: 'Example 2: Reverse only positions 3 to 6', gu: 'ઉદાહરણ 2: ફક્ત સ્થાન 3 થી 6 ઊલટા કરો' } },
    {
      type: 'p',
      text: {
        en: 'Stop just before the part. Then repeatedly take the node after `tail` and move it to the front of the part. **O(n)** time, **O(1)** space.',
        gu: 'ભાગની બરાબર પહેલાં અટકો. પછી વારંવાર `tail` પછીનો node લઈને તે ભાગની શરૂઆતમાં મૂકો. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `Node? head = null;
for (int i = 8; i >= 1; i--)
{
    head = new Node(i) { Next = head };
}

int left = 3;
int right = 6;

var dummy = new Node(0) { Next = head };
Node before = dummy;

for (int i = 1; i < left; i++)
{
    before = before.Next!;
}

Node tail = before.Next!;

for (int i = left; i < right; i++)
{
    Node moving = tail.Next!;
    tail.Next = moving.Next;
    moving.Next = before.Next;
    before.Next = moving;
}

for (var node = dummy.Next; node != null; node = node.Next)
{
    Console.Write($"{node.Value} ");
}

Console.WriteLine();

class Node(int value)
{
    public int Value = value;
    public Node? Next;
}`,
      output: `1 2 6 5 4 3 7 8 `,
    },
    { type: 'h', text: { en: 'Example 3: Reverse in groups of 3', gu: 'ઉદાહરણ 3: 3 ના groups માં ઊલટું કરો' } },
    {
      type: 'p',
      text: {
        en: 'First check that 3 nodes are left. If yes, reverse that block and join it. A short last block stays as it is. **O(n)** time, **O(1)** space.',
        gu: 'પહેલાં ચકાસો કે 3 nodes બાકી છે. હોય તો તે block ઊલટો કરીને જોડો. છેલ્લો નાનો block એમ જ રહે છે. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `Node? head = null;
for (int i = 8; i >= 1; i--)
{
    head = new Node(i) { Next = head };
}

int k = 3;
var dummy = new Node(0) { Next = head };
Node before = dummy;

while (true)
{
    Node? end = before;
    for (int i = 0; i < k && end != null; i++)
    {
        end = end.Next;
    }

    if (end == null)
    {
        break;
    }

    Node first = before.Next!;
    Node? previous = end.Next;
    Node? current = first;

    for (int i = 0; i < k; i++)
    {
        Node? next = current!.Next;
        current.Next = previous;
        previous = current;
        current = next;
    }

    before.Next = previous;
    before = first;
}

for (var node = dummy.Next; node != null; node = node.Next)
{
    Console.Write($"{node.Value} ");
}

Console.WriteLine();

class Node(int value)
{
    public int Value = value;
    public Node? Next;
}`,
      output: `3 2 1 6 5 4 7 8 `,
    },
    { type: 'h', text: { en: 'Example 4: Is the list a palindrome?', gu: 'ઉદાહરણ 4: List palindrome છે?' } },
    {
      type: 'p',
      text: {
        en: 'Find the middle with fast and slow pointers, reverse the second half, compare the halves, then reverse it back so the caller gets the list unchanged. **O(n)** time, **O(1)** space.',
        gu: 'Fast અને slow pointers થી વચ્ચેનો node શોધો, બીજો અડધો ભાગ ઊલટો કરો, બંને ભાગ સરખાવો, પછી તેને પાછો સીધો કરો જેથી list બદલાયા વગર મળે. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `Node? head = null;
foreach (var value in new[] { 1, 2, 3, 2, 1 })
{
    head = new Node(value) { Next = head };
}

Node? slow = head;
Node? fast = head;

while (fast?.Next != null)
{
    slow = slow!.Next;
    fast = fast.Next.Next;
}

Node? second = Reverse(slow);
bool same = true;

for (Node? a = head, b = second; b != null; a = a!.Next, b = b.Next)
{
    same &= a!.Value == b.Value;
}

Reverse(second);
Console.WriteLine($"Palindrome: {same}");

int length = 0;
for (var node = head; node != null; node = node.Next)
{
    length++;
}

Console.WriteLine($"Length after restore: {length}");

Node? Reverse(Node? node)
{
    Node? previous = null;

    while (node != null)
    {
        (node.Next, previous, node) = (previous, node, node.Next);
    }

    return previous;
}

class Node(int value)
{
    public int Value = value;
    public Node? Next;
}`,
      output: `Palindrome: True
Length after restore: 5`,
    },
    { type: 'h', text: { en: 'Example 5: Mix old and new in a task list', gu: 'ઉદાહરણ 5: Task list માં જૂનાં અને નવાં કામ વારાફરતી' } },
    {
      type: 'p',
      text: {
        en: 'Tasks are listed oldest first. We want: oldest, newest, second oldest, second newest, and so on. Split at the middle, reverse the second half, then weave the two. **O(n)** time, **O(1)** space.',
        gu: 'Tasks જૂનાથી નવા ક્રમમાં છે. આપણને જોઈએ: સૌથી જૂનું, સૌથી નવું, બીજું જૂનું, બીજું નવું, એમ. વચ્ચેથી કાપો, બીજો ભાગ ઊલટો કરો, પછી બંનેને વારાફરતી ગૂંથો. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `string[] tasks = { "T1", "T2", "T3", "T4", "T5", "T6", "T7" };
Node? head = null;

for (int i = tasks.Length - 1; i >= 0; i--)
{
    head = new Node(tasks[i]) { Next = head };
}

Node slow = head!;
Node? fast = head;

while (fast?.Next?.Next != null)
{
    slow = slow.Next!;
    fast = fast.Next.Next;
}

Node? second = null;
Node? current = slow.Next;
slow.Next = null;

while (current != null)
{
    (current.Next, second, current) = (second, current, current.Next);
}

Node? first = head;

while (second != null)
{
    Node? nextFirst = first!.Next;
    Node? nextSecond = second.Next;
    first.Next = second;
    second.Next = nextFirst;
    first = nextFirst;
    second = nextSecond;
}

for (var node = head; node != null; node = node.Next)
{
    Console.Write($"{node.Name} ");
}

Console.WriteLine();

class Node(string name)
{
    public string Name = name;
    public Node? Next;
}`,
      output: `T1 T7 T2 T6 T3 T5 T4 `,
    },
    {
      type: 'tip',
      text: {
        en: 'Test with 0, 1 and 2 nodes. Most reversal bugs appear at those sizes.',
        gu: '0, 1 અને 2 nodes સાથે test કરો. Reversal ના મોટા ભાગના bugs આ size પર દેખાય છે.',
      },
    },
  ],
  questions: [],
};
