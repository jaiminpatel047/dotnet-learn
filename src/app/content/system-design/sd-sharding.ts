import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-sharding',
  title: { en: 'Database Sharding', gu: 'Database Sharding' },
  summary: { en: 'Split the rows of a large database across several database servers.', gu: 'મોટા database ની rows ને ઘણા database servers માં વહેંચો.' },
  difficulty: 'Hard',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Sharding** splits one big table by rows. Each part is called a **shard** and lives on its own database server. All shards have the same columns but different rows. The column that decides where a row goes is the **shard key**.',
        gu: '**Sharding** એક મોટા table ને rows પ્રમાણે ભાગે છે. દરેક ભાગને **shard** કહે છે અને તે પોતાના database server પર રહે છે. બધા shards માં columns સરખા પણ rows અલગ હોય છે. Row ક્યાં જશે તે નક્કી કરતા column ને **shard key** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One database server has limits on disk, memory and writes per second. Copies of the database can help with reads, but every copy still takes every write. Sharding divides the writes and the data itself.',
        gu: 'એક database server ની disk, memory અને દર second ના writes ની હદ હોય છે. Database ની copies reads માં મદદ કરે, પણ દરેક copy ને દરેક write લેવું પડે. Sharding writes અને data બંનેને વહેંચે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A school keeps one register per class, not one huge register for all. To find a student you first pick the right register. Here the class is the shard key.',
        gu: 'School બધા માટે એક મોટું register નહીં, પણ દરેક વર્ગનું અલગ register રાખે છે. વિદ્યાર્થી શોધવા પહેલાં સાચું register લો. અહીં વર્ગ એ shard key છે.',
      },
    },
    { type: 'h', text: { en: 'Ways to choose the shard', gu: 'Shard પસંદ કરવાની રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'રીત' },
        { en: 'Good', gu: 'ફાયદો' },
        { en: 'Problem', gu: 'સમસ્યા' },
      ],
      rows: [
        [{ en: 'Range (ids 1 to 1 million)', gu: 'Range (ids 1 થી 10 લાખ)' }, { en: 'Range queries are easy.', gu: 'Range queries સરળ.' }, { en: 'New rows pile on the last shard.', gu: 'નવી rows છેલ્લા shard પર ભેગી થાય.' }],
        [{ en: 'Hash of the key', gu: 'Key નો hash' }, { en: 'Spreads rows evenly.', gu: 'Rows સરખી વહેંચાય.' }, { en: 'Range queries ask every shard.', gu: 'Range query બધા shards ને પૂછે.' }],
        [{ en: 'Directory (lookup table)', gu: 'Directory (lookup table)' }, { en: 'Any row can be moved.', gu: 'કોઈ પણ data ખસેડી શકાય.' }, { en: 'The directory must be fast and safe.', gu: 'Directory ઝડપી અને સલામત જોઈએ.' }],
      ],
    },
    { type: 'h', text: { en: 'What becomes harder', gu: 'શું અઘરું બને છે' } },
    {
      type: 'list',
      items: [
        { en: 'A **JOIN** across shards cannot be done by one database.', gu: 'Shards વચ્ચેનો **JOIN** એક database કરી શકતું નથી.' },
        { en: 'A **transaction** across shards needs extra coordination.', gu: 'Shards વચ્ચેના **transaction** માટે વધારાનું સંકલન જોઈએ.' },
        { en: 'An auto number id can repeat on two shards, so use a globally unique id.', gu: 'Auto number id બે shards પર સરખો આવી શકે, એટલે globally unique id વાપરો.' },
        { en: 'Moving data when a new shard is added takes care and time.', gu: 'નવો shard ઉમેરતાં data ખસેડવામાં કાળજી અને સમય લાગે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Sharding too early. Try indexes, better queries, a bigger server, caching and read replicas first.', gu: 'બહુ વહેલું sharding કરવું. પહેલાં indexes, સારી queries, મોટું server, caching અને read replicas અજમાવો.' },
        { en: 'A shard key with few values, such as gender or country. It creates a **hot shard** that gets most of the load.', gu: 'ઓછી values વાળી shard key, જેમ કે gender કે country. તેનાથી **hot shard** બને છે જેના પર મોટાભાગનો ભાર પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One table, three shards', gu: 'ઉદાહરણ 1: એક table, ત્રણ shards' } },
    {
      type: 'p',
      text: {
        en: 'The `Orders` table is split by `CustomerId`.',
        gu: '`Orders` table ને `CustomerId` પ્રમાણે ભાગ્યું છે.',
      },
    },
    {
      type: 'code',
      code: `                    [ Application ]
                           |
                     [ Shard router ]
          +----------------+----------------+
          |                |                |
   [ Shard 0 ]      [ Shard 1 ]      [ Shard 2 ]
   customers        customers        customers
   3, 6, 9          1, 4, 7          2, 5, 8`,
    },
    { type: 'h', text: { en: 'Example 2: Hash based routing', gu: 'ઉદાહરણ 2: Hash આધારિત routing' } },
    {
      type: 'p',
      text: {
        en: 'For a number key, the remainder after dividing by the shard count picks the shard.',
        gu: 'Number key માટે, shard ની સંખ્યા વડે ભાગતાં વધતી શેષ shard નક્કી કરે છે.',
      },
    },
    {
      type: 'code',
      code: `int shardCount = 3;
int[] customerIds = { 101, 102, 103, 104 };

foreach (var id in customerIds)
{
    Console.WriteLine($"Customer {id} -> shard {id % shardCount}");
}`,
      output: `Customer 101 -> shard 2
Customer 102 -> shard 0
Customer 103 -> shard 1
Customer 104 -> shard 2`,
    },
    { type: 'h', text: { en: 'Example 3: The problem of adding a shard', gu: 'ઉદાહરણ 3: Shard ઉમેરવાની સમસ્યા' } },
    {
      type: 'p',
      text: {
        en: 'With the remainder method, changing from 3 to 4 shards moves most of the rows.',
        gu: 'શેષ વાળી રીતમાં 3 માંથી 4 shards કરતાં મોટાભાગની rows ખસે છે.',
      },
    },
    {
      type: 'code',
      code: `int total = 12000;
int moved = 0;

for (int id = 1; id <= total; id++)
{
    if (id % 3 != id % 4)
    {
        moved++;
    }
}

Console.WriteLine($"{moved} of {total} rows must move");`,
      output: `9000 of 12000 rows must move`,
    },
    {
      type: 'p',
      text: {
        en: 'Three quarters of the data moves. **Consistent hashing** or a lookup directory keeps this number small.',
        gu: 'ત્રણ ચતુર્થાંશ data ખસે છે. **Consistent hashing** કે lookup directory આ આંકડો નાનો રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Directory sharding for tenants', gu: 'ઉદાહરણ 4: Tenants માટે directory sharding' } },
    {
      type: 'p',
      text: {
        en: 'In many business apps each company (tenant) is a natural shard key. A lookup says which database holds which tenant.',
        gu: 'ઘણી business apps માં દરેક company (tenant) કુદરતી shard key છે. Lookup બતાવે છે કે કયો tenant કયા database માં છે.',
      },
    },
    {
      type: 'code',
      code: `var directory = new Dictionary<string, string>
{
    ["sunrise-school"] = "db-shard-1",
    ["city-hospital"] = "db-shard-2",
    ["green-mart"] = "db-shard-1",
};

string Route(string tenant) =>
    directory.TryGetValue(tenant, out var database) ? database : "unknown tenant";

Console.WriteLine(Route("city-hospital"));
Console.WriteLine(Route("green-mart"));
directory["green-mart"] = "db-shard-3";
Console.WriteLine(Route("green-mart"));
Console.WriteLine(Route("abc"));`,
      output: `db-shard-2
db-shard-1
db-shard-3
unknown tenant`,
    },
    {
      type: 'p',
      text: {
        en: 'Changing one line in the directory moves a tenant, after its data has been copied to the new database.',
        gu: 'Data નવા database માં copy થયા પછી, directory ની એક line બદલવાથી tenant ખસી જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A query that must ask every shard', gu: 'ઉદાહરણ 5: બધા shards ને પૂછવી પડતી query' } },
    {
      type: 'p',
      text: {
        en: 'A query without the shard key goes to all shards, and the app joins the answers. This is called **scatter and gather**.',
        gu: 'Shard key વગરની query બધા shards પર જાય છે, અને app જવાબો ભેગા કરે છે. તેને **scatter and gather** કહે છે.',
      },
    },
    {
      type: 'code',
      code: `int[][] shards =
{
    new[] { 500, 120 },
    new[] { 900, 80 },
    new[] { 300, 700 },
};

var tasks = shards.Select(async orders =>
{
    await Task.Delay(50);
    return orders.OrderByDescending(amount => amount).Take(2);
});

var answers = await Task.WhenAll(tasks);
var top = answers.SelectMany(a => a).OrderByDescending(a => a).Take(2);

Console.WriteLine($"Top orders: {string.Join(", ", top)}");`,
      output: `Top orders: 900, 700`,
    },
    {
      type: 'tip',
      text: {
        en: 'Pick a shard key that has many values and appears in most of your queries, such as `TenantId` or `CustomerId`.',
        gu: 'એવી shard key પસંદ કરો જેની ઘણી values હોય અને જે મોટાભાગની queries માં આવે, જેમ કે `TenantId` કે `CustomerId`.',
      },
    },
  ],
  questions: [],
};
