import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-union-find',
  title: { en: 'Union-Find', gu: 'Union-Find (Disjoint Set)' },
  summary: { en: 'Join items into groups and quickly check whether two items are in the same group.', gu: 'Items ને groups માં જોડો અને બે items એક જ group માં છે કે નહીં તે ઝડપથી તપાસો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Union-Find**, also called Disjoint Set Union, keeps items in separate groups. It has two operations: `Find(x)` returns the leader of the group of `x`, and `Union(a, b)` joins two groups.',
        gu: '**Union-Find**, જેને Disjoint Set Union પણ કહે છે, items ને જુદા જુદા groups માં રાખે છે. તેના બે કામ છે: `Find(x)` એ `x` ના group નો leader આપે છે, અને `Union(a, b)` બે groups જોડે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If connections keep being added, running BFS again for every "are these connected?" question is slow. Union-Find answers it almost instantly.',
        gu: 'જોડાણ ઉમેરાતાં રહે ત્યારે દરેક "આ બંને જોડાયેલા છે?" પ્રશ્ન માટે ફરી BFS ચલાવવું ધીમું છે. Union-Find લગભગ તરત જવાબ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Small clubs merge into bigger ones, and every club has one president. To know if two people are in the same club, ask each for the president and compare the names.',
        gu: 'નાની clubs ભેગી થઈ મોટી બને છે, અને દરેક club નો એક president હોય છે. બે વ્યક્તિ એક club માં છે કે નહીં જાણવા બંનેને president પૂછો અને નામ સરખાવો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Keep an array `parent`. At first every item is its own parent. `Find` follows parents until it reaches an item that is its own parent. Two tricks make it very fast.',
        gu: '`parent` નામનો array રાખો. શરૂઆતમાં દરેક item પોતાનો જ parent છે. `Find` પોતે જ પોતાનો parent હોય તેવી item સુધી parents પર ચાલે છે. બે યુક્તિ તેને ખૂબ ઝડપી બનાવે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Trick', gu: 'યુક્તિ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Path compression', gu: 'Path compression' }, { en: 'While finding, point items closer to the leader.', gu: 'શોધતી વખતે items ને leader ની નજીક જોડો.' }],
        [{ en: 'Union by size', gu: 'Union by size' }, { en: 'Attach the smaller group under the bigger one.', gu: 'નાના group ને મોટાની નીચે જોડો.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'With both tricks, each operation takes nearly O(1) time on average (amortised O(α(n)), where α grows extremely slowly). Space is O(n).',
        gu: 'બંને યુક્તિ સાથે દરેક કામ સરેરાશ લગભગ O(1) time લે છે (amortised O(α(n)), જ્યાં α અત્યંત ધીમે વધે છે). Space O(n) છે.',
      },
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for connected groups, cycle detection in undirected graphs and minimum spanning trees.', gu: 'જોડાયેલા groups, undirected graph માં cycle શોધવા અને minimum spanning tree માટે વાપરો.' },
        { en: '**Mistake**: writing `parent[a] = b`. Always join the **leaders**: `parent[Find(a)] = Find(b)`.', gu: '**ભૂલ**: `parent[a] = b` લખવું. હંમેશા **leaders** ને જોડો: `parent[Find(a)] = Find(b)`.' },
        { en: '**Mistake**: trying to remove a connection. Basic Union-Find cannot split a group.', gu: '**ભૂલ**: જોડાણ કાઢવાનો પ્રયાસ. સાદું Union-Find group ને છૂટું પાડી શકતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The basic idea', gu: 'ઉદાહરણ 1: મૂળ વિચાર' } },
    {
      type: 'p',
      text: {
        en: 'No tricks yet. In the worst case `Find` can take O(n).',
        gu: 'હજી કોઈ યુક્તિ નથી. ખરાબમાં ખરાબ કેસમાં `Find` O(n) લઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `int[] parent = { 0, 1, 2, 3, 4 };

Union(0, 1);
Union(3, 4);

Console.WriteLine($"0 and 1: {Find(0) == Find(1)}");
Console.WriteLine($"1 and 3: {Find(1) == Find(3)}");

Union(1, 4);
Console.WriteLine($"0 and 3: {Find(0) == Find(3)}");
Console.WriteLine($"parent = {string.Join(" ", parent)}");

int Find(int x)
{
    while (parent[x] != x)
    {
        x = parent[x];
    }
    return x;
}

void Union(int a, int b)
{
    parent[Find(a)] = Find(b);
}`,
      output: `0 and 1: True
1 and 3: False
0 and 3: True
parent = 1 4 2 4 4`,
    },
    { type: 'h', text: { en: 'Example 2: See path compression', gu: 'ઉદાહરણ 2: Path compression જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'We start with a long chain 0 -> 1 -> 2 -> 3 -> 4. After one `Find`, every item on the path points straight to the leader.',
        gu: 'આપણે લાંબી સાંકળ 0 -> 1 -> 2 -> 3 -> 4 થી શરૂ કરીએ છીએ. એક `Find` પછી રસ્તા પરની દરેક item સીધી leader તરફ હોય છે.',
      },
    },
    {
      type: 'code',
      code: `int[] parent = { 1, 2, 3, 4, 4 };

Console.WriteLine($"Before: {string.Join(" ", parent)}");
Console.WriteLine($"Leader of 0: {Find(0)}");
Console.WriteLine($"After:  {string.Join(" ", parent)}");

int Find(int x)
{
    if (parent[x] != x)
    {
        parent[x] = Find(parent[x]);
    }
    return parent[x];
}`,
      output: `Before: 1 2 3 4 4
Leader of 0: 4
After:  4 4 4 4 4`,
    },
    { type: 'h', text: { en: 'Example 3: Count friend groups', gu: 'ઉદાહરણ 3: મિત્રોના groups ગણો' } },
    {
      type: 'p',
      text: {
        en: 'Start with one group per person. Every successful union lowers the count by 1. This is the full version with both tricks.',
        gu: 'દરેક વ્યક્તિના એક group થી શરૂ કરો. દરેક સફળ union ગણતરી 1 ઘટાડે છે. આ બંને યુક્તિ વાળું પૂરું version છે.',
      },
    },
    {
      type: 'code',
      code: `var people = new DisjointSet(7);

(int, int)[] friendships = { (0, 1), (1, 2), (3, 4), (2, 0), (5, 3) };

foreach (var (a, b) in friendships)
{
    bool joined = people.Union(a, b);
    Console.WriteLine($"{a}-{b}: joined={joined}, groups={people.Groups}");
}

class DisjointSet
{
    private readonly int[] parent;
    private readonly int[] size;
    public int Groups { get; private set; }

    public DisjointSet(int n)
    {
        parent = Enumerable.Range(0, n).ToArray();
        size = Enumerable.Repeat(1, n).ToArray();
        Groups = n;
    }

    public int Find(int x)
    {
        if (parent[x] != x) parent[x] = Find(parent[x]);
        return parent[x];
    }

    public bool Union(int a, int b)
    {
        int ra = Find(a), rb = Find(b);
        if (ra == rb) return false;

        if (size[ra] < size[rb]) (ra, rb) = (rb, ra);
        parent[rb] = ra;
        size[ra] += size[rb];
        Groups--;
        return true;
    }
}`,
      output: `0-1: joined=True, groups=6
1-2: joined=True, groups=5
3-4: joined=True, groups=4
2-0: joined=False, groups=4
5-3: joined=True, groups=3`,
    },
    { type: 'h', text: { en: 'Example 4: Find the cable that makes a loop', gu: 'ઉદાહરણ 4: Loop બનાવતો cable શોધો' } },
    {
      type: 'p',
      text: {
        en: 'If both ends of a new cable already have the same leader, the cable closes a loop. For `E` cables this is about O(E).',
        gu: 'નવા cable ના બંને છેડાનો leader પહેલેથી એક જ હોય, તો તે cable loop બનાવે છે. `E` cables માટે તે આશરે O(E) છે.',
      },
    },
    {
      type: 'code',
      code: `var parent = new Dictionary<string, string>();

(string, string)[] cables =
{
    ("SW1", "SW2"),
    ("SW2", "SW3"),
    ("SW4", "SW5"),
    ("SW1", "SW3"),
    ("SW3", "SW4"),
    ("SW5", "SW2"),
};

foreach (var (a, b) in cables)
{
    var ra = Find(a);
    var rb = Find(b);

    if (ra == rb) Console.WriteLine($"Loop: {a} - {b}");
    else parent[ra] = rb;
}

string Find(string x)
{
    parent.TryAdd(x, x);
    if (parent[x] != x) parent[x] = Find(parent[x]);
    return parent[x];
}`,
      output: `Loop: SW1 - SW3
Loop: SW5 - SW2`,
    },
    { type: 'h', text: { en: 'Example 5: Cheapest office network', gu: 'ઉદાહરણ 5: સૌથી સસ્તું office network' } },
    {
      type: 'p',
      text: {
        en: "Connect all offices with the lowest total cable cost. **Kruskal's algorithm** sorts the links by cost and takes a link only if it joins two different groups. Sorting makes it O(E log E). The costs are sample numbers.",
        gu: "બધી offices ને cable ના સૌથી ઓછા કુલ ખર્ચે જોડો. **Kruskal's algorithm** links ને ખર્ચ પ્રમાણે sort કરે છે અને બે જુદા groups જોડતી link જ લે છે. Sorting ને લીધે O(E log E) થાય છે. ખર્ચ નમૂનાના આંકડા છે.",
      },
    },
    {
      type: 'code',
      code: `string[] office = { "Head", "Sales", "Store", "Factory" };
var links = new (int A, int B, int Cost)[]
{
    (0, 1, 400), (0, 2, 900), (1, 2, 300), (1, 3, 800), (2, 3, 500), (0, 3, 1000),
};

var parent = Enumerable.Range(0, office.Length).ToArray();
int total = 0;

foreach (var (a, b, cost) in links.OrderBy(l => l.Cost))
{
    int ra = Find(a), rb = Find(b);
    if (ra == rb) continue;

    parent[ra] = rb;
    total += cost;
    Console.WriteLine($"{office[a]} - {office[b]}: {cost}");
}

Console.WriteLine($"Total: {total}");

int Find(int x) => parent[x] == x ? x : parent[x] = Find(parent[x]);`,
      output: `Sales - Store: 300
Head - Sales: 400
Store - Factory: 500
Total: 1200`,
    },
    {
      type: 'tip',
      text: {
        en: 'If the question is only "same group or not?" and groups only merge, Union-Find is the simplest choice.',
        gu: 'પ્રશ્ન ફક્ત "એક group કે નહીં?" હોય અને groups ફક્ત ભેગા જ થતા હોય, તો Union-Find સૌથી સરળ પસંદગી છે.',
      },
    },
  ],
  questions: [],
};
