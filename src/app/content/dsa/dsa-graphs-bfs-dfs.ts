import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-graphs-bfs-dfs',
  title: { en: 'Graphs with BFS and DFS', gu: 'Graphs, BFS અને DFS' },
  summary: { en: 'Model connections between things and explore them breadth first or depth first.', gu: 'વસ્તુઓ વચ્ચેના જોડાણ દર્શાવો અને તેને breadth first કે depth first તપાસો.' },
  difficulty: 'Medium',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **graph** is a set of **vertices** (nodes) joined by **edges**. An edge can be two-way (**undirected**, like friendship) or one-way (**directed**, like following someone). Unlike a tree, a graph can have loops.',
        gu: '**Graph** એટલે **edges** થી જોડાયેલા **vertices** (nodes). Edge બે તરફી (**undirected**, જેમ કે મિત્રતા) કે એક તરફી (**directed**, જેમ કે કોઈને follow કરવું) હોઈ શકે. Tree થી અલગ, graph માં loops હોઈ શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Roads, social networks, computer networks and package dependencies are all connections. Once you model them as a graph, the same two walks answer many questions.',
        gu: 'રસ્તા, social networks, computer networks અને package dependencies, બધું જોડાણ જ છે. તેને graph રૂપે દર્શાવો પછી બે જ પ્રકારના walk ઘણા પ્રશ્નોના જવાબ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '**BFS** is like news spreading: first your close friends hear it, then their friends. **DFS** is like exploring a maze: follow one path to the end, then come back and try another.',
        gu: '**BFS** સમાચાર ફેલાવા જેવું છે: પહેલાં નજીકના મિત્રો સાંભળે, પછી તેમના મિત્રો. **DFS** ભૂલભુલામણી જેવું છે: એક રસ્તે છેક સુધી જાઓ, પછી પાછા આવી બીજો અજમાવો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'We usually store an **adjacency list**: for every vertex, a list of its neighbours. Both walks keep a **visited** set so no vertex is processed twice. `V` is the number of vertices and `E` the number of edges.',
        gu: 'સામાન્ય રીતે આપણે **adjacency list** રાખીએ છીએ: દરેક vertex માટે તેના પડોશીઓની list. બંને walk **visited** set રાખે છે જેથી કોઈ vertex બે વાર ન આવે. `V` vertices ની અને `E` edges ની સંખ્યા છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Walk', gu: 'Walk' },
        { en: 'Uses', gu: 'શું વાપરે' },
        { en: 'Good for', gu: 'શેના માટે સારું' },
        { en: 'Time and space', gu: 'Time અને space' },
      ],
      rows: [
        [{ en: 'BFS', gu: 'BFS' }, { en: 'Queue', gu: 'Queue' }, { en: 'Fewest steps.', gu: 'સૌથી ઓછા પગલાં.' }, { en: 'O(V + E) and O(V)', gu: 'O(V + E) અને O(V)' }],
        [{ en: 'DFS', gu: 'DFS' }, { en: 'Recursion or stack', gu: 'Recursion કે stack' }, { en: 'Cycles, groups, ordering.', gu: 'Cycles, groups, ક્રમ.' }, { en: 'O(V + E) and O(V)', gu: 'O(V + E) અને O(V)' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Mistake**: no visited set. A loop in the graph then never ends.', gu: '**ભૂલ**: visited set ન રાખવો. Graph માં loop હોય તો કામ કદી પૂરું થતું નથી.' },
        { en: '**Mistake**: marking a vertex visited only when it leaves the queue. Mark it when you add it.', gu: '**ભૂલ**: vertex queue માંથી નીકળે ત્યારે જ visited કરવો. ઉમેરો ત્યારે જ mark કરો.' },
        { en: '**Mistake**: using BFS for shortest path when edges have different weights. Use Dijkstra there.', gu: '**ભૂલ**: edges ના weights જુદા હોય ત્યારે shortest path માટે BFS વાપરવું. ત્યાં Dijkstra વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Build an adjacency list', gu: 'ઉદાહરણ 1: Adjacency list બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'The roads are two-way, so each edge is added to both lists. Building takes O(V + E) time and space.',
        gu: 'રસ્તા બે તરફી છે, એટલે દરેક edge બંને list માં ઉમેરાય છે. બનાવવામાં O(V + E) time અને space લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `var graph = new Dictionary<string, List<string>>();

AddRoad("Surat", "Vadodara");
AddRoad("Vadodara", "Ahmedabad");
AddRoad("Ahmedabad", "Rajkot");
AddRoad("Vadodara", "Rajkot");

foreach (var (city, roads) in graph)
{
    Console.WriteLine($"{city}: {string.Join(", ", roads)}");
}

void AddRoad(string a, string b)
{
    graph.TryAdd(a, new List<string>());
    graph.TryAdd(b, new List<string>());
    graph[a].Add(b);
    graph[b].Add(a);
}`,
      output: `Surat: Vadodara
Vadodara: Surat, Ahmedabad, Rajkot
Ahmedabad: Vadodara, Rajkot
Rajkot: Ahmedabad, Vadodara`,
    },
    { type: 'h', text: { en: 'Example 2: Breadth first search', gu: 'ઉદાહરણ 2: Breadth first search' } },
    {
      type: 'p',
      text: {
        en: 'BFS visits everything 1 step away, then 2 steps away. Time O(V + E), space O(V).',
        gu: 'BFS પહેલાં 1 પગલું દૂરનું બધું, પછી 2 પગલાં દૂરનું જુએ છે. Time O(V + E), space O(V).',
      },
    },
    {
      type: 'code',
      code: `var graph = new Dictionary<int, int[]>
{
    [1] = new[] { 2, 3 },
    [2] = new[] { 4 },
    [3] = new[] { 4, 5 },
    [4] = new[] { 6 },
    [5] = new[] { 6 },
    [6] = Array.Empty<int>(),
};

var queue = new Queue<int>();
var visited = new HashSet<int> { 1 };
queue.Enqueue(1);

while (queue.Count > 0)
{
    int node = queue.Dequeue();
    Console.Write($"{node} ");

    foreach (var next in graph[node])
    {
        if (visited.Add(next))
        {
            queue.Enqueue(next);
        }
    }
}
Console.WriteLine();`,
      output: `1 2 3 4 5 6 `,
    },
    { type: 'h', text: { en: 'Example 3: Depth first search', gu: 'ઉદાહરણ 3: Depth first search' } },
    {
      type: 'p',
      text: {
        en: 'The same graph, but now we go deep first. The dots show how deep the recursion is. Time O(V + E), space O(V).',
        gu: 'એ જ graph, પણ હવે પહેલાં ઊંડે જઈએ છીએ. ટપકાં બતાવે છે કે recursion કેટલું ઊંડું છે. Time O(V + E), space O(V).',
      },
    },
    {
      type: 'code',
      code: `var graph = new Dictionary<int, int[]>
{
    [1] = new[] { 2, 3 },
    [2] = new[] { 4 },
    [3] = new[] { 4, 5 },
    [4] = new[] { 6 },
    [5] = new[] { 6 },
    [6] = Array.Empty<int>(),
};

var visited = new HashSet<int>();
Visit(1, 0);

void Visit(int node, int depth)
{
    if (!visited.Add(node)) return;

    Console.WriteLine($"{new string('.', depth)}{node}");

    foreach (var next in graph[node])
    {
        Visit(next, depth + 1);
    }
}`,
      output: `1
.2
..4
...6
.3
..5`,
    },
    { type: 'h', text: { en: 'Example 4: Shortest friend chain', gu: 'ઉદાહરણ 4: સૌથી ટૂંકી મિત્ર સાંકળ' } },
    {
      type: 'p',
      text: {
        en: 'BFS reaches every person by the fewest steps. We remember who introduced whom, then walk backwards to print the chain. Time O(V + E).',
        gu: 'BFS દરેક વ્યક્તિ સુધી સૌથી ઓછા પગલાંમાં પહોંચે છે. કોણે કોની ઓળખાણ કરાવી તે યાદ રાખીએ, પછી પાછળ ચાલીને સાંકળ print કરીએ. Time O(V + E).',
      },
    },
    {
      type: 'code',
      code: `var friends = new Dictionary<string, string[]>
{
    ["Asha"] = new[] { "Ravi", "Meera" },
    ["Ravi"] = new[] { "Asha", "Kiran" },
    ["Meera"] = new[] { "Asha", "Neel" },
    ["Kiran"] = new[] { "Ravi", "Tara" },
    ["Neel"] = new[] { "Meera", "Tara" },
    ["Tara"] = new[] { "Kiran", "Neel" },
    ["Om"] = Array.Empty<string>(),
};

Console.WriteLine(Chain("Asha", "Tara"));
Console.WriteLine(Chain("Asha", "Om"));

string Chain(string from, string to)
{
    var cameFrom = new Dictionary<string, string> { [from] = "" };
    var queue = new Queue<string>();
    queue.Enqueue(from);

    while (queue.Count > 0)
    {
        var person = queue.Dequeue();

        foreach (var friend in friends[person])
        {
            if (cameFrom.TryAdd(friend, person)) queue.Enqueue(friend);
        }
    }

    if (!cameFrom.ContainsKey(to)) return $"{to}: no connection";

    var path = new List<string>();
    for (var p = to; p != ""; p = cameFrom[p]) path.Add(p);
    path.Reverse();

    return string.Join(" -> ", path);
}`,
      output: `Asha -> Ravi -> Kiran -> Tara
Om: no connection`,
    },
    { type: 'h', text: { en: 'Example 5: Count the islands', gu: 'ઉદાહરણ 5: ટાપુઓ ગણો' } },
    {
      type: 'p',
      text: {
        en: 'A grid is also a graph: each cell touches up to 4 neighbours. Every new `#` starts one DFS that marks the whole island. Time and space are O(rows x columns).',
        gu: 'Grid પણ graph છે: દરેક cell ને વધુમાં વધુ 4 પડોશી હોય છે. દરેક નવા `#` થી એક DFS શરૂ થાય જે આખો ટાપુ mark કરે. Time અને space O(rows x columns).',
      },
    },
    {
      type: 'code',
      code: `string[] map =
{
    "##...",
    "#..#.",
    "...##",
    "#....",
};

var seen = new HashSet<(int, int)>();
int islands = 0;

for (int r = 0; r < map.Length; r++)
{
    for (int c = 0; c < map[0].Length; c++)
    {
        if (map[r][c] == '#' && !seen.Contains((r, c)))
        {
            islands++;
            Console.WriteLine($"Island {islands} has {Size(r, c)} cells");
        }
    }
}

int Size(int r, int c)
{
    if (r < 0 || c < 0 || r >= map.Length || c >= map[0].Length) return 0;
    if (map[r][c] != '#' || !seen.Add((r, c))) return 0;

    return 1 + Size(r + 1, c) + Size(r - 1, c) + Size(r, c + 1) + Size(r, c - 1);
}`,
      output: `Island 1 has 3 cells
Island 2 has 3 cells
Island 3 has 1 cells`,
    },
    {
      type: 'tip',
      text: {
        en: 'Fewest moves? Think BFS. Explore everything or detect loops? Think DFS.',
        gu: 'સૌથી ઓછી ચાલ જોઈએ? BFS વિચારો. બધું તપાસવું કે loop શોધવો છે? DFS વિચારો.',
      },
    },
  ],
  questions: [],
};
