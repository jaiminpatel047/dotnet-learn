import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-database-per-service',
  title: { en: 'Database per Service', gu: 'દરેક Service નું પોતાનું Database' },
  summary: { en: 'Give every service private data and learn how to combine information without shared tables.', gu: 'દરેક service ને ખાનગી data આપો અને shared tables વગર માહિતી કેવી રીતે જોડવી તે શીખો.' },
  difficulty: 'Medium',
  minutes: 19,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: '**Database per service** means only one service may read or write its data. Others must ask through its API or listen to its events. It can be a separate server, database or just a schema with its own login.', gu: '**Database per service** એટલે service નો data ફક્ત તે જ service વાંચે કે લખે. બીજાએ તેની API દ્વારા પૂછવું પડે અથવા તેના events સાંભળવા પડે. તે અલગ server, database કે પોતાના login વાળો schema હોઈ શકે.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'With shared tables, renaming one column can break five services, so nobody dares to change anything. Private data lets each service change its design and even choose a different database type.', gu: 'Shared tables હોય તો એક column નું નામ બદલવાથી પાંચ services તૂટી શકે, એટલે કોઈ કંઈ બદલવાની હિંમત ન કરે. ખાનગી data હોય તો દરેક service પોતાની design બદલી શકે અને અલગ પ્રકારનું database પણ પસંદ કરી શકે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'Each family in a building has its own cupboard. A neighbour does not open yours. They ring the bell and ask.', gu: 'Building માં દરેક પરિવારની પોતાની કબાટ હોય છે. પડોશી તમારી કબાટ ખોલતો નથી. તે bell વગાડીને પૂછે છે.' } },
    { type: 'h', text: { en: 'What you lose and how to replace it', gu: 'શું ગુમાવો અને તેનો વિકલ્પ' } },
    {
      type: 'table',
      head: [{ en: 'In one database', gu: 'એક database માં' }, { en: 'With separate databases', gu: 'અલગ databases માં' }],
      rows: [
        [{ en: 'JOIN across tables', gu: 'Tables વચ્ચે JOIN' }, { en: 'API composition or a local copy', gu: 'API composition કે local copy' }],
        [{ en: 'One transaction', gu: 'એક transaction' }, { en: 'Saga pattern', gu: 'Saga pattern' }],
        [{ en: 'Foreign keys', gu: 'Foreign keys' }, { en: 'Store the id and check in code', gu: 'Id રાખો અને કોડમાં ચકાસો' }],
        [{ en: 'Reports from all tables', gu: 'બધી tables માંથી reports' }, { en: 'A read model filled by events', gu: 'Events થી ભરાતું read model' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    { type: 'p', text: { en: 'Use it for real microservices. While you are still a modular monolith, a separate schema per module is a gentle first step.', gu: 'સાચા microservices માટે તે વાપરો. હજી modular monolith હો તો દરેક module માટે અલગ schema સરળ પહેલું પગલું છે.' } },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    { type: 'list', items: [
      { en: 'Letting a "report" read other services\' tables directly.', gu: '"Report" ને બીજી services ની tables સીધી વાંચવા દેવી.' },
      { en: 'Calling another service once per row (the **N+1** problem).', gu: 'દરેક row માટે બીજી service ને એક વાર call કરવો (**N+1** પ્રશ્ન).' },
      { en: 'Copying whole tables of another service when two or three fields are enough.', gu: 'બે-ત્રણ fields પૂરતા હોય છતાં બીજી service ની આખી tables copy કરવી.' },
    ] },
    { type: 'h', text: { en: 'Example 1: Separate connections', gu: 'ઉદાહરણ 1: અલગ connections' } },
    { type: 'p', text: { en: 'Each service has its own `appsettings.json` with its own database and login. Passwords come from a secret store, not from this file.', gu: 'દરેક service ની પોતાની `appsettings.json` હોય છે, પોતાના database અને login સાથે. Password આ file માંથી નહીં, secret store માંથી આવે છે.' } },
    { type: 'code', code: `// OrderService/appsettings.json
{
  "ConnectionStrings": {
    "Orders": "Server=localhost;Database=OrderDb;User Id=order_app;TrustServerCertificate=True"
  }
}

// CatalogService/appsettings.json
{
  "ConnectionStrings": {
    "Catalog": "Server=localhost;Database=CatalogDb;User Id=catalog_app;TrustServerCertificate=True"
  }
}` },
    { type: 'h', text: { en: 'Example 2: A DbContext that owns only its data', gu: 'ઉદાહરણ 2: ફક્ત પોતાના data વાળો DbContext' } },
    { type: 'p', text: { en: 'The order line stores the `ProductId` and a copy of the name and price **at the time of the order**. There is no link to the catalog table.', gu: 'Order line માં `ProductId` અને order **વખતના** name તથા price ની copy રહે છે. Catalog table સાથે કોઈ જોડાણ નથી.' } },
    { type: 'code', code: `using Microsoft.EntityFrameworkCore;

public class OrderLine
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string ProductName { get; set; } = "";
    public decimal UnitPrice { get; set; }
    public int Quantity { get; set; }
}

public class OrderDb(DbContextOptions<OrderDb> options) : DbContext(options)
{
    public DbSet<OrderLine> Lines => Set<OrderLine>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.HasDefaultSchema("ordering");
        model.Entity<OrderLine>().Property(line => line.UnitPrice).HasPrecision(18, 2);
    }
}` },
    { type: 'h', text: { en: 'Example 3: API composition', gu: 'ઉદાહરણ 3: API composition' } },
    { type: 'p', text: { en: 'To show orders with customer names, fetch both and join in code. Ask for all needed customers in **one** call.', gu: 'Customer નામ સાથે orders બતાવવા બંને data લાવો અને કોડમાં જોડો. બધા જરૂરી customers **એક** જ call માં માગો.' } },
    { type: 'code', code: `var orders = new[]
{
    new Order(1, 10), new Order(2, 11), new Order(3, 10)
};

var ids = orders.Select(order => order.CustomerId).Distinct().ToArray();
Console.WriteLine($"One call for ids: {string.Join(",", ids)}");

var names = GetNames(ids);

foreach (var order in orders)
{
    Console.WriteLine($"Order {order.Id}: {names[order.CustomerId]}");
}

static Dictionary<int, string> GetNames(int[] wanted)
{
    var all = new Dictionary<int, string> { [10] = "Asha", [11] = "Ravi" };
    return wanted.ToDictionary(id => id, id => all[id]);
}

record Order(int Id, int CustomerId);`, output: `One call for ids: 10,11
Order 1: Asha
Order 2: Ravi
Order 3: Asha` },
    { type: 'h', text: { en: 'Example 4: Keep a small local copy', gu: 'ઉદાહરણ 4: નાની local copy રાખો' } },
    { type: 'p', text: { en: 'The order service listens to `PriceChanged` events. It can then work even when the catalog service is down. A version number stops an old event from overwriting a new price.', gu: 'Order service `PriceChanged` events સાંભળે છે. પછી catalog service બંધ હોય તો પણ કામ ચાલે. Version number જૂના event ને નવી price બગાડતા રોકે છે.' } },
    { type: 'code', code: `var prices = new Dictionary<string, (decimal Price, int Version)>();

Apply(new PriceChanged("PEN", 20m, 1));
Apply(new PriceChanged("PEN", 25m, 3));
Apply(new PriceChanged("PEN", 22m, 2));

Console.WriteLine($"PEN costs {prices["PEN"].Price}");

void Apply(PriceChanged change)
{
    if (prices.TryGetValue(change.Code, out var current) && current.Version >= change.Version)
    {
        Console.WriteLine($"Ignored old version {change.Version}");
        return;
    }

    prices[change.Code] = (change.Price, change.Version);
}

record PriceChanged(string Code, decimal Price, int Version);`, output: `Ignored old version 2
PEN costs 25` },
    { type: 'h', text: { en: 'Example 5: A read model for reports', gu: 'ઉદાહરણ 5: Reports માટે read model' } },
    { type: 'p', text: { en: 'A reporting service collects events from many services into its own table, shaped for the screen. This is the idea behind **CQRS**: one model for writing and another for reading.', gu: 'Reporting service ઘણી services ના events પોતાની table માં ભેગા કરે છે, screen ને અનુકૂળ આકારમાં. આ **CQRS** નો વિચાર છે: લખવા માટે એક model અને વાંચવા માટે બીજું.' } },
    { type: 'code', code: `var report = new Dictionary<string, OrderSummary>();

report["order-42"] = new OrderSummary("Asha", 500, "placed");
Show();

report["order-42"] = report["order-42"] with { Status = "paid" };
Show();

report["order-42"] = report["order-42"] with { Status = "shipped" };
Show();

void Show()
{
    var row = report["order-42"];
    Console.WriteLine($"{row.Customer} | {row.Total} | {row.Status}");
}

record OrderSummary(string Customer, int Total, string Status);`, output: `Asha | 500 | placed
Asha | 500 | paid
Asha | 500 | shipped` },
    { type: 'tip', text: { en: 'Enforce ownership in the database itself: give each service a login that can reach only its own data.', gu: 'માલિકી database માં જ લાગુ કરો: દરેક service ને એવું login આપો જે ફક્ત પોતાના data સુધી પહોંચે.' } },
  ],
  questions: [],
};
