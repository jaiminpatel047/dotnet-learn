import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-fast-slow-pointers',
  title: { en: 'Fast and Slow Pointers', gu: 'Fast and Slow Pointers' },
  summary: {
    en: 'Move two pointers at different speeds to find loops and middle points without extra memory.',
    gu: 'વધારાની memory વગર loop અને વચ્ચેનું સ્થાન શોધવા બે pointers ને જુદી ઝડપે ચલાવો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'We walk through a sequence with two pointers. The **slow** pointer moves one step at a time and the **fast** pointer moves two steps. It is also called the **tortoise and hare** method, or Floyd\'s cycle detection.',
        gu: 'આપણે બે pointers થી ક્રમમાં આગળ વધીએ છીએ. **Slow** pointer એક વખતમાં એક પગલું અને **fast** pointer બે પગલાં ચાલે છે. તેને **tortoise and hare** રીત અથવા Floyd નું cycle detection પણ કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A linked list has no index and may even point back to itself. Remembering every visited node in a `HashSet` needs **O(n)** memory. Two speeds answer the same questions with **O(1)** memory.',
        gu: 'Linked list માં index હોતો નથી અને તે પોતાના જ કોઈ node તરફ પાછી વળી શકે છે. જોયેલા દરેક node ને `HashSet` માં રાખવા **O(n)** memory જોઈએ. બે ઝડપથી એ જ જવાબ **O(1)** memory માં મળે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Two runners start together. On a straight road the faster one simply reaches the end. On a circular track the faster one comes around and catches the slower one from behind.',
        gu: 'બે દોડવીર સાથે શરૂ કરે છે. સીધા રસ્તા પર ઝડપી દોડવીર છેડે પહોંચી જાય છે. ગોળ track પર તે ફરીને ધીમા દોડવીરને પાછળથી પકડી પાડે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'If `fast` reaches `null`, there is **no cycle**.', gu: '`fast` જો `null` પર પહોંચે, તો **cycle નથી**.' },
        { en: 'Inside a cycle the gap between them changes by one node on every round, so they **must meet**.', gu: 'Cycle ની અંદર બંને વચ્ચેનું અંતર દરેક ચક્કરે એક node બદલાય છે, એટલે તેઓ **મળે જ છે**.' },
        { en: 'When `fast` reaches the end of a normal list, `slow` is at the **middle**.', gu: 'સાદી list માં `fast` છેડે પહોંચે ત્યારે `slow` **વચ્ચે** હોય છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for cycles, the middle of a list, and any rule that turns one value into the next value again and again.', gu: 'Cycle, list નો વચ્ચેનો node, અથવા એક value પરથી વારંવાર આગળની value બનાવતા નિયમ માટે વાપરો.' },
        { en: 'Check both `fast` and `fast.Next` before jumping two steps, or you get a `NullReferenceException`.', gu: 'બે પગલાં કૂદતા પહેલાં `fast` અને `fast.Next` બંને ચકાસો, નહીંતર `NullReferenceException` આવે છે.' },
        { en: 'Compare **nodes**, not values. Two different nodes can hold the same value.', gu: 'Values નહીં, **nodes** સરખાવો. બે જુદા nodes માં એક જ value હોઈ શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Find the middle node', gu: 'ઉદાહરણ 1: વચ્ચેનો node શોધો' } },
    {
      type: 'p',
      text: {
        en: 'One pass is enough. We do not need to count the list first. **O(n)** time, **O(1)** space.',
        gu: 'એક જ ફેરો પૂરતો છે. પહેલાં list ગણવાની જરૂર નથી. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `Node? head = null;
for (int i = 7; i >= 1; i--)
{
    head = new Node(i * 10) { Next = head };
}

Node? slow = head;
Node? fast = head;

while (fast != null && fast.Next != null)
{
    slow = slow!.Next;
    fast = fast.Next.Next;
}

Console.WriteLine($"Middle: {slow!.Value}");

class Node(int value)
{
    public int Value = value;
    public Node? Next;
}`,
      output: `Middle: 40`,
    },
    { type: 'h', text: { en: 'Example 2: Does the list have a cycle?', gu: 'ઉદાહરણ 2: List માં cycle છે?' } },
    {
      type: 'p',
      text: {
        en: 'We check a chain of pages before and after someone links the last page back to an earlier one. **O(n)** time, **O(1)** space.',
        gu: 'છેલ્લું page કોઈ આગળના page સાથે જોડાય તે પહેલાં અને પછી આપણે pages ની સાંકળ ચકાસીએ છીએ. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `var home = new Node("Home");
var shop = new Node("Shop");
var cart = new Node("Cart");
var pay = new Node("Pay");

home.Next = shop;
shop.Next = cart;
cart.Next = pay;

Console.WriteLine($"Cycle before: {HasCycle(home)}");

pay.Next = shop;
Console.WriteLine($"Cycle after: {HasCycle(home)}");

bool HasCycle(Node? head)
{
    Node? slow = head;
    Node? fast = head;

    while (fast?.Next != null)
    {
        slow = slow!.Next;
        fast = fast.Next.Next;

        if (slow == fast)
        {
            return true;
        }
    }

    return false;
}

class Node(string name)
{
    public string Name = name;
    public Node? Next;
}`,
      output: `Cycle before: False
Cycle after: True`,
    },
    { type: 'h', text: { en: 'Example 3: Where does the cycle start?', gu: 'ઉદાહરણ 3: Cycle ક્યાંથી શરૂ થાય છે?' } },
    {
      type: 'p',
      text: {
        en: 'After the two meet, put one pointer back at the head. Now move **both one step** at a time. The node where they meet again is the start of the cycle. **O(n)** time, **O(1)** space.',
        gu: 'બંને મળે પછી એક pointer ને પાછો head પર મૂકો. હવે **બંનેને એક એક પગલું** ચલાવો. તેઓ ફરી જે node પર મળે તે cycle ની શરૂઆત છે. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `var nodes = new Node[8];
for (int i = 0; i < nodes.Length; i++)
{
    nodes[i] = new Node(i + 1);
}

for (int i = 0; i < nodes.Length - 1; i++)
{
    nodes[i].Next = nodes[i + 1];
}

nodes[7].Next = nodes[3];

Node slow = nodes[0];
Node fast = nodes[0];

do
{
    slow = slow.Next!;
    fast = fast.Next!.Next!;
}
while (slow != fast);

Console.WriteLine($"They met at node {slow.Value}");

Node start = nodes[0];
while (start != slow)
{
    start = start.Next!;
    slow = slow.Next!;
}

int length = 1;
for (Node node = start.Next!; node != start; node = node.Next!)
{
    length++;
}

Console.WriteLine($"Cycle starts at node {start.Value}");
Console.WriteLine($"Cycle length: {length}");

class Node(int value)
{
    public int Value = value;
    public Node? Next;
}`,
      output: `They met at node 6
Cycle starts at node 4
Cycle length: 5`,
    },
    {
      type: 'p',
      text: {
        en: 'This short version assumes a cycle exists. In real code, first check as in Example 2.',
        gu: 'આ ટૂંકો code માની લે છે કે cycle છે. ખરા code માં પહેલાં ઉદાહરણ 2 ની જેમ ચકાસો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Happy number', gu: 'ઉદાહરણ 4: Happy number' } },
    {
      type: 'p',
      text: {
        en: 'Replace a number with the sum of the squares of its digits, again and again. A **happy** number reaches 1. Others fall into a loop. There is no linked list here, but the idea is the same. Time is **O(log n)**, space **O(1)**.',
        gu: 'સંખ્યાને તેના અંકોના વર્ગના સરવાળાથી વારંવાર બદલો. **Happy** સંખ્યા 1 પર પહોંચે છે. બાકીની loop માં ફસાય છે. અહીં linked list નથી, પણ વિચાર એ જ છે. Time **O(log n)**, space **O(1)**.',
      },
    },
    {
      type: 'code',
      code: `foreach (var number in new[] { 19, 7, 4, 100 })
{
    Console.WriteLine($"{number}: {(IsHappy(number) ? "happy" : "not happy")}");
}

bool IsHappy(int number)
{
    int slow = number;
    int fast = Next(number);

    while (fast != 1 && slow != fast)
    {
        slow = Next(slow);
        fast = Next(Next(fast));
    }

    return fast == 1;
}

int Next(int value)
{
    int sum = 0;

    while (value > 0)
    {
        int digit = value % 10;
        sum += digit * digit;
        value /= 10;
    }

    return sum;
}`,
      output: `19: happy
7: happy
4: not happy
100: happy`,
    },
    { type: 'h', text: { en: 'Example 5: Find the token given twice', gu: 'ઉદાહરણ 5: બે વાર અપાયેલો token શોધો' } },
    {
      type: 'p',
      text: {
        en: 'There are `n + 1` tokens numbered from 1 to `n`, so one number repeats. We may not change the array. Treat each value as "the next index to visit". The repeated value is where the cycle begins. **O(n)** time, **O(1)** space.',
        gu: '1 થી `n` નંબરવાળા `n + 1` tokens છે, એટલે કોઈ એક નંબર દોહરાય છે. Array બદલવાની છૂટ નથી. દરેક value ને "આગળ જવાનો index" માનો. દોહરાતી value એ cycle ની શરૂઆત છે. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] tokens = { 4, 6, 1, 5, 3, 2, 3 };

int slow = 0;
int fast = 0;

do
{
    slow = tokens[slow];
    fast = tokens[tokens[fast]];
}
while (slow != fast);

slow = 0;
while (slow != fast)
{
    slow = tokens[slow];
    fast = tokens[fast];
}

Console.WriteLine($"Token {slow} was given twice");`,
      output: `Token 3 was given twice`,
    },
    {
      type: 'tip',
      text: {
        en: 'When a question says "without extra memory" and the data can repeat in a loop, think of fast and slow pointers.',
        gu: 'પ્રશ્નમાં "વધારાની memory વગર" લખ્યું હોય અને data loop માં ફરી શકે, ત્યારે fast and slow pointers વિચારો.',
      },
    },
  ],
  questions: [],
};
