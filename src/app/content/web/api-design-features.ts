import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-design-features',
  title: { en: 'API Design Features', gu: 'API Design Features' },
  summary: {
    en: 'Minimal APIs or controllers, versioning without breaking clients, health checks and OpenAPI.',
    gu: 'Minimal APIs કે controllers, clients ને તોડ્યા વગર versioning, health checks અને OpenAPI.',
  },
  difficulty: 'Medium',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An API is a **promise** to other programs. Good API design keeps that promise while the code changes: a clear style, **versions** for breaking changes, **health checks** for the people who run it, and an **OpenAPI** document for the people who call it.',
        gu: 'API બીજા programs ને આપેલું **વચન** છે. સારી API design code બદલાય તો પણ તે વચન પાળે છે: સ્પષ્ટ શૈલી, તોડી નાખે તેવા ફેરફાર માટે **versions**, ચલાવનારા માટે **health checks**, અને call કરનારા માટે **OpenAPI** document.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તે કેમ જોઈએ' } },
    {
      type: 'p',
      text: {
        en: 'You can refactor your own classes any day. You cannot change a response that a mobile app installed on thousands of phones depends on. These decisions are expensive to undo.',
        gu: 'પોતાની classes ગમે ત્યારે refactor કરી શકો. પણ હજારો phones માં install થયેલી mobile app જેના પર આધાર રાખે તે response બદલી ન શકો. આ નિર્ણયો પાછા ફેરવવા મોંઘા છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A restaurant menu is a contract. You may add dishes any time. If you replace what "Thali" contains without telling anyone, regular customers are upset. So you print a "New Thali" and keep the old one for a while.',
        gu: 'Restaurant નું menu એક કરાર છે. નવી વાનગી ગમે ત્યારે ઉમેરી શકો. "Thali" માં શું આવે તે કહ્યા વગર બદલો તો કાયમી ગ્રાહકો નારાજ થાય. એટલે "New Thali" છાપો અને જૂની થોડો સમય રાખો.',
      },
    },
    { type: 'h', text: { en: 'Minimal APIs or controllers', gu: 'Minimal APIs કે controllers' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Minimal APIs', gu: 'Minimal APIs' },
        { en: 'Controllers', gu: 'Controllers' },
      ],
      rows: [
        [{ en: 'Style', gu: 'શૈલી' }, { en: 'Functions mapped to routes.', gu: 'Routes સાથે જોડેલાં functions.' }, { en: 'Classes with actions and attributes.', gu: 'Actions અને attributes વાળી classes.' }],
        [{ en: 'Shared behaviour', gu: 'સહિયારું વર્તન' }, { en: 'Route groups and endpoint filters.', gu: 'Route groups અને endpoint filters.' }, { en: 'Base classes and MVC filters.', gu: 'Base classes અને MVC filters.' }],
        [{ en: 'Good fit', gu: 'ક્યાં યોગ્ય' }, { en: 'Small services, high speed, native AOT.', gu: 'નાની services, ઊંચી ઝડપ, native AOT.' }, { en: 'Large teams with existing MVC code and filters.', gu: 'MVC code અને filters ધરાવતી મોટી teams.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Both are fully supported and can live in one application. Pick one as the team standard. Whichever you choose, keep business logic **out** of the endpoint.',
        gu: 'બંનેને પૂરો support છે અને એક application માં સાથે રહી શકે. Team standard તરીકે એક પસંદ કરો. જે પસંદ કરો, business logic endpoint ની **બહાર** રાખો.',
      },
    },
    { type: 'h', text: { en: 'Versioning', gu: 'Versioning' } },
    {
      type: 'list',
      items: [
        { en: '**Not breaking**: adding an optional field, adding a new endpoint. No new version needed.', gu: '**તોડતું નથી**: optional field કે નવું endpoint ઉમેરવું. નવા version ની જરૂર નથી.' },
        { en: '**Breaking**: removing or renaming a field, changing its type or meaning, making an optional input required.', gu: '**તોડે છે**: field કાઢવી કે નામ બદલવું, તેનો type કે અર્થ બદલવો, optional input ને ફરજિયાત કરવો.' },
        { en: 'Ways to ask for a version: in the URL (`/v1/orders`, easiest to see), in a query string, or in a header.', gu: 'Version માંગવાની રીતો: URL માં (`/v1/orders`, સૌથી સ્પષ્ટ), query string માં, કે header માં.' },
        { en: 'For larger projects the `Asp.Versioning` NuGet packages add version sets, default versions and deprecation headers. Below we show the idea with plain route groups.', gu: 'મોટા projects માટે `Asp.Versioning` NuGet packages version sets, default version અને deprecation headers ઉમેરે છે. નીચે સાદા route groups થી વિચાર બતાવ્યો છે.' },
        { en: 'Announce when the old version will be switched off, and watch the logs to see who still calls it.', gu: 'જૂનું version ક્યારે બંધ થશે તે જાહેર કરો, અને logs માં જુઓ કે હજી કોણ call કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Health checks', gu: 'Health checks' } },
    {
      type: 'p',
      text: {
        en: 'A load balancer or Kubernetes asks two different questions. **Liveness**: is the process alive, or must it be restarted? **Readiness**: can it take traffic right now? A database outage should make a service not ready, but restarting it will not repair the database, so keep it out of liveness.',
        gu: 'Load balancer કે Kubernetes બે અલગ પ્રશ્ન પૂછે છે. **Liveness**: process જીવે છે, કે restart કરવી પડશે? **Readiness**: અત્યારે traffic લઈ શકે? Database બંધ હોય તો service ready ન ગણાય, પણ restart કરવાથી database સુધરશે નહીં, એટલે તેને liveness થી બહાર રાખો.',
      },
    },
    { type: 'h', text: { en: 'OpenAPI', gu: 'OpenAPI' } },
    {
      type: 'p',
      text: {
        en: 'OpenAPI is a machine-readable description of your endpoints. Tools use it to show documentation and to generate client code. Current ASP.NET Core can create the document itself with the `Microsoft.AspNetCore.OpenApi` package. A screen to try requests (such as Swagger UI or Scalar) is added separately.',
        gu: 'OpenAPI તમારાં endpoints નું machine વાંચી શકે તેવું વર્ણન છે. Tools તેનાથી documentation બતાવે અને client code બનાવે. હાલનું ASP.NET Core `Microsoft.AspNetCore.OpenApi` package થી document જાતે બનાવી શકે છે. Requests અજમાવવાની screen (જેમ કે Swagger UI કે Scalar) અલગથી ઉમેરાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Returning database entities directly, so a new column silently becomes part of the API.', gu: 'Database entities સીધી પાછી આપવી, એટલે નવો column ચૂપચાપ API નો ભાગ બને.' },
        { en: 'Returning 200 with `success: false` for errors. Use proper status codes and **Problem Details**.', gu: 'Errors માટે `success: false` સાથે 200 આપવું. યોગ્ય status codes અને **Problem Details** વાપરો.' },
        { en: 'List endpoints without paging and without a maximum page size.', gu: 'Paging અને મહત્તમ page size વગરનાં list endpoints.' },
        { en: 'One health endpoint that checks every external system and restarts healthy servers when one of them is slow.', gu: 'એક જ health endpoint બધી બહારની systems તપાસે અને એક ધીમી પડે તો સાજા servers restart થાય.' },
        { en: 'Showing the API documentation and detailed health information to the public.', gu: 'API documentation અને health ની વિગતો બધા માટે ખુલ્લી રાખવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A route group with typed results', gu: 'ઉદાહરણ 1: Typed results વાળું route group' } },
    {
      type: 'p',
      text: {
        en: '`MapGroup` gives shared settings to many endpoints. `Results<Ok<Book>, NotFound>` says exactly what can come back, and OpenAPI can read that.',
        gu: '`MapGroup` ઘણાં endpoints ને સહિયારી settings આપે છે. `Results<Ok<Book>, NotFound>` સ્પષ્ટ કહે છે કે શું પાછું આવી શકે, અને OpenAPI તે વાંચી શકે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Http.HttpResults;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

Book[] books = [new(1, "Gitanjali"), new(2, "Godan")];

var group = app.MapGroup("/books").WithTags("Books");

group.MapGet("/", () => books);

group.MapGet("/{id:int}", Results<Ok<Book>, NotFound> (int id) =>
{
    var book = books.FirstOrDefault(b => b.Id == id);
    return book is null ? TypedResults.NotFound() : TypedResults.Ok(book);
});

app.Run();

record Book(int Id, string Title);`,
      output: `GET /books/2
200 {"id":2,"title":"Godan"}
GET /books/9
404`,
    },
    { type: 'h', text: { en: 'Example 2: An endpoint filter for paging rules', gu: 'ઉદાહરણ 2: Paging ના નિયમ માટે endpoint filter' } },
    {
      type: 'p',
      text: {
        en: 'The filter runs before the handler and can stop the request. Here nobody can ask for a million rows at once.',
        gu: 'Filter handler પહેલાં ચાલે છે અને request અટકાવી શકે છે. અહીં કોઈ એકસાથે દસ લાખ rows માંગી ન શકે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/numbers", (int page, int size) =>
        Enumerable.Range((page - 1) * size + 1, size))
    .AddEndpointFilter(async (context, next) =>
    {
        int page = context.GetArgument<int>(0);
        int size = context.GetArgument<int>(1);

        if (page is < 1 or > 1000 || size is < 1 or > 100)
        {
            return Results.ValidationProblem(new Dictionary<string, string[]>
            {
                ["paging"] = ["page must be 1 to 1000 and size 1 to 100"]
            });
        }

        return await next(context);
    });

app.Run();`,
      output: `GET /numbers?page=2&size=3
200 [4,5,6]
GET /numbers?page=1&size=5000
400 Validation problem: page must be 1 to 1000 and size 1 to 100`,
    },
    { type: 'h', text: { en: 'Example 3: Two versions side by side', gu: 'ઉદાહરણ 3: બે versions સાથે સાથે' } },
    {
      type: 'p',
      text: {
        en: 'Version 2 splits the single `name` field into two. That is a breaking change, so version 1 stays as it was. Both read the same data; only the response shape differs.',
        gu: 'Version 2 એક `name` field ને બેમાં વહેંચે છે. આ તોડનારો ફેરફાર છે, એટલે version 1 જેવું હતું તેવું રહે છે. બંને એક જ data વાંચે છે; ફક્ત response નો આકાર અલગ છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var user = new User("Asha", "Patel");

var v1 = app.MapGroup("/v1");
v1.MapGet("/me", (HttpContext http) =>
{
    http.Response.Headers["Deprecation-Info"] = "use /v2/me";
    return new { name = $"{user.First} {user.Last}" };
});

var v2 = app.MapGroup("/v2");
v2.MapGet("/me", () => new { firstName = user.First, lastName = user.Last });

app.Run();

record User(string First, string Last);`,
      output: `GET /v1/me
200 {"name":"Asha Patel"}
GET /v2/me
200 {"firstName":"Asha","lastName":"Patel"}`,
    },
    { type: 'h', text: { en: 'Example 4: Liveness and readiness', gu: 'ઉદાહરણ 4: Liveness અને readiness' } },
    {
      type: 'p',
      text: {
        en: 'We register a check with the tag `ready`. The live endpoint runs no checks at all. The `Database` class here is a switch that stands for a real connection test.',
        gu: 'આપણે `ready` tag સાથે check નોંધીએ છીએ. Live endpoint કોઈ check ચલાવતું નથી. અહીંનો `Database` class ખરા connection test ને બદલે એક switch છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.Extensions.Diagnostics.HealthChecks;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<Database>();
builder.Services.AddHealthChecks()
    .AddCheck<DatabaseCheck>("database", tags: ["ready"]);

var app = builder.Build();

app.MapHealthChecks("/health/live", new HealthCheckOptions { Predicate = _ => false });
app.MapHealthChecks("/health/ready", new HealthCheckOptions
{
    Predicate = check => check.Tags.Contains("ready")
});
app.MapPost("/demo/database-down", (Database db) => { db.IsUp = false; });

app.Run();

class Database
{
    public bool IsUp { get; set; } = true;
}

class DatabaseCheck(Database db) : IHealthCheck
{
    public Task<HealthCheckResult> CheckHealthAsync(HealthCheckContext context, CancellationToken ct = default)
    {
        var result = db.IsUp
            ? HealthCheckResult.Healthy()
            : HealthCheckResult.Unhealthy("Database is not reachable");
        return Task.FromResult(result);
    }
}`,
      output: `GET /health/live   -> 200 Healthy
GET /health/ready  -> 200 Healthy
POST /demo/database-down
GET /health/live   -> 200 Healthy
GET /health/ready  -> 503 Unhealthy`,
    },
    { type: 'h', text: { en: 'Example 5: A documented API with OpenAPI', gu: 'ઉદાહરણ 5: OpenAPI વાળી documented API' } },
    {
      type: 'p',
      text: {
        en: 'First add the package with `dotnet add package Microsoft.AspNetCore.OpenApi`. The document appears at `/openapi/v1.json`. We map it only in development, and give the endpoint a name, a summary and its possible status codes.',
        gu: 'પહેલાં `dotnet add package Microsoft.AspNetCore.OpenApi` થી package ઉમેરો. Document `/openapi/v1.json` પર મળે છે. આપણે તે ફક્ત development માં map કરીએ છીએ, અને endpoint ને નામ, summary અને શક્ય status codes આપીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOpenApi();
builder.Services.AddProblemDetails();

var app = builder.Build();
app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.MapPost("/orders", (OrderRequest request) =>
    {
        if (request.Quantity < 1)
        {
            return Results.Problem("Quantity must be at least 1", statusCode: 400);
        }
        return Results.Created("/orders/1", new OrderResponse(1, request.Product, request.Quantity));
    })
    .WithName("CreateOrder")
    .WithSummary("Create a new order")
    .Produces<OrderResponse>(StatusCodes.Status201Created)
    .ProducesProblem(StatusCodes.Status400BadRequest);

app.Run();

record OrderRequest(string Product, int Quantity);

record OrderResponse(int Id, string Product, int Quantity);`,
    },
    {
      type: 'list',
      items: [
        { en: 'Request and response records are the **contract**. They are separate from database entities.', gu: 'Request અને response records **કરાર** છે. તે database entities થી અલગ છે.' },
        { en: 'Every error has the same Problem Details shape, so a client needs only one error handler.', gu: 'દરેક error નો Problem Details આકાર એક જ છે, એટલે client ને એક જ error handler જોઈએ.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Before releasing, compare the new OpenAPI document with the old one. A removed or renamed line is a warning that some client will break.',
        gu: 'Release પહેલાં નવા OpenAPI document ને જૂના સાથે સરખાવો. કાઢેલી કે નામ બદલેલી line ચેતવણી છે કે કોઈ client તૂટશે.',
      },
    },
  ],
  questions: [],
};
