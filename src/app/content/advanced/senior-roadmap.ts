import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'senior-roadmap',
  title: { en: 'Senior Developer Roadmap', gu: 'Senior Developer Roadmap' },
  summary: {
    en: 'What a senior .NET developer really does, what to learn in which order, and a 90-day plan with a practice project.',
    gu: 'Senior .NET developer ખરેખર શું કરે છે, કયા ક્રમમાં શું શીખવું, અને practice project સાથે 90 દિવસનો plan.',
  },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What makes a developer senior', gu: 'Developer ને senior શું બનાવે છે' } },
    {
      type: 'p',
      text: {
        en: 'A **senior developer** is not someone who knows every keyword. It is someone who can take an unclear problem, choose a sensible design, ship it safely, and keep it running. Years help, but **judgement** is what counts: knowing what can go wrong and what is not worth building.',
        gu: '**Senior developer** એ નથી જેને દરેક keyword આવડે. એ છે જે અસ્પષ્ટ problem લે, સમજદાર design પસંદ કરે, તેને સલામત રીતે ship કરે અને ચાલુ રાખે. વર્ષો મદદ કરે છે, પણ ખરી કિંમત **judgement** ની છે: શું ખોટું થઈ શકે અને શું બનાવવા જેવું નથી તે જાણવું.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Question', gu: 'પ્રશ્ન' },
        { en: 'Junior', gu: 'Junior' },
        { en: 'Senior', gu: 'Senior' },
      ],
      rows: [
        [
          { en: 'When is the work done?', gu: 'કામ ક્યારે પૂરું?' },
          { en: 'It works on my machine.', gu: 'મારા machine પર ચાલે છે.' },
          { en: 'It works in production, is tested, logged and can be rolled back.', gu: 'Production માં ચાલે છે, test અને log થયેલું છે અને rollback થઈ શકે છે.' },
        ],
        [
          { en: 'A bug appears', gu: 'Bug આવે' },
          { en: 'Fixes the symptom.', gu: 'લક્ષણ સુધારે છે.' },
          { en: 'Finds the root cause and stops it coming back.', gu: 'મૂળ કારણ શોધે છે અને ફરી ન આવે તેવું કરે છે.' },
        ],
        [
          { en: 'A new feature', gu: 'નવું feature' },
          { en: 'Starts coding at once.', gu: 'તરત code લખવા લાગે છે.' },
          { en: 'Asks about data size, users, failures and security first.', gu: 'પહેલાં data નું કદ, users, failures અને security વિશે પૂછે છે.' },
        ],
        [
          { en: 'Team', gu: 'Team' },
          { en: 'Finishes own tasks.', gu: 'પોતાનાં કામ પૂરાં કરે છે.' },
          { en: 'Reviews code, teaches others and writes down decisions.', gu: 'Code review કરે છે, બીજાને શીખવે છે અને નિર્ણયો લખી રાખે છે.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Why plan it', gu: 'Plan કેમ કરવો' } },
    {
      type: 'p',
      text: {
        en: 'Learning whatever looks interesting today leaves gaps. A roadmap makes sure the **base** comes first: if you do not understand `async` and database indexes, a message queue will only make your problems harder to find.',
        gu: 'આજે જે રસપ્રદ લાગે તે શીખવાથી ખાલી જગ્યાઓ રહી જાય છે. Roadmap ખાતરી કરે છે કે **પાયો** પહેલાં આવે: `async` અને database index ન સમજાતા હોય, તો message queue તમારા problems શોધવા વધુ અઘરા બનાવશે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A new cook can follow a recipe. A head chef plans the whole kitchen: what if the gas runs out, what if 200 guests arrive together, how to keep food safe. Both cook, but the chef is responsible for the **whole result**.',
        gu: 'નવો રસોઈયો recipe પ્રમાણે બનાવી શકે. Head chef આખું રસોડું ગોઠવે છે: gas ખૂટે તો શું, 200 મહેમાન એકસાથે આવે તો શું, ખોરાક સલામત કેમ રાખવો. બંને રાંધે છે, પણ chef **આખા પરિણામ** માટે જવાબદાર છે.',
      },
    },
    { type: 'h', text: { en: 'Skill areas, in order', gu: 'Skill areas, ક્રમ પ્રમાણે' } },
    {
      type: 'list',
      items: [
        { en: '**1. Language**: C# deeply, `async` internals, LINQ, memory and performance.', gu: '**1. Language**: C# ઊંડાણથી, `async` ની અંદરની રીત, LINQ, memory અને performance.' },
        { en: '**2. Framework**: ASP.NET Core pipeline, dependency injection lifetimes, filters, authorization, EF Core.', gu: '**2. Framework**: ASP.NET Core pipeline, dependency injection lifetimes, filters, authorization, EF Core.' },
        { en: '**3. Architecture**: SOLID, layering, API design, when a pattern helps and when it only adds files.', gu: '**3. Architecture**: SOLID, layers, API design, pattern ક્યારે મદદ કરે અને ક્યારે ફક્ત files વધારે.' },
        { en: '**4. Database**: indexes, execution plans, transactions, isolation levels, N+1 queries.', gu: '**4. Database**: indexes, execution plans, transactions, isolation levels, N+1 queries.' },
        { en: '**5. Distributed systems**: caching, queues, retries, idempotency, eventual consistency.', gu: '**5. Distributed systems**: caching, queues, retries, idempotency, eventual consistency.' },
        { en: '**6. Security**: authentication, authorization, input checking, secrets, OWASP risks.', gu: '**6. Security**: authentication, authorization, input ની ચકાસણી, secrets, OWASP ના જોખમો.' },
        { en: '**7. Testing, DevOps and monitoring**: automated tests, CI/CD, containers, logs, metrics, traces.', gu: '**7. Testing, DevOps અને monitoring**: automated tests, CI/CD, containers, logs, metrics, traces.' },
        { en: '**All the time**: communication, estimation, code review and writing.', gu: '**સતત**: વાતચીત, અંદાજ કાઢવો, code review અને લખાણ.' },
      ],
    },
    { type: 'h', text: { en: 'The 90-day plan', gu: '90 દિવસનો plan' } },
    {
      type: 'table',
      head: [
        { en: 'When', gu: 'ક્યારે' },
        { en: 'Learn', gu: 'શીખો' },
        { en: 'Build', gu: 'બનાવો' },
      ],
      rows: [
        [
          { en: 'Month 1, weeks 1-2', gu: 'મહિનો 1, અઠવાડિયાં 1-2' },
          { en: 'C# in depth: `async`, LINQ, collections, memory.', gu: 'C# ઊંડાણથી: `async`, LINQ, collections, memory.' },
          { en: 'Small console experiments that prove each idea.', gu: 'દરેક વિચાર સાબિત કરતા નાના console પ્રયોગો.' },
        ],
        [
          { en: 'Month 1, weeks 3-4', gu: 'મહિનો 1, અઠવાડિયાં 3-4' },
          { en: 'ASP.NET Core, filters, authorization, clean architecture.', gu: 'ASP.NET Core, filters, authorization, clean architecture.' },
          { en: 'Account service with login and roles.', gu: 'Login અને roles સાથે Account service.' },
        ],
        [
          { en: 'Month 2, weeks 5-6', gu: 'મહિનો 2, અઠવાડિયાં 5-6' },
          { en: 'SQL Server: indexes, plans, transactions, EF Core performance.', gu: 'SQL Server: indexes, plans, transactions, EF Core performance.' },
          { en: 'Task service with a large test data set.', gu: 'મોટા test data સાથે Task service.' },
        ],
        [
          { en: 'Month 2, weeks 7-8', gu: 'મહિનો 2, અઠવાડિયાં 7-8' },
          { en: 'Redis, Kafka, retries, outbox pattern, idempotency.', gu: 'Redis, Kafka, retries, outbox pattern, idempotency.' },
          { en: 'Notification service that consumes task events.', gu: 'Task events વાંચતી Notification service.' },
        ],
        [
          { en: 'Month 3, weeks 9-10', gu: 'મહિનો 3, અઠવાડિયાં 9-10' },
          { en: 'Security and testing: unit, integration, OWASP.', gu: 'Security અને testing: unit, integration, OWASP.' },
          { en: 'Central/gateway backend with tenant checks and rate limits.', gu: 'Tenant checks અને rate limits સાથે central/gateway backend.' },
        ],
        [
          { en: 'Month 3, weeks 11-13', gu: 'મહિનો 3, અઠવાડિયાં 11-13' },
          { en: 'CI/CD, Docker, health checks, logs, metrics, traces.', gu: 'CI/CD, Docker, health checks, logs, metrics, traces.' },
          { en: 'One-command deployment and a dashboard. Then break things and fix them.', gu: 'એક command થી deployment અને dashboard. પછી જાણી જોઈને બગાડો અને સુધારો.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'The practice project', gu: 'Practice project' } },
    {
      type: 'p',
      text: {
        en: 'Build a small **multi-tenant SaaS**: many companies (tenants) use one system, and no company may ever see another company\'s data.',
        gu: 'એક નાનું **multi-tenant SaaS** બનાવો: ઘણી companies (tenants) એક જ system વાપરે, અને કોઈ company ને બીજીનો data કદી ન દેખાવો જોઈએ.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '**Central/gateway backend**: tenant registry, login entry point, routing, rate limiting.', gu: '**Central/gateway backend**: tenant ની યાદી, login નો પ્રવેશ, routing, rate limiting.' },
        { en: '**Account service**: users, roles, permissions, tokens.', gu: '**Account service**: users, roles, permissions, tokens.' },
        { en: '**Task service**: tasks, assignment, due dates, audit history.', gu: '**Task service**: tasks, સોંપણી, છેલ્લી તારીખ, audit history.' },
        { en: '**Notification service**: reads events and sends in-app or email messages.', gu: '**Notification service**: events વાંચે અને app માં કે email થી સંદેશ મોકલે.' },
        { en: '**SQL Server** for data, **Redis** for cache and online users, **Kafka** for events between services.', gu: 'Data માટે **SQL Server**, cache અને online users માટે **Redis**, services વચ્ચેના events માટે **Kafka**.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Start as one well-organised application and split it into services only when the boundaries are clear. Knowing **when not to split** is a senior skill.',
        gu: 'પહેલાં એક સારી રીતે ગોઠવેલી application બનાવો અને હદ સ્પષ્ટ થાય ત્યારે જ services માં વહેંચો. **ક્યારે ન વહેંચવું** તે જાણવું senior skill છે.',
      },
    },
    { type: 'h', text: { en: 'How to study each topic', gu: 'દરેક topic કેવી રીતે ભણવો' } },
    {
      type: 'list',
      items: [
        { en: 'Read the idea and explain it aloud in simple words.', gu: 'વિચાર વાંચો અને સાદા શબ્દોમાં મોટેથી સમજાવો.' },
        { en: 'Write the smallest program that shows it.', gu: 'તે બતાવતો સૌથી નાનો program લખો.' },
        { en: '**Break it on purpose** and read the error.', gu: '**જાણી જોઈને બગાડો** અને error વાંચો.' },
        { en: 'Use it in the practice project and write down why you chose it.', gu: 'Practice project માં વાપરો અને કેમ પસંદ કર્યું તે લખો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Collecting tools and names without solving a real problem with them.', gu: 'ખરો problem ઉકેલ્યા વગર tools અને નામો ભેગાં કરવાં.' },
        { en: 'Adding microservices, queues and patterns because they sound senior.', gu: 'Senior લાગે એટલે microservices, queues અને patterns ઉમેરવાં.' },
        { en: 'Skipping SQL. Most slow applications are slow in the database.', gu: 'SQL છોડી દેવું. મોટાભાગની ધીમી applications database માં ધીમી હોય છે.' },
        { en: 'Studying alone for months without code review or feedback.', gu: 'Code review કે feedback વગર મહિનાઓ સુધી એકલા ભણવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Guard clauses instead of deep nesting', gu: 'ઉદાહરણ 1: ઊંડા nesting ને બદલે guard clauses' } },
    {
      type: 'p',
      text: {
        en: 'A junior often nests `if` inside `if` and returns a vague "Error". A senior rejects bad cases first, with a clear reason, so the normal path stays flat.',
        gu: 'Junior ઘણી વાર `if` ની અંદર `if` લખે છે અને અસ્પષ્ટ "Error" પાછું આપે છે. Senior ખોટા કિસ્સા પહેલાં જ સ્પષ્ટ કારણ સાથે નકારે છે, એટલે મુખ્ય રસ્તો સીધો રહે છે.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(Junior("Asha", 0));
Console.WriteLine(Senior("Asha", 0));
Console.WriteLine(Senior("Asha", 500));

static string Junior(string name, int amount)
{
    if (name != "")
    {
        if (amount > 0)
        {
            return "OK";
        }
    }
    return "Error";
}

static string Senior(string name, int amount)
{
    if (string.IsNullOrWhiteSpace(name))
    {
        return "Name is required";
    }

    if (amount <= 0)
    {
        return "Amount must be more than 0";
    }

    return $"Payment of {amount} accepted for {name}";
}`,
      output: `Error
Amount must be more than 0
Payment of 500 accepted for Asha`,
    },
    { type: 'h', text: { en: 'Example 2: Think about data size', gu: 'ઉદાહરણ 2: Data ના કદ વિશે વિચારો' } },
    {
      type: 'p',
      text: {
        en: 'Both versions give the same answer. The junior version searches the whole list for every order. The senior version builds a `Dictionary` once. We count the comparisons.',
        gu: 'બંને રીત એક જ જવાબ આપે છે. Junior રીત દરેક order માટે આખી list શોધે છે. Senior રીત એક વાર `Dictionary` બનાવે છે. આપણે સરખામણીઓ ગણીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `var customers = Enumerable.Range(1, 1000)
    .Select(i => new Customer(i, "C" + i))
    .ToList();
var orderCustomerIds = Enumerable.Range(1, 1000).ToList();

long comparisons = 0;
foreach (var id in orderCustomerIds)
{
    var found = customers.First(c =>
    {
        comparisons++;
        return c.Id == id;
    });
}
Console.WriteLine($"List search comparisons: {comparisons}");

var byId = customers.ToDictionary(c => c.Id);
int lookups = 0;
foreach (var id in orderCustomerIds)
{
    var found = byId[id];
    lookups++;
}
Console.WriteLine($"Dictionary lookups: {lookups}");

record Customer(int Id, string Name);`,
      output: `List search comparisons: 500500
Dictionary lookups: 1000`,
    },
    {
      type: 'p',
      text: {
        en: 'With 10 rows nobody notices. With 100,000 rows the first version does about 5 billion comparisons. The same thinking applies to database queries inside a loop.',
        gu: '10 rows માં કોઈને ખબર ન પડે. 100,000 rows માં પહેલી રીત લગભગ 5 અબજ સરખામણી કરે છે. Loop ની અંદરની database queries માટે પણ આ જ વિચાર લાગુ પડે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Do independent waits together', gu: 'ઉદાહરણ 3: સ્વતંત્ર waits એકસાથે કરો' } },
    {
      type: 'p',
      text: {
        en: 'Three calls do not depend on each other. Awaiting one by one means only one is running at any moment. `Task.WhenAll` lets all three run at the same time. We record the highest number of calls in progress.',
        gu: 'ત્રણ calls એકબીજા પર આધારિત નથી. એક પછી એક await કરવાથી કોઈ પણ ક્ષણે એક જ ચાલે છે. `Task.WhenAll` ત્રણેયને સાથે ચલાવે છે. આપણે એકસાથે ચાલતા calls ની સૌથી મોટી સંખ્યા નોંધીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `int running = 0;
int peak = 0;

async Task<string> Load(string name)
{
    int now = Interlocked.Increment(ref running);
    peak = Math.Max(peak, now);
    await Task.Delay(100);
    Interlocked.Decrement(ref running);
    return name;
}

await Load("user");
await Load("tasks");
await Load("alerts");
Console.WriteLine($"One by one, peak: {peak}");

peak = 0;
var results = await Task.WhenAll(Load("user"), Load("tasks"), Load("alerts"));
Console.WriteLine($"Together, peak: {peak}");
Console.WriteLine(string.Join(", ", results));`,
      output: `One by one, peak: 1
Together, peak: 3
user, tasks, alerts`,
    },
    {
      type: 'p',
      text: {
        en: 'A senior also knows the limit: one EF Core `DbContext` cannot run two queries at the same time, so do not use `WhenAll` on the same context.',
        gu: 'Senior તેની મર્યાદા પણ જાણે છે: એક EF Core `DbContext` એકસાથે બે queries ચલાવી શકતું નથી, એટલે એક જ context પર `WhenAll` ન વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Do not hide errors', gu: 'ઉદાહરણ 4: Errors છુપાવશો નહીં' } },
    {
      type: 'p',
      text: {
        en: 'Catching everything and returning 0 turns a broken input into a wrong business value. A senior handles only the expected problem and says what happened.',
        gu: 'બધું catch કરીને 0 પાછું આપવાથી ખરાબ input ખોટી business value બની જાય છે. Senior ફક્ત અપેક્ષિત problem સંભાળે છે અને શું થયું તે કહે છે.',
      },
    },
    {
      type: 'code',
      code: `string[] inputs = { "250", "abc", "-5" };

foreach (var input in inputs)
{
    Console.WriteLine($"Junior: {Junior(input)}");

    if (TryReadPrice(input, out int price, out string error))
    {
        Console.WriteLine($"Senior: {price}");
    }
    else
    {
        Console.WriteLine($"Senior: rejected, {error}");
    }
}

static int Junior(string text)
{
    try
    {
        return int.Parse(text);
    }
    catch
    {
        return 0;
    }
}

static bool TryReadPrice(string text, out int price, out string error)
{
    error = "";
    if (!int.TryParse(text, out price))
    {
        error = $"'{text}' is not a number";
    }
    else if (price < 0)
    {
        error = "price cannot be negative";
    }
    return error == "";
}`,
      output: `Junior: 250
Senior: 250
Junior: 0
Senior: rejected, 'abc' is not a number
Junior: -5
Senior: rejected, price cannot be negative`,
    },
    { type: 'h', text: { en: 'Example 5: A testable, tenant-safe service', gu: 'ઉદાહરણ 5: Test થઈ શકે અને tenant માટે સલામત service' } },
    {
      type: 'p',
      text: {
        en: 'This is the shape used in the practice project. The service does not create its own database, it gets the **current tenant** from outside, and every query is filtered by it. Because of the interface, a test can use an in-memory store.',
        gu: 'Practice project માં આ આકાર વપરાય છે. Service પોતાનું database જાતે બનાવતી નથી, **હાલનો tenant** બહારથી મેળવે છે, અને દરેક query તેનાથી filter થાય છે. Interface ના કારણે test માં in-memory store વાપરી શકાય છે.',
      },
    },
    {
      type: 'code',
      code: `ITaskStore store = new MemoryTaskStore(
[
    new TaskItem("acme", "Send invoice", false),
    new TaskItem("acme", "Call client", true),
    new TaskItem("globex", "Secret plan", false)
]);

var service = new TaskService(store, new Tenant("acme"));

foreach (var title in await service.GetOpenTitlesAsync(CancellationToken.None))
{
    Console.WriteLine(title);
}

record Tenant(string Id);

record TaskItem(string TenantId, string Title, bool Done);

interface ITaskStore
{
    Task<IReadOnlyList<TaskItem>> GetForTenantAsync(string tenantId, CancellationToken ct);
}

class MemoryTaskStore(List<TaskItem> items) : ITaskStore
{
    public Task<IReadOnlyList<TaskItem>> GetForTenantAsync(string tenantId, CancellationToken ct)
    {
        ct.ThrowIfCancellationRequested();
        IReadOnlyList<TaskItem> found = items.Where(t => t.TenantId == tenantId).ToList();
        return Task.FromResult(found);
    }
}

class TaskService(ITaskStore store, Tenant tenant)
{
    public async Task<List<string>> GetOpenTitlesAsync(CancellationToken ct)
    {
        var items = await store.GetForTenantAsync(tenant.Id, ct);
        return items.Where(t => !t.Done).Select(t => t.Title).ToList();
    }
}`,
      output: `Send invoice`,
    },
    {
      type: 'list',
      items: [
        { en: 'The caller cannot forget the tenant filter, because the service takes the tenant from its constructor.', gu: 'Caller tenant filter ભૂલી શકતો નથી, કારણ કે service tenant ને constructor માંથી લે છે.' },
        { en: '`CancellationToken` travels all the way down, so a cancelled request stops working.', gu: '`CancellationToken` છેક નીચે સુધી જાય છે, એટલે cancel થયેલી request કામ અટકાવે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'For every piece of code ask three questions: **What happens with a lot of data? What happens when it fails? Who is allowed to call it?**',
        gu: 'દરેક code માટે ત્રણ પ્રશ્ન પૂછો: **ઘણો data હોય તો શું? Fail થાય તો શું? તેને call કરવાની છૂટ કોને?**',
      },
    },
  ],
  questions: [],
};
