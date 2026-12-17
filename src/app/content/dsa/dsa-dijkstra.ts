import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-dijkstra',
  title: { en: "Dijkstra's Shortest Path", gu: "Dijkstra નો Shortest Path" },
  summary: { en: 'Find the cheapest route from one start point when every road has a cost.', gu: 'દરેક રસ્તાનો ખર્ચ હોય ત્યારે એક શરૂઆતના બિંદુથી સૌથી સસ્તો રસ્તો શોધો.' },
  difficulty: 'Hard',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: "**Dijkstra's algorithm** finds the smallest total cost from one start vertex to every other vertex in a weighted graph. All edge weights must be **zero or positive**.",
        gu: "**Dijkstra's algorithm** weighted graph માં એક શરૂઆતના vertex થી બીજા દરેક vertex સુધીનો સૌથી ઓછો કુલ ખર્ચ શોધે છે. બધા edge weights **શૂન્ય કે ધન** હોવા જોઈએ.",
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'BFS finds the route with the fewest edges. But three short roads can be quicker than one long road. When edges have distance, time or price, we need Dijkstra. Map apps and network routing use this idea.',
        gu: 'BFS સૌથી ઓછી edges વાળો રસ્તો શોધે છે. પણ ત્રણ ટૂંકા રસ્તા એક લાંબા રસ્તા કરતાં ઝડપી હોઈ શકે. Edges પર અંતર, સમય કે ભાવ હોય ત્યારે Dijkstra જોઈએ. Map apps અને network routing આ વિચાર વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of water spreading from one point through pipes of different lengths. It reaches the closest place first, then the next closest. When it arrives somewhere, that was the shortest way there.',
        gu: 'જુદી લંબાઈની pipes માં એક બિંદુથી ફેલાતું પાણી વિચારો. તે સૌથી નજીકની જગ્યાએ પહેલાં પહોંચે, પછી તેનાથી આગળની. તે ક્યાંક પહોંચે ત્યારે તે જ ત્યાંનો સૌથી ટૂંકો રસ્તો હતો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Set the start distance to 0 and all others to "infinity".', gu: 'Start નું અંતર 0 અને બાકી બધાનું "infinity" રાખો.' },
        { en: 'Pick the unfinished vertex with the smallest distance.', gu: 'અધૂરા vertices માંથી સૌથી ઓછા અંતર વાળો પસંદ કરો.' },
        { en: 'For each neighbour, check if going through this vertex is cheaper. If yes, update it. This is called **relaxing** an edge.', gu: 'દરેક પડોશી માટે તપાસો કે આ vertex માંથી જવું સસ્તું છે કે નહીં. હા હોય તો update કરો. તેને edge **relax** કરવી કહે છે.' },
        { en: 'Repeat until no vertex is left.', gu: 'કોઈ vertex બાકી ન રહે ત્યાં સુધી ફરી કરો.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Version', gu: 'રીત' },
        { en: 'Time', gu: 'Time' },
        { en: 'Space', gu: 'Space' },
      ],
      rows: [
        [{ en: 'Simple array scan', gu: 'સાદો array scan' }, { en: 'O(V² + E)', gu: 'O(V² + E)' }, { en: 'O(V)', gu: 'O(V)' }],
        [{ en: 'Priority queue', gu: 'Priority queue' }, { en: 'O((V + E) log V)', gu: 'O((V + E) log V)' }, { en: 'O(V + E)', gu: 'O(V + E)' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using it with **negative** weights. Use Bellman-Ford instead.', gu: '**Negative** weights સાથે વાપરવું. ત્યાં Bellman-Ford વાપરો.' },
        { en: 'Not skipping old queue entries. The same vertex can be added more than once.', gu: 'Queue ની જૂની entries skip ન કરવી. એક જ vertex એકથી વધુ વાર ઉમેરાઈ શકે છે.' },
        { en: 'Adding a cost to `int.MaxValue`. The number overflows and becomes negative.', gu: '`int.MaxValue` માં ખર્ચ ઉમેરવો. નંબર overflow થઈ negative બની જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The simple version', gu: 'ઉદાહરણ 1: સાદી રીત' } },
    {
      type: 'p',
      text: {
        en: 'The graph is a table where 0 means "no road". Each round picks the nearest unfinished city. O(V²) time, O(V) extra space.',
        gu: 'Graph એક table છે જ્યાં 0 એટલે "રસ્તો નથી". દરેક round સૌથી નજીકનું અધૂરું city પસંદ કરે છે. O(V²) time, O(V) વધારાની space.',
      },
    },
    {
      type: 'code',
      code: `int[,] road =
{
    { 0, 4, 1, 0 },
    { 4, 0, 2, 5 },
    { 1, 2, 0, 8 },
    { 0, 5, 8, 0 },
};

int n = 4;
int[] dist = { 0, int.MaxValue, int.MaxValue, int.MaxValue };
var done = new bool[n];

for (int round = 0; round < n; round++)
{
    int u = -1;
    for (int i = 0; i < n; i++)
    {
        if (!done[i] && (u == -1 || dist[i] < dist[u])) u = i;
    }
    done[u] = true;

    for (int v = 0; v < n; v++)
    {
        if (road[u, v] > 0 && dist[u] + road[u, v] < dist[v])
        {
            dist[v] = dist[u] + road[u, v];
        }
    }
}

Console.WriteLine(string.Join(" ", dist));`,
      output: `0 3 1 8`,
    },
    {
      type: 'p',
      text: {
        en: 'City 1 has a direct road of cost 4, but going through city 2 costs only 1 + 2 = 3.',
        gu: 'City 1 સુધી 4 ખર્ચનો સીધો રસ્તો છે, પણ city 2 માંથી જતાં ફક્ત 1 + 2 = 3 થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: With a PriorityQueue', gu: 'ઉદાહરણ 2: PriorityQueue સાથે' } },
    {
      type: 'p',
      text: {
        en: 'The queue gives the nearest vertex for us. The `if (d > dist[u])` line skips old entries. O((V + E) log V).',
        gu: 'Queue આપણને સૌથી નજીકનો vertex આપે છે. `if (d > dist[u])` લાઇન જૂની entries skip કરે છે. O((V + E) log V).',
      },
    },
    {
      type: 'code',
      code: `var graph = new Dictionary<char, (char To, int Cost)[]>
{
    ['A'] = [('B', 7), ('C', 2)],
    ['B'] = [('D', 1)],
    ['C'] = [('B', 3), ('D', 8)],
    ['D'] = [],
};

var dist = graph.Keys.ToDictionary(k => k, _ => int.MaxValue);
var queue = new PriorityQueue<char, int>();
dist['A'] = 0;
queue.Enqueue('A', 0);

while (queue.TryDequeue(out var u, out var d))
{
    if (d > dist[u]) continue;

    foreach (var (v, cost) in graph[u])
    {
        if (d + cost < dist[v])
        {
            dist[v] = d + cost;
            queue.Enqueue(v, dist[v]);
            Console.WriteLine($"{v} is now {dist[v]} via {u}");
        }
    }
}`,
      output: `B is now 7 via A
C is now 2 via A
B is now 5 via C
D is now 10 via C
D is now 6 via B`,
    },
    { type: 'h', text: { en: 'Example 3: Print the actual route', gu: 'ઉદાહરણ 3: ખરો રસ્તો print કરો' } },
    {
      type: 'p',
      text: {
        en: 'Remember the previous stop whenever a distance improves. Then walk backwards from the goal. The times below are sample values in minutes.',
        gu: 'અંતર સુધરે ત્યારે પાછલું stop યાદ રાખો. પછી goal થી પાછળ ચાલો. નીચેના સમય minutes માં નમૂનાના આંકડા છે.',
      },
    },
    {
      type: 'code',
      code: `var map = new Dictionary<string, List<(string To, int Minutes)>>();

Add("Home", "Market", 10);
Add("Home", "Ring Road", 6);
Add("Market", "Station", 15);
Add("Ring Road", "Station", 25);
Add("Ring Road", "Market", 2);
Add("Station", "Office", 5);

var best = new Dictionary<string, int> { ["Home"] = 0 };
var previous = new Dictionary<string, string>();
var queue = new PriorityQueue<string, int>();
queue.Enqueue("Home", 0);

while (queue.TryDequeue(out var place, out var time))
{
    if (time > best[place]) continue;

    foreach (var (to, minutes) in map[place])
    {
        int total = time + minutes;
        if (!best.TryGetValue(to, out var old) || total < old)
        {
            best[to] = total;
            previous[to] = place;
            queue.Enqueue(to, total);
        }
    }
}

var route = new Stack<string>();
for (var p = "Office"; p != null; p = previous.GetValueOrDefault(p)) route.Push(p);

Console.WriteLine(string.Join(" -> ", route));
Console.WriteLine($"{best["Office"]} minutes");

void Add(string a, string b, int minutes)
{
    map.TryAdd(a, new());
    map.TryAdd(b, new());
    map[a].Add((b, minutes));
    map[b].Add((a, minutes));
}`,
      output: `Home -> Ring Road -> Market -> Station -> Office
28 minutes`,
    },
    { type: 'h', text: { en: 'Example 4: Why negative weights break it', gu: 'ઉદાહરણ 4: Negative weights થી કેમ બગડે છે' } },
    {
      type: 'p',
      text: {
        en: 'Dijkstra marks B as finished too early and never looks back. **Bellman-Ford** relaxes all edges `V - 1` times, so it gets the right answer in O(V x E).',
        gu: 'Dijkstra B ને બહુ વહેલો પૂરો માની લે છે અને પાછું જોતું નથી. **Bellman-Ford** બધી edges `V - 1` વાર relax કરે છે, એટલે O(V x E) માં સાચો જવાબ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `(int From, int To, int Cost)[] edges = { (0, 1, 2), (0, 2, 5), (2, 1, -4), (1, 3, 1) };
int n = 4;

var dist = Start();
var done = new HashSet<int>();
var queue = new PriorityQueue<int, int>();
queue.Enqueue(0, 0);

while (queue.TryDequeue(out var u, out _))
{
    if (!done.Add(u)) continue;

    foreach (var e in edges.Where(e => e.From == u && !done.Contains(e.To)))
    {
        if (dist[u] + e.Cost < dist[e.To])
        {
            dist[e.To] = dist[u] + e.Cost;
            queue.Enqueue(e.To, dist[e.To]);
        }
    }
}
Console.WriteLine($"Dijkstra:     {string.Join(" ", dist)}");

dist = Start();
for (int round = 1; round < n; round++)
{
    foreach (var (from, to, cost) in edges)
    {
        if (dist[from] != 1000 && dist[from] + cost < dist[to]) dist[to] = dist[from] + cost;
    }
}
Console.WriteLine($"Bellman-Ford: {string.Join(" ", dist)}");

int[] Start() => [0, 1000, 1000, 1000];`,
      output: `Dijkstra:     0 2 5 3
Bellman-Ford: 0 1 5 2`,
    },
    { type: 'h', text: { en: 'Example 5: Cheapest path on a grid', gu: 'ઉદાહરણ 5: Grid પર સૌથી સસ્તો રસ્તો' } },
    {
      type: 'p',
      text: {
        en: 'A delivery robot pays the number written in every cell it enters. Muddy cells cost more. With `R` rows and `C` columns the time is O(R x C x log(R x C)).',
        gu: 'Delivery robot જે cell માં જાય તેમાં લખેલો ખર્ચ ચૂકવે છે. કાદવ વાળા cells નો ખર્ચ વધુ છે. `R` rows અને `C` columns માટે time O(R x C x log(R x C)) છે.',
      },
    },
    {
      type: 'code',
      code: `int[][] grid =
{
    new[] { 0, 9, 1, 1 },
    new[] { 1, 9, 1, 9 },
    new[] { 1, 1, 1, 1 },
};

var best = new Dictionary<(int R, int C), int> { [(0, 0)] = 0 };
var queue = new PriorityQueue<(int R, int C), int>();
queue.Enqueue((0, 0), 0);

while (queue.TryDequeue(out var cell, out var cost))
{
    if (cost > best[cell]) continue;

    foreach (var (dr, dc) in new[] { (1, 0), (-1, 0), (0, 1), (0, -1) })
    {
        int r = cell.R + dr, c = cell.C + dc;
        if (r < 0 || c < 0 || r >= grid.Length || c >= grid[0].Length) continue;

        int total = cost + grid[r][c];
        if (total < best.GetValueOrDefault((r, c), int.MaxValue))
        {
            best[(r, c)] = total;
            queue.Enqueue((r, c), total);
        }
    }
}

Console.WriteLine($"Cheapest cost to top right: {best[(0, 3)]}");`,
      output: `Cheapest cost to top right: 7`,
    },
    {
      type: 'tip',
      text: {
        en: 'No weights: BFS. Positive weights: Dijkstra. Negative weights: Bellman-Ford.',
        gu: 'Weights ન હોય: BFS. Positive weights: Dijkstra. Negative weights: Bellman-Ford.',
      },
    },
  ],
  questions: [],
};
