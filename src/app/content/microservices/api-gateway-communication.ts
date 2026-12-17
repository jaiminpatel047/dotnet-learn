import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-gateway-communication',
  title: { en: 'API Gateway and Service Communication', gu: 'API Gateway અને Service વચ્ચે વાતચીત' },
  summary: {
    en: 'Choose between monolith and microservices, put one front door before them and let them talk safely.',
    gu: 'Monolith કે microservices પસંદ કરો, તેમની આગળ એક મુખ્ય દરવાજો મૂકો અને તેમને સુરક્ષિત રીતે વાત કરાવો.',
  },
  difficulty: 'Medium',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A system can be built as **one application** or as **many small services**. Once you have many services you need three things: a single entry point (**API gateway**), a way to find each other (**service discovery**) and a rule for how they talk (**synchronous** or **asynchronous**).',
        gu: 'System ને **એક application** તરીકે કે **ઘણી નાની services** તરીકે બનાવી શકાય. ઘણી services હોય એટલે ત્રણ વસ્તુ જોઈએ: એક જ પ્રવેશ દ્વાર (**API gateway**), એકબીજાને શોધવાની રીત (**service discovery**) અને વાત કરવાનો નિયમ (**synchronous** કે **asynchronous**).',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'These choices are expensive to change later. A junior writes the code inside a service. A senior decides where the service boundary is, what happens when the other side is slow, and whether splitting is worth the cost at all.',
        gu: 'આ નિર્ણયો પાછળથી બદલવા મોંઘા પડે છે. Junior service ની અંદરનો code લખે છે. Senior નક્કી કરે છે કે service ની સીમા ક્યાં રહેશે, સામેની બાજુ ધીમી હોય તો શું થશે, અને service ને અલગ કરવી ખરેખર ફાયદાકારક છે કે નહીં.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a hospital. The **reception desk** is the gateway: patients do not search the building, they ask at one desk. The **notice board of room numbers** is service discovery. A **phone call** to the lab is synchronous: you wait on the line. A **slip dropped in the lab tray** is asynchronous: you go on with your work.',
        gu: 'Hospital નો વિચાર કરો. **Reception** એટલે gateway: દર્દી આખી ઇમારત ફંફોસતા નથી, એક જ ટેબલ પર પૂછે છે. **રૂમ નંબરનું board** એટલે service discovery. Lab ને **phone** કરવો એટલે synchronous: તમે line પર રાહ જુઓ છો. Lab ની tray માં **ચિઠ્ઠી મૂકવી** એટલે asynchronous: તમે તમારું કામ ચાલુ રાખો છો.',
      },
    },
    { type: 'h', text: { en: 'Monolith, modular monolith, microservices', gu: 'Monolith, modular monolith, microservices' } },
    {
      type: 'table',
      head: [
        { en: 'Style', gu: 'પ્રકાર' },
        { en: 'What it means', gu: 'અર્થ' },
        { en: 'Good when', gu: 'ક્યારે સારું' },
      ],
      rows: [
        [
          { en: 'Monolith', gu: 'Monolith' },
          { en: 'One deployable app, usually one database.', gu: 'એક જ deploy થતી app, સામાન્ય રીતે એક database.' },
          { en: 'Small team, new product.', gu: 'નાની team, નવી product.' },
        ],
        [
          { en: 'Modular monolith', gu: 'Modular monolith' },
          { en: 'One app split into modules that talk only through interfaces.', gu: 'એક જ app, પણ modules માં વહેંચેલી, જે ફક્ત interfaces દ્વારા વાત કરે.' },
          { en: 'Growing product, the usual best starting point.', gu: 'વધતી product, સામાન્ય રીતે શરૂઆત માટે સૌથી સારું.' },
        ],
        [
          { en: 'Microservices', gu: 'Microservices' },
          { en: 'Many apps, each with its own data and release cycle.', gu: 'ઘણી apps, દરેકનો પોતાનો data અને release નો સમય.' },
          { en: 'Several teams that must release and scale on their own.', gu: 'ઘણી teams જેમને અલગથી release અને scale કરવું જ પડે.' },
        ],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If two services must always be changed and deployed together, they are really one service. This is called a **distributed monolith**: all the cost of microservices and none of the benefit.',
        gu: 'જો બે services ને હંમેશા સાથે જ બદલવી અને deploy કરવી પડે, તો તે ખરેખર એક જ service છે. તેને **distributed monolith** કહે છે: microservices નો બધો ખર્ચ અને ફાયદો એક પણ નહીં.',
      },
    },
    { type: 'h', text: { en: 'What an API gateway does', gu: 'API gateway શું કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '**Routing**: `/products` goes to the catalog service, `/orders` to the order service.', gu: '**Routing**: `/products` catalog service પાસે જાય, `/orders` order service પાસે.' },
        { en: '**Cross-cutting work** in one place: TLS, token checking, rate limiting, request logging.', gu: '**બધાને લાગુ પડતાં કામ** એક જગ્યાએ: TLS, token ચકાસણી, rate limiting, request logging.' },
        { en: '**Load balancing** across copies of a service and skipping unhealthy ones.', gu: 'Service ની અનેક નકલો વચ્ચે **load balancing** અને બીમાર નકલ ટાળવી.' },
        { en: 'It must stay **thin**. Business rules in a gateway turn it into a new monolith.', gu: 'તે **પાતળું** રહેવું જોઈએ. Gateway માં business rules મૂકશો તો તે નવો monolith બની જશે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'In .NET the common choice is **YARP** (Yet Another Reverse Proxy), a free open-source library from Microsoft that runs as a normal ASP.NET Core app. The gateway checks the token at the door, but **each service should still check permissions** itself.',
        gu: '.NET માં સામાન્ય પસંદગી **YARP** (Yet Another Reverse Proxy) છે, જે Microsoft ની મફત open-source library છે અને સામાન્ય ASP.NET Core app તરીકે ચાલે છે. Gateway દરવાજે token તપાસે, છતાં **દરેક service એ પોતે પણ permission તપાસવી** જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Service discovery', gu: 'Service discovery' } },
    {
      type: 'p',
      text: {
        en: 'Containers are started and stopped all the time, so their addresses change. Code should ask for a **name** such as `catalog`, and something else turns the name into a real address: configuration, DNS, Kubernetes services or a registry such as Consul.',
        gu: 'Containers સતત શરૂ અને બંધ થતા રહે છે, એટલે તેમના address બદલાય છે. Code એ `catalog` જેવું **નામ** માગવું, અને બીજું કોઈ તે નામને સાચા address માં ફેરવે: configuration, DNS, Kubernetes services કે Consul જેવી registry.',
      },
    },
    { type: 'h', text: { en: 'Synchronous or asynchronous', gu: 'Synchronous કે asynchronous' } },
    {
      type: 'table',
      head: [
        { en: 'Way', gu: 'રીત' },
        { en: 'Caller waits?', gu: 'Caller રાહ જુએ?' },
        { en: 'Use it for', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [
          { en: 'HTTP / REST', gu: 'HTTP / REST' },
          { en: 'Yes', gu: 'હા' },
          { en: 'Queries from browsers and outside partners.', gu: 'Browser અને બહારના partners ની queries.' },
        ],
        [
          { en: 'gRPC', gu: 'gRPC' },
          { en: 'Yes', gu: 'હા' },
          { en: 'Fast, strongly typed calls between your own services.', gu: 'તમારી પોતાની services વચ્ચે ઝડપી અને strongly typed calls.' },
        ],
        [
          { en: 'Message broker', gu: 'Message broker' },
          { en: 'No', gu: 'ના' },
          { en: 'Work that can happen later, or news many services care about.', gu: 'પાછળથી થઈ શકે તેવું કામ, કે એવા સમાચાર જેમાં ઘણી services ને રસ હોય.' },
        ],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'In a chain of synchronous calls the chances multiply. If a request needs 4 services and each is up 99.9% of the time, the whole request succeeds only about 99.6% of the time, and its delay is the sum of all delays.',
        gu: 'Synchronous calls ની સાંકળમાં શક્યતાઓનો ગુણાકાર થાય છે. જો એક request ને 4 services જોઈએ અને દરેક 99.9% સમય ચાલુ હોય, તો આખી request આશરે 99.6% વખત જ સફળ થાય, અને તેનો વિલંબ બધા વિલંબનો સરવાળો હોય.',
      },
    },
    { type: 'h', text: { en: 'How one request travels', gu: 'એક request કેવી રીતે મુસાફરી કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The client calls the gateway. It knows only this one address.', gu: 'Client gateway ને call કરે છે. તેને ફક્ત આ એક address ખબર છે.' },
        { en: 'The gateway checks the token and the rate limit, then matches a route.', gu: 'Gateway token અને rate limit તપાસે, પછી route મેળવે.' },
        { en: 'Service discovery gives a healthy copy of the target service.', gu: 'Service discovery target service ની એક તંદુરસ્ત નકલ આપે.' },
        { en: 'The service answers what it can now, and publishes an event for the slow work.', gu: 'Service અત્યારે આપી શકાય તે જવાબ આપે, અને ધીમા કામ માટે event publish કરે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Splitting into microservices before the boundaries of the business are understood.', gu: 'Business ની સીમાઓ સમજાય તે પહેલાં microservices માં વહેંચી દેવું.' },
        { en: 'One service reading the tables of another service directly.', gu: 'એક service બીજી service નાં tables સીધાં વાંચે.' },
        { en: 'No timeout on calls between services, so one slow service freezes all of them.', gu: 'Services વચ્ચેના calls પર timeout ન રાખવો, એટલે એક ધીમી service બધીને અટકાવી દે.' },
        { en: 'Running a single copy of the gateway. It is the front door, so it needs at least two.', gu: 'Gateway ની એક જ નકલ ચલાવવી. તે મુખ્ય દરવાજો છે, એટલે ઓછામાં ઓછી બે જોઈએ.' },
        { en: 'Trusting a user id header that came from outside. The gateway must remove it and set it again, and services must not be reachable around the gateway.', gu: 'બહારથી આવેલા user id header પર ભરોસો કરવો. Gateway એ તે કાઢીને ફરી મૂકવું જોઈએ, અને gateway ને બાજુએ રાખીને services સુધી પહોંચાવું ન જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A module boundary inside a monolith', gu: 'ઉદાહરણ 1: Monolith ની અંદર module ની સીમા' } },
    {
      type: 'p',
      text: {
        en: 'Ordering needs a price. It asks through the `ICatalog` interface and never touches the catalog data. If catalog becomes a separate service later, only the class behind the interface changes.',
        gu: 'Ordering ને price જોઈએ છે. તે `ICatalog` interface દ્વારા પૂછે છે અને catalog ના data ને અડતું પણ નથી. પાછળથી catalog અલગ service બને, તો ફક્ત interface પાછળનો class બદલાય.',
      },
    },
    {
      type: 'code',
      code: `var orders = new OrderModule(new CatalogModule());
Console.WriteLine(orders.Place("pen", 3));
Console.WriteLine(orders.Place("car", 1));

public interface ICatalog
{
    decimal? PriceOf(string product);
}

public class CatalogModule : ICatalog
{
    private readonly Dictionary<string, decimal> prices = new() { ["pen"] = 10, ["book"] = 120 };

    public decimal? PriceOf(string product)
    {
        return prices.TryGetValue(product, out var price) ? price : null;
    }
}

public class OrderModule(ICatalog catalog)
{
    public string Place(string product, int quantity)
    {
        var price = catalog.PriceOf(product);
        return price is null
            ? $"{product}: not found"
            : $"{product} x {quantity} = {price * quantity}";
    }
}`,
      output: `pen x 3 = 30
car: not found`,
    },
    { type: 'h', text: { en: 'Example 2: How a gateway picks a route', gu: 'ઉદાહરણ 2: Gateway route કેવી રીતે પસંદ કરે' } },
    {
      type: 'p',
      text: {
        en: 'This tiny router shows the main idea: the **longest matching prefix** wins, and copies of a service take turns (**round robin**).',
        gu: 'આ નાનું router મુખ્ય વિચાર બતાવે છે: **સૌથી લાંબો મળતો prefix** જીતે છે, અને service ની નકલો વારાફરતી કામ લે છે (**round robin**).',
      },
    },
    {
      type: 'code',
      code: `var routes = new List<Route>
{
    new("/orders", ["orders-1", "orders-2"]),
    new("/orders/reports", ["reports-1"]),
    new("/products", ["catalog-1"])
};

string[] requests = ["/orders/5", "/orders/6", "/orders/reports/today", "/orders/7", "/users/1"];

foreach (var path in requests)
{
    var route = routes
        .Where(r => path == r.Prefix || path.StartsWith(r.Prefix + "/"))
        .MaxBy(r => r.Prefix.Length);

    Console.WriteLine($"{path} -> {route?.Next() ?? "404"}");
}

public class Route(string prefix, string[] servers)
{
    private int count;

    public string Prefix { get; } = prefix;

    public string Next()
    {
        return servers[count++ % servers.Length];
    }
}`,
      output: `/orders/5 -> orders-1
/orders/6 -> orders-2
/orders/reports/today -> reports-1
/orders/7 -> orders-1
/users/1 -> 404`,
    },
    { type: 'h', text: { en: 'Example 3: A real gateway with YARP', gu: 'ઉદાહરણ 3: YARP થી સાચું gateway' } },
    {
      type: 'p',
      text: {
        en: 'This is a complete gateway app. Add the package with `dotnet add package Yarp.ReverseProxy`. Routes are written in code here so that everything is in one place. Real projects usually keep them in `appsettings.json` and call `LoadFromConfig`.',
        gu: 'આ એક પૂરી gateway app છે. Package `dotnet add package Yarp.ReverseProxy` થી ઉમેરો. બધું એક જગ્યાએ દેખાય એટલે અહીં routes code માં લખ્યા છે. સાચા projects સામાન્ય રીતે તેને `appsettings.json` માં રાખે છે અને `LoadFromConfig` call કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Threading.RateLimiting;
using Yarp.ReverseProxy.Configuration;
using Yarp.ReverseProxy.Transforms;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddPolicy("per-client", context => RateLimitPartition.GetFixedWindowLimiter(
        context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 100, Window = TimeSpan.FromMinutes(1) }));
});

var route = new RouteConfig
{
    RouteId = "products",
    ClusterId = "catalog",
    RateLimiterPolicy = "per-client",
    Match = new RouteMatch { Path = "/products/{**rest}" }
}
.WithTransformPathRemovePrefix("/products")
.WithTransformRequestHeader("X-Gateway", "shop", append: false);

var cluster = new ClusterConfig
{
    ClusterId = "catalog",
    LoadBalancingPolicy = "RoundRobin",
    Destinations = new Dictionary<string, DestinationConfig>
    {
        ["first"] = new() { Address = "http://catalog-1:8080/" },
        ["second"] = new() { Address = "http://catalog-2:8080/" }
    }
};

builder.Services.AddReverseProxy().LoadFromMemory([route], [cluster]);

var app = builder.Build();
app.UseRateLimiter();
app.MapReverseProxy();
app.Run();`,
    },
    {
      type: 'list',
      items: [
        { en: '`GET /products/5` on the gateway becomes `GET /5` on one of the catalog copies.', gu: 'Gateway પરનું `GET /products/5` catalog ની કોઈ એક નકલ પર `GET /5` બને છે.' },
        { en: 'The 101st request of one client in a minute gets status 429.', gu: 'એક client ની એક minute માં 101મી request ને status 429 મળે છે.' },
        { en: 'To demand a login on a route, set `AuthorizationPolicy` and add authentication to the gateway.', gu: 'કોઈ route પર login ફરજિયાત કરવા `AuthorizationPolicy` મૂકો અને gateway માં authentication ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Call a service by name', gu: 'ઉદાહરણ 4: Service ને નામથી call કરો' } },
    {
      type: 'p',
      text: {
        en: 'With `Microsoft.Extensions.ServiceDiscovery` the code says `catalog`, and the real address comes from configuration or from the platform. `https+http://` means "use HTTPS if there is one, otherwise HTTP".',
        gu: '`Microsoft.Extensions.ServiceDiscovery` સાથે code ફક્ત `catalog` કહે છે, અને સાચું address configuration કે platform પાસેથી આવે છે. `https+http://` એટલે "HTTPS હોય તો તે વાપરો, નહીં તો HTTP".',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.Extensions.ServiceDiscovery@10.*

var builder = WebApplication.CreateBuilder(args);

// Normally this line lives in appsettings.json or an environment variable
builder.Configuration["Services:catalog:http:0"] = "localhost:5101";

builder.Services.AddServiceDiscovery();
builder.Services.AddHttpClient("catalog", client =>
{
    client.BaseAddress = new Uri("https+http://catalog");
    client.Timeout = TimeSpan.FromSeconds(3);
})
.AddServiceDiscovery();

var app = builder.Build();

app.MapGet("/price/{name}", async (string name, IHttpClientFactory factory, CancellationToken token) =>
{
    var client = factory.CreateClient("catalog");
    var response = await client.GetAsync($"/products/{Uri.EscapeDataString(name)}", token);
    return response.IsSuccessStatusCode
        ? Results.Content(await response.Content.ReadAsStringAsync(token), "application/json")
        : Results.StatusCode((int)response.StatusCode);
});

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'On the server you only change configuration, for example the environment variable `Services__catalog__http__0`. The code stays the same.',
        gu: 'Server પર તમારે ફક્ત configuration બદલવાનું, જેમ કે environment variable `Services__catalog__http__0`. Code તેમ જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Answer now, work later', gu: 'ઉદાહરણ 5: જવાબ હમણાં, કામ પછી' } },
    {
      type: 'p',
      text: {
        en: 'Placing an order should not wait for the email and the invoice. The API saves the request in a queue and returns **202 Accepted** with an address to check the status.',
        gu: 'Order મૂકતી વખતે email અને invoice માટે રાહ ન જોવી જોઈએ. API request ને queue માં મૂકે છે અને status જોવાના address સાથે **202 Accepted** પાછું આપે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web

using System.Collections.Concurrent;
using System.Threading.Channels;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton(Channel.CreateBounded<Guid>(100));
builder.Services.AddSingleton<ConcurrentDictionary<Guid, string>>();
builder.Services.AddHostedService<OrderWorker>();

var app = builder.Build();

app.MapPost("/orders", async (Channel<Guid> queue, ConcurrentDictionary<Guid, string> status, CancellationToken token) =>
{
    var id = Guid.NewGuid();
    status[id] = "Waiting";
    await queue.Writer.WriteAsync(id, token);
    return Results.Accepted($"/orders/{id}", new { id });
});

app.MapGet("/orders/{id:guid}", (Guid id, ConcurrentDictionary<Guid, string> status) =>
    status.TryGetValue(id, out var state) ? Results.Ok(new { id, state }) : Results.NotFound());

app.Run();

public class OrderWorker(Channel<Guid> queue, ConcurrentDictionary<Guid, string> status) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        await foreach (var id in queue.Reader.ReadAllAsync(stoppingToken))
        {
            await Task.Delay(2000, stoppingToken); // pretend to make an invoice
            status[id] = "Done";
        }
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'A `Channel` lives in memory. If the app restarts, waiting work is **lost**.', gu: '`Channel` memory માં રહે છે. App restart થાય તો બાકી કામ **ખોવાઈ જાય**.' },
        { en: 'For work that must not be lost, or that another service must do, use a message broker such as RabbitMQ or Kafka.', gu: 'જે કામ ખોવાવું ન જોઈએ, કે જે બીજી service એ કરવાનું હોય, તેના માટે RabbitMQ કે Kafka જેવો message broker વાપરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A useful question in design reviews: "Does the user need this result **now**?" If not, it probably should not be a synchronous call.',
        gu: 'Design review માં કામ લાગતો પ્રશ્ન: "શું user ને આ પરિણામ **હમણાં જ** જોઈએ છે?" જો ના, તો કદાચ તે synchronous call ન હોવો જોઈએ.',
      },
    },
  ],
  questions: [],
};
