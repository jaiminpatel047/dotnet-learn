import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-replication',
  title: { en: 'Replication', gu: 'Replication' },
  summary: { en: 'Keep copies of the same data on several servers for safety and for faster reading.', gu: 'સલામતી અને ઝડપી વાંચન માટે એક જ data ની copies ઘણા servers પર રાખો.' },
  difficulty: 'Medium',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Replication** copies data from one database server to others. Each copy is a **replica**. In the common **leader and follower** setup, writes go to the leader (primary) and the followers copy its changes.',
        gu: '**Replication** એક database server નો data બીજા servers પર copy કરે છે. દરેક copy ને **replica** કહે છે. સામાન્ય **leader અને follower** ગોઠવણમાં writes leader (primary) પર જાય છે અને followers તેના ફેરફારો copy કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: '**Availability**: if the primary fails, a replica can take over.', gu: '**Availability**: primary બંધ થાય તો replica કામ સંભાળી શકે.' },
        { en: '**Read scaling**: reports and searches can read from replicas.', gu: '**Read scaling**: reports અને searches replicas માંથી વાંચી શકે.' },
        { en: '**Distance**: a replica in another region serves users there.', gu: '**અંતર**: બીજા region નું replica ત્યાંના users ને સેવા આપે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A teacher writes on the board and students copy into their notebooks. Only the teacher changes the lesson. A slow student is a few lines behind for a while.',
        gu: 'શિક્ષક board પર લખે છે અને વિદ્યાર્થીઓ notebook માં ઉતારે છે. પાઠ ફક્ત શિક્ષક બદલે છે. ધીમો વિદ્યાર્થી થોડી વાર અમુક lines પાછળ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Synchronous and asynchronous', gu: 'Synchronous અને asynchronous' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'પ્રકાર' },
        { en: 'The primary says "saved" when', gu: 'Primary "saved" ક્યારે કહે' },
        { en: 'Trade off', gu: 'બદલામાં' },
      ],
      rows: [
        [{ en: 'Synchronous', gu: 'Synchronous' }, { en: 'the replica also confirms.', gu: 'replica પણ ખાતરી આપે.' }, { en: 'Safer, but writes are slower.', gu: 'વધુ સલામત, પણ writes ધીમા.' }],
        [{ en: 'Asynchronous', gu: 'Asynchronous' }, { en: 'it has saved by itself.', gu: 'પોતે save કરી લે.' }, { en: 'Fast, but the latest writes can be lost.', gu: 'ઝડપી, પણ છેલ્લા writes ગુમ થઈ શકે.' }],
      ],
    },
    { type: 'h', text: { en: 'Replica lag and failover', gu: 'Replica lag અને failover' } },
    {
      type: 'p',
      text: {
        en: 'The delay between the primary and a replica is **replica lag**. Making a replica the new primary is **failover**. Some systems allow writes on several leaders, but then two changes to the same row can conflict and need a rule.',
        gu: 'Primary અને replica વચ્ચેના વિલંબને **replica lag** કહે છે. Replica ને નવું primary બનાવવું એ **failover** છે. કેટલીક systems ઘણા leaders પર write કરવા દે છે, પણ ત્યારે એક જ row ના બે ફેરફાર ટકરાઈ શકે અને નિયમ જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Treating a replica as a backup. A wrong `DELETE` is copied to the replicas too.', gu: 'Replica ને backup ગણવું. ખોટો `DELETE` replicas પર પણ copy થાય છે.' },
        { en: 'Saving data and reading it at once from a replica, then not finding it.', gu: 'Data save કરીને તરત replica માંથી વાંચવો, અને ન મળવો.' },
        { en: 'Never testing failover until the real failure happens.', gu: 'ખરી ખામી આવે ત્યાં સુધી failover ક્યારેય ન ચકાસવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One primary, two replicas', gu: 'ઉદાહરણ 1: એક primary, બે replicas' } },
    {
      type: 'p',
      text: {
        en: 'Writes go to one place. Reads can go to many.',
        gu: 'Writes એક જગ્યાએ જાય છે. Reads ઘણી જગ્યાએ જઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `            writes                    +--> [ Replica 1 ] <-- reads (website)
[ App ] ----------> [ Primary ] ------+
                                      +--> [ Replica 2 ] <-- reads (reports)
                         copies the change log to each replica`,
    },
    { type: 'h', text: { en: 'Example 2: Seeing replica lag', gu: 'ઉદાહરણ 2: Replica lag જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'The replica applies changes from a queue. Until it does, it returns old data.',
        gu: 'Replica queue માંથી ફેરફારો લાગુ કરે છે. ત્યાં સુધી તે જૂનો data આપે છે.',
      },
    },
    {
      type: 'code',
      code: `var primary = new Dictionary<string, int> { ["stock"] = 10 };
var replica = new Dictionary<string, int> { ["stock"] = 10 };
var changes = new Queue<(string Key, int Value)>();

primary["stock"] = 9;
changes.Enqueue(("stock", 9));

Console.WriteLine($"Primary {primary["stock"]}, replica {replica["stock"]}");

while (changes.TryDequeue(out var change))
{
    replica[change.Key] = change.Value;
}

Console.WriteLine($"Primary {primary["stock"]}, replica {replica["stock"]}");`,
      output: `Primary 9, replica 10
Primary 9, replica 9`,
    },
    { type: 'h', text: { en: 'Example 3: Read your own writes', gu: 'ઉદાહરણ 3: પોતાનું લખેલું પોતાને દેખાય' } },
    {
      type: 'p',
      text: {
        en: 'For a few seconds after a user writes, send the reads of that user to the primary.',
        gu: 'User લખે પછી થોડી seconds સુધી તે user ના reads primary પર મોકલો.',
      },
    },
    {
      type: 'code',
      code: `var lastWrite = new Dictionary<string, int> { ["asha"] = 100 };
int lagLimit = 5;

string PickServer(string user, int now)
{
    bool wroteJustNow = lastWrite.TryGetValue(user, out var time) && now - time < lagLimit;
    return wroteJustNow ? "primary" : "replica";
}

Console.WriteLine($"asha at 102: {PickServer("asha", 102)}");
Console.WriteLine($"ravi at 102: {PickServer("ravi", 102)}");
Console.WriteLine($"asha at 110: {PickServer("asha", 110)}");`,
      output: `asha at 102: primary
ravi at 102: replica
asha at 110: replica`,
    },
    { type: 'h', text: { en: 'Example 4: Two connection strings', gu: 'ઉદાહરણ 4: બે connection strings' } },
    {
      type: 'p',
      text: {
        en: 'The app keeps one connection for writing and one for reading. `ApplicationIntent=ReadOnly` lets a SQL Server availability group send the connection to a readable secondary.',
        gu: 'App લખવા માટે એક અને વાંચવા માટે બીજું connection રાખે છે. `ApplicationIntent=ReadOnly` થી SQL Server availability group connection ને વાંચી શકાય તેવા secondary પર મોકલી શકે.',
      },
    },
    {
      type: 'code',
      code: `{
  "ConnectionStrings": {
    "Write": "Server=shop-listener.example.com;Database=Shop;Integrated Security=true",
    "Read": "Server=shop-listener.example.com;Database=Shop;Integrated Security=true;ApplicationIntent=ReadOnly"
  }
}`,
    },
    { type: 'h', text: { en: 'Example 5: Separate DbContexts for read and write', gu: 'ઉદાહરણ 5: Read અને write માટે અલગ DbContext' } },
    {
      type: 'p',
      text: {
        en: 'With EF Core, two context classes make the choice clear in the code. The report may be a few seconds old, but the order must go to the primary.',
        gu: 'EF Core માં બે context classes થી પસંદગી code માં સ્પષ્ટ દેખાય છે. Report થોડી seconds જૂનો ચાલે, પણ order primary પર જ જવો જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `builder.Services.AddDbContext<ShopDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Write")));

builder.Services.AddDbContext<ShopReadDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Read"))
           .UseQueryTrackingBehavior(QueryTrackingBehavior.NoTracking));

app.MapPost("/orders", async (Order order, ShopDbContext db) =>
{
    db.Orders.Add(order);
    await db.SaveChangesAsync();
    return Results.Created($"/orders/{order.Id}", order);
});

app.MapGet("/reports/sales", async (ShopReadDbContext db) =>
    await db.Orders.SumAsync(o => o.Total));`,
    },
    {
      type: 'tip',
      text: {
        en: 'Keep real backups with point in time restore in addition to replicas, and test restoring them.',
        gu: 'Replicas ઉપરાંત point in time restore વાળા ખરા backups રાખો, અને restore કરીને ચકાસો.',
      },
    },
  ],
  questions: [],
};
