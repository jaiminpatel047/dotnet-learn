import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'bp-microservices',
  title: { en: 'Microservices', gu: 'Microservices' },
  summary: { en: 'Small services that are deployed and scaled on their own.', gu: 'નાની services જે પોતાની રીતે deploy અને scale થાય છે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'In the **microservices** pattern, one big application is split into small services. Each service does **one business job**, owns **its own data**, and can be **deployed and scaled independently**.',
        gu: '**Microservices** pattern માં એક મોટી application ને નાની services માં વહેંચવામાં આવે છે. દરેક service **એક business કામ** કરે છે, **પોતાનો data** રાખે છે, અને **સ્વતંત્ર રીતે deploy અને scale** થઈ શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'In a monolith, a small change in the catalog means testing and deploying the whole app. If only search is busy, you still copy the entire app to handle the load. Microservices let each team release its part on its own schedule and scale only what is busy.',
        gu: 'Monolith માં catalog માં નાનો ફેરફાર કરવો હોય તો પણ આખી app test અને deploy કરવી પડે. ફક્ત search વ્યસ્ત હોય તો પણ load સંભાળવા આખી app ની નકલ કરવી પડે. Microservices માં દરેક team પોતાનો ભાગ પોતાના સમયે release કરે છે અને ફક્ત વ્યસ્ત ભાગને scale કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A food court has separate counters: pizza, juice, dosa. If the juice counter is crowded, they add one more person there only. If the pizza oven breaks, you can still buy a dosa.',
        gu: 'Food court માં અલગ counters હોય છે: pizza, juice, dosa. Juice counter પર ભીડ હોય તો ફક્ત ત્યાં જ એક માણસ વધારે મૂકે છે. Pizza નું oven બગડે તો પણ તમે dosa ખરીદી શકો છો.',
      },
    },
    { type: 'h', text: { en: 'The key rules', gu: 'મુખ્ય નિયમો' } },
    {
      type: 'list',
      items: [
        { en: '**One service, one database.** Other services never read your tables directly. They call your API or listen to your events.', gu: '**એક service, એક database.** બીજી services તમારા tables સીધા ક્યારેય વાંચતી નથી. તે તમારી API call કરે છે અથવા તમારા events સાંભળે છે.' },
        { en: '**Split by business capability** (orders, payments, catalog), not by technical layer (UI, logic, data).', gu: '**Business કામ પ્રમાણે વહેંચો** (orders, payments, catalog), technical layer (UI, logic, data) પ્રમાણે નહીં.' },
        { en: '**Deploy alone.** If two services must always be released together, they are really one service.', gu: '**એકલા deploy કરો.** બે services હંમેશા સાથે જ release કરવી પડે, તો ખરેખર તે એક જ service છે.' },
        { en: '**Design for failure.** The network will be slow or down sometimes. Use timeouts, retries and circuit breakers.', gu: '**Failure ધ્યાનમાં રાખીને design કરો.** Network ક્યારેક ધીમું કે બંધ હશે જ. Timeouts, retries અને circuit breakers વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Trade-offs', gu: 'ફાયદા અને ગેરફાયદા' } },
    {
      type: 'table',
      head: [
        { en: 'You gain', gu: 'તમને મળે છે' },
        { en: 'You pay', gu: 'તમે ચૂકવો છો' },
      ],
      rows: [
        [{ en: 'Independent deploys per team', gu: 'દરેક team ના સ્વતંત્ર deploy' }, { en: 'More pipelines, more repos, more versions to track', gu: 'વધુ pipelines, વધુ repos, વધુ versions સંભાળવા' }],
        [{ en: 'Scale only the busy service', gu: 'ફક્ત વ્યસ્ત service ને scale કરો' }, { en: 'Network calls are slower and can fail', gu: 'Network calls ધીમા છે અને fail થઈ શકે' }],
        [{ en: 'One failure does not stop everything', gu: 'એક failure બધું બંધ નથી કરતું' }, { en: 'No simple database transaction across services', gu: 'Services વચ્ચે સાદું database transaction નથી' }],
        [{ en: 'Each service can use the best tool', gu: 'દરેક service શ્રેષ્ઠ tool વાપરી શકે' }, { en: 'Debugging needs tracing and central logs', gu: 'Debugging માટે tracing અને central logs જોઈએ' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Several teams work on the same product and block each other.', gu: 'ઘણી teams એક જ product પર કામ કરે છે અને એકબીજાને રોકે છે.' },
        { en: 'Parts of the system have very different load (search vs. admin pages).', gu: 'System ના ભાગો પર load ખૂબ અલગ છે (search vs. admin pages).' },
        { en: '**Not** for a new product with a small team. Start with a clean, modular monolith and split later when the pain is real.', gu: 'નાની team સાથે નવા product માટે **નહીં**. સાફ, modular monolith થી શરૂ કરો અને તકલીફ ખરેખર આવે ત્યારે વહેંચો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Scale only what is busy', gu: 'ઉદાહરણ 1: ફક્ત વ્યસ્ત ભાગને scale કરો' } },
    {
      type: 'p',
      text: {
        en: 'Each instance can handle 200 requests per second. Compare how many copies we need with services versus one big app.',
        gu: 'દરેક instance પ્રતિ second 200 requests સંભાળી શકે છે. Services અને એક મોટી app માં કેટલી નકલ જોઈએ તેની સરખામણી કરો.',
      },
    },
    {
      type: 'code',
      code: `var load = new Dictionary<string, int>
{
    ["catalog"] = 900,
    ["orders"] = 120,
    ["payments"] = 60
};

const int perInstance = 200;
int total = 0;

Console.WriteLine("Microservices: scale each service on its own");

foreach (var (service, requests) in load)
{
    int instances = (int)Math.Ceiling(requests / (double)perInstance);
    total += requests;
    Console.WriteLine($"  {service,-9}{requests,4} req/s -> {instances} instance(s)");
}

int copies = (int)Math.Ceiling(total / (double)perInstance);
Console.WriteLine($"Monolith: {total} req/s -> {copies} copies of the WHOLE app");`,
      output: `Microservices: scale each service on its own
  catalog   900 req/s -> 5 instance(s)
  orders    120 req/s -> 1 instance(s)
  payments   60 req/s -> 1 instance(s)
Monolith: 1080 req/s -> 6 copies of the WHOLE app`,
    },
    {
      type: 'p',
      text: {
        en: 'With the monolith, the quiet payments code is also copied 6 times, with its memory, connections and startup cost.',
        gu: 'Monolith માં શાંત payments નો code પણ તેની memory, connections અને startup ખર્ચ સાથે 6 વાર copy થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Two services talking over HTTP', gu: 'ઉદાહરણ 2: HTTP પર વાત કરતી બે services' } },
    {
      type: 'p',
      text: {
        en: 'The catalog service owns product data. The order service does not touch the catalog database. It asks through the public API, so the catalog team can change its tables freely.',
        gu: 'Catalog service પાસે product data છે. Order service catalog database ને અડતી નથી. તે public API દ્વારા પૂછે છે, તેથી catalog team પોતાના tables મુક્ત રીતે બદલી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `// Catalog service: Program.cs
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var products = new Dictionary<int, decimal> { [1] = 10m, [2] = 250m };

app.MapGet("/products/{id:int}/price", (int id) =>
    products.TryGetValue(id, out var price) ? Results.Ok(price) : Results.NotFound());

app.Run();

// Order service: Program.cs
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpClient("catalog", client =>
{
    client.BaseAddress = new Uri("http://catalog-service");
    client.Timeout = TimeSpan.FromSeconds(2);
});

var app = builder.Build();

app.MapPost("/orders", async (int productId, int quantity, IHttpClientFactory factory) =>
{
    var catalog = factory.CreateClient("catalog");
    var price = await catalog.GetFromJsonAsync<decimal>($"/products/{productId}/price");
    return Results.Ok(new { productId, quantity, total = price * quantity });
});

app.Run();`,
    },
    {
      type: 'tip',
      text: {
        en: 'Interview tip: never answer "microservices are always better". Say when you would **not** use them, and mention the cost: network failures, data consistency, and operations work.',
        gu: 'Interview tip: "microservices હંમેશા સારી છે" એવો જવાબ ક્યારેય ન આપો. તમે ક્યારે **ન** વાપરો તે કહો, અને ખર્ચ જણાવો: network failures, data consistency અને operations નું કામ.',
      },
    },
  ],
  questions: [],
};
