import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-topological-sort',
  title: { en: 'Topological Sort', gu: 'Topological Sort' },
  summary: { en: 'Put tasks in an order where every task comes after the things it depends on.', gu: 'કામોને એવા ક્રમમાં ગોઠવો કે દરેક કામ તે જેના પર આધારિત છે તેના પછી આવે.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **topological sort** orders the vertices of a directed graph so that for every edge `A -> B`, `A` comes before `B`. It works only on a **DAG**: a directed graph with no cycle.',
        gu: '**Topological sort** directed graph ના vertices ને એવી રીતે ગોઠવે છે કે દરેક edge `A -> B` માટે `A` એ `B` પહેલાં આવે. તે ફક્ત **DAG** પર ચાલે છે: cycle વગરનો directed graph.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Build tools compile a library before the app that uses it. Package managers install dependencies first. Database scripts create the parent table before the child table.',
        gu: 'Build tools app પહેલાં તે વાપરે છે તે library compile કરે છે. Package managers પહેલાં dependencies install કરે છે. Database scripts child table પહેલાં parent table બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'When getting dressed, socks go before shoes. A shirt can be worn before or after socks. So more than one correct order can exist.',
        gu: 'તૈયાર થતી વખતે મોજાં બૂટ પહેલાં પહેરાય. Shirt મોજાં પહેલાં કે પછી ગમે ત્યારે પહેરી શકાય. એટલે એકથી વધુ સાચા ક્રમ હોઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'The **in-degree** of a vertex is the number of edges coming into it. There are two common methods, and both take O(V + E) time and O(V + E) space.',
        gu: 'Vertex ની **in-degree** એટલે તેમાં આવતી edges ની સંખ્યા. બે જાણીતી રીતો છે, અને બંને O(V + E) time અને O(V + E) space લે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'રીત' },
        { en: 'Idea', gu: 'વિચાર' },
      ],
      rows: [
        [{ en: "Kahn's algorithm (BFS)", gu: "Kahn's algorithm (BFS)" }, { en: 'Take a task with in-degree 0, remove its edges, repeat.', gu: 'In-degree 0 વાળું કામ લો, તેની edges કાઢો, ફરી કરો.' }],
        [{ en: 'DFS', gu: 'DFS' }, { en: 'Add a task after all tasks behind it are done, then reverse the list.', gu: 'કામની પાછળનાં બધાં કામ પૂરાં થાય પછી તેને ઉમેરો, અંતે list ઊલટાવો.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for any "do this before that" problem.', gu: '"આ કામ પેલા પહેલાં" જેવી દરેક problem માટે વાપરો.' },
        { en: '**Mistake**: drawing the edge the wrong way round. Decide once: from the requirement **to** the task that needs it.', gu: '**ભૂલ**: edge ઊલટી દિશામાં દોરવી. એક વાર નક્કી કરો: જરૂરિયાત **થી** તેને વાપરનાર કામ તરફ.' },
        { en: '**Mistake**: not checking for a cycle. If the result is shorter than `V`, there is a cycle.', gu: '**ભૂલ**: cycle ન તપાસવી. પરિણામ `V` કરતાં ટૂંકું હોય તો cycle છે.' },
        { en: '**Mistake**: expecting only one correct answer.', gu: '**ભૂલ**: ફક્ત એક જ સાચો જવાબ હશે એમ માનવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Getting dressed with DFS', gu: 'ઉદાહરણ 1: DFS થી તૈયાર થવું' } },
    {
      type: 'p',
      text: {
        en: 'Each arrow means "wear this first". After visiting everything that comes later, push the item on a stack. Reading the stack gives a correct order. O(V + E).',
        gu: 'દરેક તીરનો અર્થ "આ પહેલાં પહેરો". પછી આવતી બધી વસ્તુઓ જોયા પછી item ને stack પર મૂકો. Stack વાંચતાં સાચો ક્રમ મળે છે. O(V + E).',
      },
    },
    {
      type: 'code',
      code: `var after = new Dictionary<string, string[]>
{
    ["socks"] = new[] { "shoes" },
    ["trousers"] = new[] { "shoes", "belt" },
    ["shirt"] = new[] { "belt" },
    ["belt"] = Array.Empty<string>(),
    ["shoes"] = Array.Empty<string>(),
};

var visited = new HashSet<string>();
var order = new Stack<string>();

foreach (var item in after.Keys)
{
    Visit(item);
}

Console.WriteLine(string.Join(", ", order));

void Visit(string item)
{
    if (!visited.Add(item)) return;

    foreach (var next in after[item])
    {
        Visit(next);
    }

    order.Push(item);
}`,
      output: `shirt, trousers, belt, socks, shoes`,
    },
    { type: 'h', text: { en: "Example 2: Kahn's algorithm", gu: "ઉદાહરણ 2: Kahn's algorithm" } },
    {
      type: 'p',
      text: {
        en: 'Count the in-degrees, start with the zeros, and lower the count of each neighbour. O(V + E) time.',
        gu: 'In-degrees ગણો, 0 વાળાથી શરૂ કરો, અને દરેક પડોશીની ગણતરી ઘટાડો. O(V + E) time.',
      },
    },
    {
      type: 'code',
      code: `int tasks = 6;
(int From, int To)[] edges = { (5, 2), (5, 0), (4, 0), (4, 1), (2, 3), (3, 1) };

var next = new List<int>[tasks];
var inDegree = new int[tasks];
for (int i = 0; i < tasks; i++) next[i] = new List<int>();

foreach (var (from, to) in edges)
{
    next[from].Add(to);
    inDegree[to]++;
}

var ready = new Queue<int>(Enumerable.Range(0, tasks).Where(i => inDegree[i] == 0));

while (ready.Count > 0)
{
    int task = ready.Dequeue();
    Console.Write($"{task} ");

    foreach (var other in next[task])
    {
        if (--inDegree[other] == 0) ready.Enqueue(other);
    }
}
Console.WriteLine();`,
      output: `4 5 2 0 3 1 `,
    },
    { type: 'h', text: { en: 'Example 3: Detect a cycle', gu: 'ઉદાહરણ 3: Cycle શોધો' } },
    {
      type: 'p',
      text: {
        en: 'If A needs B and B needs A, nothing can start. During DFS, a task that is still "in progress" and is reached again means a cycle. O(V + E).',
        gu: 'A ને B જોઈએ અને B ને A, તો કશું શરૂ ન થઈ શકે. DFS દરમિયાન હજી "ચાલુ" હોય તેવા કામ પર ફરી પહોંચીએ તો cycle છે. O(V + E).',
      },
    },
    {
      type: 'code',
      code: `Check(new() { ["login"] = ["database"], ["report"] = ["login"], ["database"] = [] });
Check(new() { ["orders"] = ["stock"], ["stock"] = ["billing"], ["billing"] = ["orders"] });

void Check(Dictionary<string, string[]> needs)
{
    var state = new Dictionary<string, int>();
    var ok = needs.Keys.All(k => Visit(k, needs, state));
    Console.WriteLine(ok ? "No cycle" : "Cycle found");
}

bool Visit(string name, Dictionary<string, string[]> needs, Dictionary<string, int> state)
{
    if (state.TryGetValue(name, out var s)) return s == 2;

    state[name] = 1;

    foreach (var other in needs[name])
    {
        if (!Visit(other, needs, state)) return false;
    }

    state[name] = 2;
    return true;
}`,
      output: `No cycle
Cycle found`,
    },
    { type: 'h', text: { en: 'Example 4: Plan course semesters', gu: 'ઉદાહરણ 4: Courses ના semesters ગોઠવો' } },
    {
      type: 'p',
      text: {
        en: 'All courses whose requirements are done can be studied together. Each round of Kahn is one semester. For simplicity this version scans all courses each round, so it is O(V x (V + E)).',
        gu: 'જેની જરૂરિયાત પૂરી થઈ હોય તે બધા courses સાથે ભણી શકાય. Kahn નો દરેક round એક semester છે. સરળતા માટે આ version દરેક round માં બધા courses તપાસે છે, એટલે O(V x (V + E)) છે.',
      },
    },
    {
      type: 'code',
      code: `var requires = new Dictionary<string, string[]>
{
    ["C#"] = [],
    ["SQL"] = [],
    ["OOP"] = ["C#"],
    ["EF Core"] = ["OOP", "SQL"],
    ["Web API"] = ["OOP"],
    ["Project"] = ["Web API", "EF Core"],
};

var done = new HashSet<string>();
int semester = 1;

while (done.Count < requires.Count)
{
    var now = requires.Keys
        .Where(c => !done.Contains(c) && requires[c].All(done.Contains))
        .ToList();

    if (now.Count == 0) break;

    Console.WriteLine($"Semester {semester++}: {string.Join(", ", now)}");
    done.UnionWith(now);
}`,
      output: `Semester 1: C#, SQL
Semester 2: OOP
Semester 3: EF Core, Web API
Semester 4: Project`,
    },
    { type: 'h', text: { en: 'Example 5: A stable build order', gu: 'ઉદાહરણ 5: સ્થિર build ક્રમ' } },
    {
      type: 'p',
      text: {
        en: 'A build server should give the same order every time. Keep the ready projects in a `SortedSet`, so ties are broken by name. It takes O((V + E) log V).',
        gu: 'Build server દર વખતે સરખો ક્રમ આપવો જોઈએ. તૈયાર projects ને `SortedSet` માં રાખો, જેથી સરખામણી નામથી થાય. O((V + E) log V) લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `var references = new Dictionary<string, string[]>
{
    ["Web"] = ["Services", "Common"],
    ["Services"] = ["Data", "Common"],
    ["Data"] = ["Common"],
    ["Common"] = [],
    ["Tests"] = ["Services"],
};

var waiting = references.ToDictionary(p => p.Key, p => p.Value.Length);
var ready = new SortedSet<string>(waiting.Keys.Where(k => waiting[k] == 0));
int step = 1;

while (ready.Count > 0)
{
    var project = ready.Min!;
    ready.Remove(project);
    Console.WriteLine($"{step++}. build {project}");

    foreach (var (other, needs) in references)
    {
        if (needs.Contains(project) && --waiting[other] == 0) ready.Add(other);
    }
}`,
      output: `1. build Common
2. build Data
3. build Services
4. build Tests
5. build Web`,
    },
    {
      type: 'tip',
      text: {
        en: 'When tools report a "circular dependency", it is a cycle that topological sort could not pass.',
        gu: 'Tools "circular dependency" બતાવે ત્યારે તે એવી cycle છે જેને topological sort પાર ન કરી શક્યું.',
      },
    },
  ],
  questions: [],
};
