import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-heaps',
  title: { en: 'Heaps and Priority Queue', gu: 'Heaps અને Priority Queue' },
  summary: { en: 'Always get the smallest or the largest item quickly, without sorting everything.', gu: 'બધું sort કર્યા વગર સૌથી નાની કે સૌથી મોટી item ઝડપથી મેળવો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **heap** is a tree in which every parent is smaller than (or equal to) its children. This is called a **min-heap**, and the smallest item is always at the top. In a **max-heap** every parent is bigger, so the largest item is at the top. A **priority queue** is a queue where the most important item leaves first, and it is usually built with a heap.',
        gu: '**Heap** એવું tree છે જેમાં દરેક parent તેના children કરતાં નાનો (અથવા સરખો) હોય છે. તેને **min-heap** કહે છે, અને સૌથી નાની item હંમેશા ઉપર હોય છે. **Max-heap** માં દરેક parent મોટો હોય છે, એટલે સૌથી મોટી item ઉપર રહે છે. **Priority queue** એવી queue છે જેમાં સૌથી મહત્વની item પહેલાં બહાર નીકળે છે, અને તે સામાન્ય રીતે heap થી બને છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If new items keep arriving and you always need the smallest one, sorting the whole list again and again is wasteful. A heap keeps only **enough** order to know the top item, so adding and removing are fast.',
        gu: 'નવી items આવતી રહે અને દર વખતે સૌથી નાની જોઈએ, તો આખી list વારંવાર sort કરવી એ બગાડ છે. Heap ફક્ત ઉપરની item ખબર પડે **એટલો જ** ક્રમ રાખે છે, એટલે ઉમેરવું અને કાઢવું ઝડપી થાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a hospital emergency room, the person who came first is not always treated first. The most serious patient goes first. That is a priority queue.',
        gu: 'Hospital ના emergency room માં જે પહેલાં આવ્યું તેનો ઇલાજ પહેલાં થાય એવું નથી. સૌથી ગંભીર દર્દી પહેલાં જાય છે. આ જ priority queue છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'A heap is a **complete** binary tree (filled level by level, left to right), so it fits neatly in an array. For the item at index `i`, the parent is at `(i - 1) / 2` and the children are at `2 * i + 1` and `2 * i + 2`.',
        gu: 'Heap એક **complete** binary tree છે (level પ્રમાણે ડાબેથી જમણે ભરાય), એટલે તે array માં સરસ રીતે બેસે છે. Index `i` વાળી item નો parent `(i - 1) / 2` પર અને children `2 * i + 1` અને `2 * i + 2` પર હોય છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Operation', gu: 'કામ' },
        { en: 'How', gu: 'કેવી રીતે' },
        { en: 'Time', gu: 'Time' },
      ],
      rows: [
        [{ en: 'Look at the top', gu: 'ઉપરની item જોવી' }, { en: 'Read index 0.', gu: 'Index 0 વાંચો.' }, { en: 'O(1)', gu: 'O(1)' }],
        [{ en: 'Add', gu: 'ઉમેરવું' }, { en: 'Put at the end, then move it up.', gu: 'છેલ્લે મૂકો, પછી ઉપર ખસેડો.' }, { en: 'O(log n)', gu: 'O(log n)' }],
        [{ en: 'Remove the top', gu: 'ઉપરની item કાઢવી' }, { en: 'Move the last item to the top, then move it down.', gu: 'છેલ્લી item ઉપર મૂકો, પછી નીચે ખસેડો.' }, { en: 'O(log n)', gu: 'O(log n)' }],
        [{ en: 'Find any other item', gu: 'બીજી કોઈ item શોધવી' }, { en: 'Check one by one.', gu: 'એક પછી એક તપાસો.' }, { en: 'O(n)', gu: 'O(n)' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for job scheduling, the "top K" items, merging sorted lists and shortest path algorithms.', gu: 'Job scheduling, "top K" items, sorted lists ભેગી કરવા અને shortest path algorithms માં વાપરો.' },
        { en: '**Mistake**: thinking a heap is fully sorted. Only the top is guaranteed.', gu: '**ભૂલ**: heap ને પૂરેપૂરું sorted માનવું. ફક્ત ઉપરની item ની ખાતરી હોય છે.' },
        { en: '**Mistake**: `PriorityQueue` in C# is a min-heap. A smaller priority number comes out first.', gu: '**ભૂલ**: C# નું `PriorityQueue` min-heap છે. નાનો priority નંબર પહેલાં બહાર આવે છે.' },
        { en: '**Mistake**: expecting items with the same priority to come out in the order they were added. That is not guaranteed.', gu: '**ભૂલ**: સરખી priority વાળી items ઉમેર્યાના ક્રમમાં જ બહાર આવશે એમ માનવું. તેની ખાતરી નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Use the built-in PriorityQueue', gu: 'ઉદાહરણ 1: તૈયાર PriorityQueue વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'Each item has a priority. `Dequeue` always gives the item with the smallest priority number. Each `Enqueue` and `Dequeue` costs O(log n).',
        gu: 'દરેક item ની priority હોય છે. `Dequeue` હંમેશા સૌથી નાના priority નંબર વાળી item આપે છે. દરેક `Enqueue` અને `Dequeue` નો ખર્ચ O(log n) છે.',
      },
    },
    {
      type: 'code',
      code: `var queue = new PriorityQueue<string, int>();

queue.Enqueue("Fever", 3);
queue.Enqueue("Heart attack", 1);
queue.Enqueue("Broken arm", 2);

Console.WriteLine($"Next: {queue.Peek()}");

while (queue.Count > 0)
{
    Console.WriteLine(queue.Dequeue());
}`,
      output: `Next: Heart attack
Heart attack
Broken arm
Fever`,
    },
    { type: 'h', text: { en: 'Example 2: Build your own min-heap', gu: 'ઉદાહરણ 2: પોતાનું min-heap બનાવો' } },
    {
      type: 'p',
      text: {
        en: '`Add` moves the new item up while it is smaller than its parent. `Pop` moves the last item down towards the smaller child. Both take O(log n) time. The heap uses O(n) space.',
        gu: '`Add` નવી item parent કરતાં નાની હોય ત્યાં સુધી તેને ઉપર લઈ જાય છે. `Pop` છેલ્લી item ને નાના child તરફ નીચે લઈ જાય છે. બંને O(log n) time લે છે. Heap O(n) space વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `var heap = new MinHeap();
foreach (var n in new[] { 7, 3, 9, 1, 5 })
{
    heap.Add(n);
}

Console.WriteLine($"Array inside: {string.Join(" ", heap.Items)}");

while (heap.Items.Count > 0)
{
    Console.Write($"{heap.Pop()} ");
}
Console.WriteLine();

class MinHeap
{
    public List<int> Items = new();

    public void Add(int value)
    {
        Items.Add(value);
        int i = Items.Count - 1;

        while (i > 0 && Items[i] < Items[(i - 1) / 2])
        {
            int parent = (i - 1) / 2;
            (Items[i], Items[parent]) = (Items[parent], Items[i]);
            i = parent;
        }
    }

    public int Pop()
    {
        int top = Items[0];
        Items[0] = Items[^1];
        Items.RemoveAt(Items.Count - 1);
        int i = 0;

        while (true)
        {
            int left = 2 * i + 1, right = left + 1, smallest = i;
            if (left < Items.Count && Items[left] < Items[smallest]) smallest = left;
            if (right < Items.Count && Items[right] < Items[smallest]) smallest = right;
            if (smallest == i) return top;

            (Items[i], Items[smallest]) = (Items[smallest], Items[i]);
            i = smallest;
        }
    }
}`,
      output: `Array inside: 1 3 9 7 5
1 3 5 7 9 `,
    },
    {
      type: 'p',
      text: {
        en: 'Look at the array inside: it is **not** sorted, but every parent is smaller than its children.',
        gu: 'અંદરનો array જુઓ: તે sorted **નથી**, પણ દરેક parent તેના children કરતાં નાનો છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Make a max-heap', gu: 'ઉદાહરણ 3: Max-heap બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Give `PriorityQueue` a comparer that reverses the order. Then the biggest number comes out first.',
        gu: '`PriorityQueue` ને ક્રમ ઊલટો કરે એવો comparer આપો. પછી સૌથી મોટો નંબર પહેલાં બહાર આવે છે.',
      },
    },
    {
      type: 'code',
      code: `var reverse = Comparer<int>.Create((a, b) => b.CompareTo(a));
var scores = new PriorityQueue<string, int>(reverse);

scores.Enqueue("Asha", 72);
scores.Enqueue("Ravi", 95);
scores.Enqueue("Meera", 88);

while (scores.TryDequeue(out var name, out var score))
{
    Console.WriteLine($"{name} {score}");
}`,
      output: `Ravi 95
Meera 88
Asha 72`,
    },
    { type: 'h', text: { en: 'Example 4: Find the top 3 sales', gu: 'ઉદાહરણ 4: Top 3 sales શોધો' } },
    {
      type: 'p',
      text: {
        en: 'Keep a min-heap of only 3 items. When a fourth one arrives, remove the smallest. This takes O(n log k) time and O(k) space, much better than sorting everything when `k` is small.',
        gu: 'ફક્ત 3 items નું min-heap રાખો. ચોથી આવે ત્યારે સૌથી નાની કાઢી નાખો. તે O(n log k) time અને O(k) space લે છે, `k` નાનો હોય ત્યારે બધું sort કરવા કરતાં ઘણું સારું.',
      },
    },
    {
      type: 'code',
      code: `int[] sales = { 450, 1200, 90, 3000, 700, 2500, 60 };
var top = new PriorityQueue<int, int>();

foreach (var amount in sales)
{
    top.Enqueue(amount, amount);
    if (top.Count > 3)
    {
        top.Dequeue();
    }
}

var result = new List<int>();
while (top.Count > 0)
{
    result.Add(top.Dequeue());
}
result.Reverse();

Console.WriteLine(string.Join(", ", result));`,
      output: `3000, 2500, 1200`,
    },
    { type: 'h', text: { en: 'Example 5: Merge log files by time', gu: 'ઉદાહરણ 5: Log files ને time પ્રમાણે ભેગી કરો' } },
    {
      type: 'p',
      text: {
        en: 'Three servers each have a sorted list of event times. The heap holds only the next event of each server. For `n` events and `k` servers it takes O(n log k) time and O(k) extra space.',
        gu: 'ત્રણ servers પાસે event times ની sorted list છે. Heap માં દરેક server નો ફક્ત આગળનો event રહે છે. `n` events અને `k` servers માટે O(n log k) time અને O(k) વધારાની space લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `int[][] logs =
{
    new[] { 901, 915, 940 },
    new[] { 903, 910 },
    new[] { 905, 930, 950 },
};

var next = new PriorityQueue<(int Server, int Index), int>();
for (int s = 0; s < logs.Length; s++)
{
    next.Enqueue((s, 0), logs[s][0]);
}

while (next.Count > 0)
{
    var (server, index) = next.Dequeue();
    Console.WriteLine($"{logs[server][index]} from server {server + 1}");

    if (index + 1 < logs[server].Length)
    {
        next.Enqueue((server, index + 1), logs[server][index + 1]);
    }
}`,
      output: `901 from server 1
903 from server 2
905 from server 3
910 from server 2
915 from server 1
930 from server 3
940 from server 1
950 from server 3`,
    },
    {
      type: 'tip',
      text: {
        en: 'When a question says "smallest", "largest", "top K" or "next most urgent", think of a heap.',
        gu: 'પ્રશ્નમાં "સૌથી નાનું", "સૌથી મોટું", "top K" કે "સૌથી urgent" આવે ત્યારે heap વિશે વિચારો.',
      },
    },
  ],
  questions: [],
};
