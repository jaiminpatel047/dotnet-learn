import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-monolith',
  title: { en: 'Monolith vs Microservices', gu: 'Monolith અને Microservices' },
  summary: { en: 'Understand one big application versus many small services, and when each one is the right choice.', gu: 'એક મોટી application અને ઘણી નાની services વચ્ચેનો ફરક સમજો, અને ક્યારે કઈ પસંદ કરવી.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'A **monolith** is one application: all features are built, deployed and run together. **Microservices** split the system into small services. Each service does one business job, runs on its own and talks to others over the network.', gu: '**Monolith** એટલે એક જ application: બધા features સાથે build, deploy અને run થાય છે. **Microservices** system ને નાની services માં વહેંચે છે. દરેક service એક business કામ કરે છે, અલગ ચાલે છે અને network દ્વારા બીજી services સાથે વાત કરે છે.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'When a system and its team grow, one codebase can become slow to change: a small fix needs a full deployment, and one bug can bring everything down. Microservices let teams release and scale parts separately. The price is more moving parts.', gu: 'System અને team મોટી થાય ત્યારે એક જ codebase માં ફેરફાર ધીમો પડે છે: નાના fix માટે આખું deploy કરવું પડે અને એક bug બધું બંધ કરી શકે. Microservices થી teams દરેક ભાગને અલગ release અને scale કરી શકે છે. તેની કિંમત છે: સંભાળવા જેવી વધુ વસ્તુઓ.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'A monolith is like a home kitchen: one person can cook everything, and it is simple. Microservices are like a food court: each stall has its own cook, stock and timing. One stall can close and the others still serve, but someone has to manage the whole place.', gu: 'Monolith ઘરના રસોડા જેવું છે: એક વ્યક્તિ બધું બનાવી શકે અને કામ સરળ રહે. Microservices food court જેવા છે: દરેક stall નો પોતાનો રસોઇયો, સામાન અને સમય. એક stall બંધ થાય તો પણ બીજા ચાલે, પણ આખી જગ્યાનું સંચાલન કોઈએ કરવું પડે.' } },
    { type: 'h', text: { en: 'Side by side', gu: 'સામસામે સરખામણી' } },
    {
      type: 'table',
      head: [{ en: 'Point', gu: 'મુદ્દો' }, { en: 'Monolith', gu: 'Monolith' }, { en: 'Microservices', gu: 'Microservices' }],
      rows: [
        [{ en: 'Deployment', gu: 'Deployment' }, { en: 'One unit', gu: 'એક જ unit' }, { en: 'Each service separately', gu: 'દરેક service અલગ' }],
        [{ en: 'Calls between parts', gu: 'ભાગો વચ્ચે call' }, { en: 'Method call, fast', gu: 'Method call, ઝડપી' }, { en: 'Network call, can fail', gu: 'Network call, fail થઈ શકે' }],
        [{ en: 'Data', gu: 'Data' }, { en: 'Usually one database', gu: 'સામાન્ય રીતે એક database' }, { en: 'A database per service', gu: 'દરેક service નું અલગ database' }],
        [{ en: 'Scaling', gu: 'Scaling' }, { en: 'The whole app', gu: 'આખી app' }, { en: 'Only the busy service', gu: 'ફક્ત વ્યસ્ત service' }],
        [{ en: 'Operations', gu: 'Operations' }, { en: 'Simple', gu: 'સરળ' }, { en: 'Needs monitoring and automation', gu: 'Monitoring અને automation જોઈએ' }],
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે શું વાપરવું' } },
    { type: 'list', items: [
      { en: 'Start with a **monolith** for a new product or a small team.', gu: 'નવી product કે નાની team માટે **monolith** થી શરૂ કરો.' },
      { en: 'A **modular monolith** (one deployment, clearly separated modules) is a very good middle step.', gu: '**Modular monolith** (એક deployment, સ્પષ્ટ અલગ modules) વચ્ચેનું ખૂબ સારું પગલું છે.' },
      { en: 'Move to **microservices** when teams block each other or one part needs very different scaling.', gu: 'Teams એકબીજાને અટકાવે અથવા કોઈ એક ભાગને ઘણું અલગ scaling જોઈએ ત્યારે **microservices** તરફ જાઓ.' },
    ] },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    { type: 'list', items: [
      { en: 'Starting with many services before you understand the business.', gu: 'Business સમજ્યા પહેલાં જ ઘણી services બનાવવી.' },
      { en: 'A **distributed monolith**: services that must always be deployed together. You pay the cost and get no benefit.', gu: '**Distributed monolith**: એવી services જેને હંમેશાં સાથે જ deploy કરવી પડે. ખર્ચ થાય પણ ફાયદો ન મળે.' },
      { en: 'Many services sharing one set of database tables.', gu: 'ઘણી services એક જ database tables વાપરે.' },
    ] },
    { type: 'h', text: { en: 'Example 1: The two shapes', gu: 'ઉદાહરણ 1: બે આકાર' } },
    { type: 'p', text: { en: 'The same online shop drawn in both styles.', gu: 'એક જ online shop બંને રીતે દોરેલી છે.' } },
    { type: 'code', code: `Monolith
  Browser -> [ Shop App: Catalog | Orders | Payments ] -> [ ShopDb ]

Microservices
  Browser -> Gateway -> Catalog Service -> CatalogDb
                     -> Order Service   -> OrderDb
                     -> Payment Service -> PaymentDb` },
    { type: 'h', text: { en: 'Example 2: A method call inside a monolith', gu: 'ઉદાહરણ 2: Monolith ની અંદર method call' } },
    { type: 'p', text: { en: 'The order code calls the catalog code directly. No network is involved.', gu: 'Order નો કોડ catalog ના કોડને સીધો call કરે છે. વચ્ચે network નથી.' } },
    { type: 'code', code: `var catalog = new Catalog();
var orders = new Orders(catalog);

Console.WriteLine(orders.Place("BOOK", 2));

class Catalog
{
    public int PriceOf(string code) => code == "BOOK" ? 250 : 100;
}

class Orders(Catalog catalog)
{
    public string Place(string code, int quantity) =>
        $"Order: {quantity} x {code} = {catalog.PriceOf(code) * quantity}";
}`, output: `Order: 2 x BOOK = 500` },
    { type: 'h', text: { en: 'Example 3: A modular monolith', gu: 'ઉદાહરણ 3: Modular monolith' } },
    { type: 'p', text: { en: 'Orders now knows only an **interface**. The modules are separated, so one of them can later move out.', gu: 'હવે Orders ફક્ત **interface** ને ઓળખે છે. Modules અલગ છે, એટલે પછીથી કોઈ એકને બહાર ખસેડી શકાય.' } },
    { type: 'code', code: `ICatalogModule catalog = new CatalogModule();
var orders = new OrderModule(catalog);

Console.WriteLine(orders.Total("PEN", 5));

public interface ICatalogModule
{
    int PriceOf(string code);
}

class CatalogModule : ICatalogModule
{
    private readonly Dictionary<string, int> prices = new() { ["PEN"] = 20 };

    public int PriceOf(string code) => prices[code];
}

class OrderModule(ICatalogModule catalog)
{
    public int Total(string code, int quantity) => catalog.PriceOf(code) * quantity;
}`, output: `100` },
    { type: 'h', text: { en: 'Example 4: The same call across services', gu: 'ઉદાહરણ 4: એ જ call બે services વચ્ચે' } },
    { type: 'p', text: { en: 'Now Catalog is its own web app. The Order service calls it with `HttpClient`. These are two separate `Program.cs` files.', gu: 'હવે Catalog અલગ web app છે. Order service તેને `HttpClient` થી call કરે છે. આ બે અલગ `Program.cs` files છે.' } },
    { type: 'code', code: `// CatalogService/Program.cs
var app = WebApplication.CreateBuilder(args).Build();
app.MapGet("/prices/{code}", (string code) => new Price(code, 250));
app.Run();

record Price(string Code, int Amount);

// OrderService/Program.cs
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddHttpClient("catalog", client =>
{
    client.BaseAddress = new Uri("http://localhost:5001");
    client.Timeout = TimeSpan.FromSeconds(3);
});

var app = builder.Build();

app.MapGet("/quote/{code}/{quantity:int}",
    async (string code, int quantity, IHttpClientFactory factory) =>
{
    var client = factory.CreateClient("catalog");
    var price = await client.GetFromJsonAsync<Price>($"/prices/{code}");
    return Results.Ok(new { code, total = price!.Amount * quantity });
});

app.Run();

record Price(string Code, int Amount);` },
    { type: 'p', text: { en: 'The call can now be slow or fail, so it needs a **timeout**. That is the new responsibility you take on.', gu: 'હવે call ધીમો પડી શકે કે fail થઈ શકે, એટલે **timeout** જોઈએ. આ નવી જવાબદારી તમારા માથે આવે છે.' } },
    { type: 'h', text: { en: 'Example 5: Running the services together', gu: 'ઉદાહરણ 5: Services ને સાથે ચલાવવી' } },
    { type: 'p', text: { en: 'A `docker-compose.yml` file describes each service as its own container. It assumes each folder has a `Dockerfile`.', gu: '`docker-compose.yml` file દરેક service ને અલગ container તરીકે વર્ણવે છે. દરેક folder માં `Dockerfile` હોય તેમ ધાર્યું છે.' } },
    { type: 'code', code: `services:
  catalog:
    build: ./CatalogService
    ports:
      - "5001:8080"

  orders:
    build: ./OrderService
    ports:
      - "5002:8080"
    environment:
      CatalogUrl: http://catalog:8080
    depends_on:
      - catalog` },
    { type: 'p', text: { en: 'Inside this network, `orders` reaches the other service by the name `catalog`. To use the setting, read `builder.Configuration["CatalogUrl"]` instead of the fixed address in Example 4.', gu: 'આ network ની અંદર `orders` બીજી service ને `catalog` નામથી શોધે છે. આ setting વાપરવા માટે Example 4 ના fixed address ને બદલે `builder.Configuration["CatalogUrl"]` વાંચો.' } },
    { type: 'tip', text: { en: 'Microservices solve team and scaling problems. If you do not have those problems yet, a clean monolith is the better design.', gu: 'Microservices team અને scaling ના પ્રશ્નો ઉકેલે છે. એ પ્રશ્નો હજી ન હોય તો સ્વચ્છ monolith વધુ સારી design છે.' } },
  ],
  questions: [],
};
