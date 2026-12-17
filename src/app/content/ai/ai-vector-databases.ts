import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-vector-databases',
  title: { en: 'Vector Databases', gu: 'Vector Databases' },
  summary: { en: 'Store embeddings and quickly find the ones closest in meaning to a question.', gu: 'Embeddings સાચવો અને પ્રશ્નના અર્થની સૌથી નજીક વાળા ઝડપથી શોધો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'A **vector database** stores vectors together with their text and extra fields (**metadata**), and answers the question "which stored vectors are nearest to this one?". It can be a separate product or a feature of a database you already use.', gu: '**Vector database** vectors ને તેમના text અને વધારાની fields (**metadata**) સાથે સાચવે છે, અને "આ vector ની સૌથી નજીક કયા સાચવેલા vectors છે?" નો જવાબ આપે છે. તે અલગ product હોઈ શકે કે તમે પહેલેથી વાપરો છો તે database નું feature.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'A normal index finds exact values or ranges. It cannot find "something that means almost the same". Comparing with every row works for a few thousand vectors, but gets slow with millions.', gu: 'સામાન્ય index ચોક્કસ values કે ranges શોધે છે. તે "લગભગ સરખા અર્થ વાળું" શોધી શકતું નથી. થોડા હજાર vectors માટે દરેક row સાથે સરખાવવું ચાલે, પણ લાખોમાં ધીમું પડે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'A good music shop keeps similar songs on nearby shelves. To find something like your favourite, you walk to that shelf and look around. You do not check every disc in the shop.', gu: 'સારી music દુકાન મળતા ગીતો પાસપાસેની છાજલી પર રાખે છે. તમારા ગમતા ગીત જેવું શોધવા તમે તે છાજલી પાસે જઈને જુઓ છો. દુકાનની દરેક disc તપાસતા નથી.' } },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'table',
      head: [{ en: 'Idea', gu: 'વિચાર' }, { en: 'Meaning', gu: 'અર્થ' }],
      rows: [
        [{ en: 'Exact search', gu: 'Exact search' }, { en: 'Compare with all vectors. Always correct, slow when large.', gu: 'બધા vectors સાથે સરખાવો. હંમેશા સાચું, મોટા data પર ધીમું.' }],
        [{ en: 'ANN index', gu: 'ANN index' }, { en: 'Approximate nearest neighbour: much faster, may miss some results.', gu: 'Approximate nearest neighbour: ઘણું ઝડપી, અમુક પરિણામ ચૂકી શકે.' }],
        [{ en: 'HNSW', gu: 'HNSW' }, { en: 'A graph of neighbouring vectors that the search walks through.', gu: 'પાડોશી vectors નો graph, જેમાં search ચાલે છે.' }],
        [{ en: 'IVF', gu: 'IVF' }, { en: 'Vectors grouped into buckets. Search only the closest buckets.', gu: 'Vectors ને buckets માં વહેંચે. ફક્ત નજીકના buckets માં શોધે.' }],
        [{ en: 'Recall', gu: 'Recall' }, { en: 'How many of the true nearest items the fast search found.', gu: 'સાચી નજીકની items માંથી ઝડપી search કેટલી શોધી શક્યું.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'If you already run PostgreSQL, SQL Server or Redis, check their vector features before adding a new server.', gu: 'PostgreSQL, SQL Server કે Redis પહેલેથી ચલાવતા હો તો નવું server ઉમેરતાં પહેલાં તેમના vector features જુઓ.' },
        { en: 'Using a distance measure different from the one your embedding model expects.', gu: 'તમારા embedding model ને જોઈએ તે કરતાં અલગ distance measure વાપરવું.' },
        { en: 'Forgetting to delete or update vectors when the source document changes.', gu: 'Source document બદલાય ત્યારે vectors delete કે update કરવાનું ભૂલવું.' },
        { en: 'Never measuring recall after adding an approximate index.', gu: 'Approximate index ઉમેર્યા પછી recall કદી ન માપવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A vector store in a list', gu: 'ઉદાહરણ 1: List માં vector store' } },
    { type: 'p', text: { en: 'This is exact search. The vectors are tiny and made by hand: the first number is about food, the second about travel.', gu: 'આ exact search છે. Vectors નાના અને હાથે બનાવેલા છે: પહેલી સંખ્યા ખોરાક વિશે, બીજી પ્રવાસ વિશે.' } },
    {
      type: 'code',
      code: `var store = new List<(string Text, double[] Vector)>
{
    ("Dal recipe", new[] { 0.9, 0.1 }),
    ("Train booking", new[] { 0.1, 0.9 }),
    ("Food on a road trip", new[] { 0.6, 0.6 }),
    ("Bread baking", new[] { 0.8, 0.0 }),
};

double Distance(double[] a, double[] b) =>
    Math.Sqrt(a.Zip(b, (x, y) => (x - y) * (x - y)).Sum());

double[] query = { 1.0, 0.1 };

foreach (var item in store.OrderBy(i => Distance(i.Vector, query)).Take(2))
    Console.WriteLine($"{Distance(item.Vector, query):F2}  {item.Text}");`,
      output: `0.10  Dal recipe
0.22  Bread baking`,
    },
    { type: 'h', text: { en: 'Example 2: Different measures, different winners', gu: 'ઉદાહરણ 2: અલગ measure, અલગ વિજેતા' } },
    { type: 'p', text: { en: '**Cosine** looks at direction only, **dot product** also rewards length, and **Euclidean** measures the straight gap.', gu: '**Cosine** ફક્ત દિશા જુએ છે, **dot product** લંબાઈને પણ વધુ ગણે છે, અને **Euclidean** સીધું અંતર માપે છે.' } },
    {
      type: 'code',
      code: `var items = new (string Name, double X, double Y)[]
{
    ("A same direction, short", 0.2, 0.2),
    ("B very long", 5.0, 1.0),
    ("C close point", 1.2, 0.8),
};
double qx = 1, qy = 1;

double Dot(double x, double y) => x * qx + y * qy;
double Cosine(double x, double y) => Dot(x, y) / (Math.Sqrt(x * x + y * y) * Math.Sqrt(qx * qx + qy * qy));
double Gap(double x, double y) => Math.Sqrt((x - qx) * (x - qx) + (y - qy) * (y - qy));

Console.WriteLine($"cosine picks:    {items.MaxBy(i => Cosine(i.X, i.Y)).Name}");
Console.WriteLine($"dot picks:       {items.MaxBy(i => Dot(i.X, i.Y)).Name}");
Console.WriteLine($"euclidean picks: {items.MinBy(i => Gap(i.X, i.Y)).Name}");`,
      output: `cosine picks:    A same direction, short
dot picks:       B very long
euclidean picks: C close point`,
    },
    { type: 'h', text: { en: 'Example 3: Filter by metadata', gu: 'ઉદાહરણ 3: Metadata થી filter' } },
    { type: 'p', text: { en: 'Real queries mix meaning with exact rules such as language or owner. The filter removes rows, then similarity ranks the rest.', gu: 'સાચી queries અર્થ સાથે language કે માલિક જેવા ચોક્કસ rules ભેળવે છે. Filter rows કાઢે છે, પછી similarity બાકીનાને ક્રમ આપે છે.' } },
    {
      type: 'code',
      code: `var docs = new (string Title, string Lang, int Year, double Score)[]
{
    ("Leave policy", "en", 2023, 0.95),
    ("Leave policy", "gu", 2026, 0.91),
    ("Leave policy new", "en", 2026, 0.89),
    ("Canteen menu", "en", 2026, 0.20),
};

var result = docs
    .Where(d => d.Lang == "en" && d.Year >= 2025)
    .OrderByDescending(d => d.Score)
    .Take(2);

foreach (var d in result)
    Console.WriteLine($"{d.Title} ({d.Year}) {d.Score:F2}");`,
      output: `Leave policy new (2026) 0.89
Canteen menu (2026) 0.20`,
    },
    { type: 'p', text: { en: 'The best score overall was the old 2023 document. The filter kept it out. Note that the second result is weak, so a minimum score is also useful.', gu: 'સૌથી સારો score જૂના 2023 ના document નો હતો. Filter એ તેને બહાર રાખ્યો. બીજું પરિણામ નબળું છે, એટલે ઓછામાં ઓછો score રાખવો પણ ઉપયોગી છે.' } },
    { type: 'h', text: { en: 'Example 4: Approximate search with buckets', gu: 'ઉદાહરણ 4: Buckets થી approximate search' } },
    { type: 'p', text: { en: 'This is the idea behind IVF, using one dimension so it is easy to see. Searching one bucket is cheap but can miss the true nearest item near a border.', gu: 'IVF પાછળનો આ વિચાર છે, સમજવા સહેલું રહે તે માટે એક dimension સાથે. એક bucket માં શોધવું સસ્તું છે, પણ હદ પાસેની સાચી નજીકની item ચૂકી શકે.' } },
    {
      type: 'code',
      code: `double[] points = { 1, 2, 3, 4, 9, 11, 12, 18, 19, 21 };
double[] centres = { 3, 11, 20 };

var buckets = points.GroupBy(p => centres.MinBy(c => Math.Abs(c - p)))
    .ToDictionary(g => g.Key, g => g.ToList());

double query = 6.8;

void Search(int probes)
{
    var candidates = centres.OrderBy(c => Math.Abs(c - query))
        .Take(probes)
        .SelectMany(c => buckets[c])
        .ToList();
    var best = candidates.MinBy(p => Math.Abs(p - query));
    Console.WriteLine($"probes {probes}: compared {candidates.Count}, found {best}");
}

Search(1);
Search(2);
Console.WriteLine($"exact: compared {points.Length}, found {points.MinBy(p => Math.Abs(p - query))}");`,
      output: `probes 1: compared 4, found 4
probes 2: compared 7, found 9
exact: compared 10, found 9`,
    },
    { type: 'h', text: { en: 'Example 5: Vectors in PostgreSQL with pgvector', gu: 'ઉદાહરણ 5: pgvector સાથે PostgreSQL માં vectors' } },
    { type: 'p', text: { en: 'The **pgvector** extension adds a `vector` type to PostgreSQL. `<=>` is cosine distance, so smaller is closer. This SQL is a sample: it needs a server with pgvector installed, and real embeddings have far more than 3 numbers.', gu: '**pgvector** extension PostgreSQL માં `vector` type ઉમેરે છે. `<=>` cosine distance છે, એટલે નાની value વધુ નજીક. આ SQL sample છે: તેને pgvector install કરેલું server જોઈએ, અને સાચા embeddings માં 3 કરતાં ઘણી વધુ સંખ્યાઓ હોય છે.' } },
    {
      type: 'code',
      code: `CREATE EXTENSION vector;

CREATE TABLE documents (
    id        bigserial PRIMARY KEY,
    tenant_id int       NOT NULL,
    content   text      NOT NULL,
    embedding vector(3) NOT NULL
);

INSERT INTO documents (tenant_id, content, embedding) VALUES
    (1, 'Leave policy', '[0.9, 0.1, 0.0]'),
    (1, 'Travel rules', '[0.1, 0.9, 0.0]');

CREATE INDEX ON documents (tenant_id);
CREATE INDEX ON documents USING hnsw (embedding vector_cosine_ops);

SELECT content, 1 - (embedding <=> '[0.8, 0.2, 0.0]') AS similarity
FROM documents
WHERE tenant_id = 1
ORDER BY embedding <=> '[0.8, 0.2, 0.0]'
LIMIT 3;`,
    },
    { type: 'p', text: { en: 'With an approximate index, a strict `WHERE` can return fewer rows than you asked for. Read the filtering section of the pgvector documentation and test with your own data.', gu: 'Approximate index સાથે કડક `WHERE` માંગ્યા કરતાં ઓછી rows આપી શકે. pgvector documentation નો filtering વિભાગ વાંચો અને તમારા data સાથે test કરો.' } },
    { type: 'tip', text: { en: 'Start with exact search. Add an approximate index only when you have measured that exact search is too slow.', gu: 'Exact search થી શરૂ કરો. Exact search ધીમું છે તે માપ્યા પછી જ approximate index ઉમેરો.' } },
  ],
  questions: [],
};
