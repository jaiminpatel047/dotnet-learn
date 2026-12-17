import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'rate-limiting-output-caching',
  title: { en: 'Rate Limiting and Output Caching', gu: 'Rate Limiting અને Output Caching' },
  summary: {
    en: 'Protect an API from too many requests, and stop doing the same work again and again.',
    gu: 'API ને વધુ પડતી requests થી બચાવો, અને એક જ કામ વારંવાર કરવાનું બંધ કરો.',
  },
  difficulty: 'Medium',
  minutes: 24,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Rate limiting** says how many requests a caller may make in some time; extra ones are refused. **Output caching** keeps a finished response and gives it again without running the endpoint. One protects the server from callers, the other saves it from repeated work.',
        gu: '**Rate limiting** નક્કી કરે છે કે caller અમુક સમયમાં કેટલી requests કરી શકે; વધારાની નકારાય છે. **Output caching** તૈયાર response સાચવી રાખે છે અને endpoint ચલાવ્યા વગર ફરી આપે છે. એક server ને callers થી બચાવે છે, બીજું વારંવારના કામથી.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તે કેમ જોઈએ' } },
    {
      type: 'p',
      text: {
        en: 'One script with a bug can call your API thousands of times a second. One popular report can run the same heavy query for every user. Without limits and caching, one customer can make the system slow for all.',
        gu: 'Bug વાળી એક script તમારી API ને સેકન્ડમાં હજારો વાર call કરી શકે. એક લોકપ્રિય report દરેક user માટે એ જ ભારે query ચલાવી શકે. Limits અને caching વગર એક ગ્રાહક બધા માટે system ધીમી કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A temple gives only a few darshan tokens every hour: that is rate limiting. A tea stall keeps a full kettle ready in the morning rush instead of brewing one cup at a time: that is caching. And the kettle must be remade before the tea gets old.',
        gu: 'મંદિર દર કલાકે દર્શનના થોડા જ token આપે: તે rate limiting. ચાની લારી સવારની ભીડમાં એક એક cup બનાવવાને બદલે ભરેલી કીટલી તૈયાર રાખે: તે caching. અને ચા વાસી થાય તે પહેલાં કીટલી ફરી બનાવવી પડે.',
      },
    },
    { type: 'h', text: { en: 'The four limiters', gu: 'ચાર limiters' } },
    {
      type: 'table',
      head: [
        { en: 'Limiter', gu: 'Limiter' },
        { en: 'How it counts', gu: 'કેવી રીતે ગણે' },
        { en: 'Use for', gu: 'શેના માટે' },
      ],
      rows: [
        [{ en: 'Fixed window', gu: 'Fixed window' }, { en: 'N requests per time block. Can allow a double burst at the border of two blocks.', gu: 'દરેક સમય block માં N requests. બે block ની સીમા પર બમણો ધસારો આવી શકે.' }, { en: 'Simple limits.', gu: 'સાદી મર્યાદા.' }],
        [{ en: 'Sliding window', gu: 'Sliding window' }, { en: 'The window moves in small segments.', gu: 'Window નાના ભાગોમાં ખસે છે.' }, { en: 'Smoother limits.', gu: 'વધુ સરળ મર્યાદા.' }],
        [{ en: 'Token bucket', gu: 'Token bucket' }, { en: 'Tokens refill steadily; each request spends one.', gu: 'Tokens સતત ભરાય છે; દરેક request એક વાપરે છે.' }, { en: 'Allowing short bursts.', gu: 'ટૂંકો ધસારો ચલાવવા.' }],
        [{ en: 'Concurrency', gu: 'Concurrency' }, { en: 'N requests running at the same time.', gu: 'એકસાથે ચાલતી N requests.' }, { en: 'Heavy exports and reports.', gu: 'ભારે exports અને reports.' }],
      ],
    },
    { type: 'h', text: { en: 'How rate limiting works in ASP.NET Core', gu: 'ASP.NET Core માં rate limiting કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Register with `AddRateLimiter` and add `UseRateLimiter` to the pipeline (after authentication if you limit per user).', gu: '`AddRateLimiter` થી register કરો અને pipeline માં `UseRateLimiter` ઉમેરો (user દીઠ limit હોય તો authentication પછી).' },
        { en: 'Choose a **partition key**: user ID, tenant, API key or IP. Each key has its own counter.', gu: '**Partition key** પસંદ કરો: user ID, tenant, API key કે IP. દરેક key નો પોતાનો counter હોય છે.' },
        { en: 'Set the refused status to **429**. The default is 503.', gu: 'નકારવાનો status **429** રાખો. Default 503 છે.' },
        { en: 'The counters live in the memory of **one server**. With three servers the real limit is about three times higher; use a gateway or a shared store when the number must be exact.', gu: 'Counters **એક server** ની memory માં રહે છે. ત્રણ servers હોય તો ખરી મર્યાદા લગભગ ત્રણ ગણી થાય; આંકડો ચોક્કસ જોઈએ તો gateway કે સહિયારો store વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Response caching vs output caching', gu: 'Response caching અને output caching' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Response caching', gu: 'Response caching' },
        { en: 'Output caching', gu: 'Output caching' },
      ],
      rows: [
        [{ en: 'Who decides', gu: 'કોણ નક્કી કરે' }, { en: 'HTTP cache headers. The browser or proxy may keep a copy.', gu: 'HTTP cache headers. Browser કે proxy copy રાખી શકે.' }, { en: 'Your server policy.', gu: 'તમારા server ની policy.' }],
        [{ en: 'Client can bypass it', gu: 'Client તેને ટાળી શકે' }, { en: 'Yes, with a `no-cache` request header.', gu: 'હા, `no-cache` request header થી.' }, { en: 'No, by default the request header is ignored.', gu: 'ના, default માં તે request header અવગણાય છે.' }],
        [{ en: 'Remove an entry early', gu: 'Entry વહેલી કાઢવી' }, { en: 'Not possible for copies already at clients.', gu: 'Clients પાસે પહોંચી ગયેલી copies માટે શક્ય નથી.' }, { en: 'Yes, by **tag**.', gu: 'હા, **tag** થી.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'By default output caching stores only successful `GET` and `HEAD` responses, and skips requests with an `Authorization` header and responses that set cookies. That default protects you from showing one user\'s data to another.',
        gu: 'Default માં output caching ફક્ત સફળ `GET` અને `HEAD` responses સાચવે છે, અને `Authorization` header વાળી requests તથા cookie મૂકતા responses છોડી દે છે. આ default તમને એક user નો data બીજાને બતાવવાથી બચાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Caching private data without putting the **user and tenant** into the cache key.', gu: 'Cache key માં **user અને tenant** મૂક્યા વગર ખાનગી data cache કરવો.' },
        { en: 'Forgetting to evict after an update, so people see old data and think saving failed.', gu: 'Update પછી evict ભૂલવું, એટલે લોકો જૂનો data જુએ અને માને કે save થયું નથી.' },
        { en: 'Limiting by IP only. A whole office can share one IP, and behind a proxy everyone may look like the proxy unless forwarded headers are configured.', gu: 'ફક્ત IP થી limit કરવું. આખી office નો એક IP હોઈ શકે, અને proxy પાછળ forwarded headers ગોઠવ્યા ન હોય તો બધા proxy જ દેખાય.' },
        { en: 'Partitioning by a value the caller can invent freely: every new value gets a fresh limit and uses memory.', gu: 'Caller મનફાવે તેમ બનાવી શકે તે value થી partition કરવું: દરેક નવી value ને નવી limit મળે અને memory વપરાય.' },
        { en: 'Treating rate limiting as the only protection against attacks. Large attacks must be stopped before they reach the application.', gu: 'Rate limiting ને હુમલા સામેનું એકમાત્ર રક્ષણ માનવું. મોટા હુમલા application સુધી પહોંચે તે પહેલાં રોકવા પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A limiter in a console program', gu: 'ઉદાહરણ 1: Console program માં limiter' } },
    {
      type: 'p',
      text: {
        en: 'The same limiter classes work without a web server. Here we allow 3 permits in a window, and the window is very long, so the result is always the same. This file-based program pulls the types from the web SDK with the first line.',
        gu: 'એ જ limiter classes web server વગર પણ ચાલે છે. અહીં એક window માં 3 permits છે. પરિણામ હંમેશાં સરખું રહે તે માટે window ઘણી લાંબી રાખી છે. પહેલી line થી આ file-based program web SDK ના types લે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
using System.Threading.RateLimiting;

using var limiter = new FixedWindowRateLimiter(new FixedWindowRateLimiterOptions
{
    PermitLimit = 3,
    Window = TimeSpan.FromMinutes(10),
    QueueLimit = 0
});

for (int i = 1; i <= 5; i++)
{
    using var lease = limiter.AttemptAcquire();
    Console.WriteLine($"Request {i}: {(lease.IsAcquired ? "allowed" : "refused")}");
}`,
      output: `Request 1: allowed
Request 2: allowed
Request 3: allowed
Request 4: refused
Request 5: refused`,
    },
    { type: 'h', text: { en: 'Example 2: A named limit on one endpoint', gu: 'ઉદાહરણ 2: એક endpoint પર નામવાળી limit' } },
    {
      type: 'p',
      text: {
        en: 'Two requests per minute for the OTP endpoint. Other endpoints are not limited.',
        gu: 'OTP endpoint માટે મિનિટમાં બે requests. બીજાં endpoints પર limit નથી.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddFixedWindowLimiter("otp", o =>
    {
        o.PermitLimit = 2;
        o.Window = TimeSpan.FromMinutes(1);
    });
});

var app = builder.Build();
app.UseRateLimiter();

app.MapPost("/otp", () => "sent").RequireRateLimiting("otp");
app.MapGet("/home", () => "welcome");

app.Run();`,
      output: `POST /otp  -> 200
POST /otp  -> 200
POST /otp  -> 429
GET /home  -> 200`,
    },
    { type: 'h', text: { en: 'Example 3: A separate limit per tenant', gu: 'ઉદાહરણ 3: દરેક tenant માટે અલગ limit' } },
    {
      type: 'p',
      text: {
        en: 'Each tenant gets its own bucket, so a noisy company cannot use up the share of others. We also tell the caller when to retry. The tenant header keeps the sample short; in a real system read the tenant from the **validated token**.',
        gu: 'દરેક tenant ને પોતાનું bucket મળે છે, એટલે ધમાલ કરતી company બીજાનો હિસ્સો વાપરી ન શકે. Caller ને ફરી ક્યારે પ્રયાસ કરવો તે પણ કહીએ છીએ. Sample ટૂંકું રાખવા tenant header વાપર્યો છે; ખરી system માં tenant **ચકાસાયેલા token** માંથી વાંચો.',
      },
    },
    {
      type: 'code',
      code: `using System.Globalization;
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    options.OnRejected = (context, ct) =>
    {
        if (context.Lease.TryGetMetadata(MetadataName.RetryAfter, out var wait))
        {
            context.HttpContext.Response.Headers.RetryAfter =
                ((int)wait.TotalSeconds).ToString(CultureInfo.InvariantCulture);
        }
        return ValueTask.CompletedTask;
    };

    options.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(http =>
    {
        string tenant = http.Request.Headers["X-Tenant"].ToString();
        string key = tenant is "acme" or "globex" ? tenant : "unknown";

        return RateLimitPartition.GetTokenBucketLimiter(key, _ => new TokenBucketRateLimiterOptions
        {
            TokenLimit = 2,
            TokensPerPeriod = 2,
            ReplenishmentPeriod = TimeSpan.FromMinutes(1),
            QueueLimit = 0
        });
    });
});

var app = builder.Build();
app.UseRateLimiter();
app.MapGet("/tasks", () => "tasks");
app.Run();`,
      output: `acme    -> 200
acme    -> 200
acme    -> 429 (Retry-After: 60)
globex  -> 200`,
    },
    { type: 'h', text: { en: 'Example 4: Output caching with query keys', gu: 'ઉદાહરણ 4: Query keys સાથે output caching' } },
    {
      type: 'p',
      text: {
        en: 'The counter shows how many times the endpoint really ran. Each city gets its own cached copy.',
        gu: 'Counter બતાવે છે કે endpoint ખરેખર કેટલી વાર ચાલ્યું. દરેક શહેરને પોતાની cached copy મળે છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOutputCache();

var app = builder.Build();
app.UseOutputCache();

int runs = 0;

app.MapGet("/weather", (string city) => $"{city}: sunny (run {++runs})")
    .CacheOutput(p => p
        .Expire(TimeSpan.FromMinutes(5))
        .SetVaryByQuery("city"));

app.Run();`,
      output: `GET /weather?city=Surat   -> Surat: sunny (run 1)
GET /weather?city=Surat   -> Surat: sunny (run 1)
GET /weather?city=Rajkot  -> Rajkot: sunny (run 2)
GET /weather?city=Surat   -> Surat: sunny (run 1)`,
    },
    { type: 'h', text: { en: 'Example 5: Evict by tag after an update', gu: 'ઉદાહરણ 5: Update પછી tag થી evict' } },
    {
      type: 'p',
      text: {
        en: 'A product list is cached with the tag `products`. When a product is added, we remove everything with that tag, so the next reader gets fresh data at once.',
        gu: 'Product list `products` tag સાથે cache થાય છે. Product ઉમેરાય ત્યારે તે tag વાળું બધું કાઢી નાખીએ છીએ, એટલે આગળના વાચકને તરત તાજો data મળે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.OutputCaching;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOutputCache(options =>
{
    options.AddPolicy("products", p => p.Expire(TimeSpan.FromMinutes(10)).Tag("products"));
});

var app = builder.Build();
app.UseOutputCache();

var products = new List<string> { "Pen" };

app.MapGet("/products", () => string.Join(", ", products)).CacheOutput("products");

app.MapPost("/products/{name}", async (string name, IOutputCacheStore cache, CancellationToken ct) =>
{
    products.Add(name);
    await cache.EvictByTagAsync("products", ct);
    return Results.NoContent();
});

app.Run();`,
      output: `GET /products          -> Pen
POST /products/Book    -> 204
GET /products          -> Pen, Book`,
    },
    {
      type: 'list',
      items: [
        { en: 'With several servers, use a shared output cache store (for example the Redis one), otherwise eviction clears only one server.', gu: 'અનેક servers હોય તો સહિયારો output cache store (જેમ કે Redis વાળો) વાપરો, નહીં તો eviction ફક્ત એક server સાફ કરે.' },
        { en: 'The `List` here is only for the demo. It is not safe for many writers at once.', gu: 'અહીંનો `List` ફક્ત demo માટે છે. એકસાથે ઘણા લખનાર માટે સલામત નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Before caching, ask: **who may see this, and how old may it be?** If you cannot answer both, do not cache yet.',
        gu: 'Cache કરતાં પહેલાં પૂછો: **આ કોણ જોઈ શકે, અને કેટલું જૂનું ચાલે?** બંનેનો જવાબ ન હોય તો હજી cache ન કરો.',
      },
    },
  ],
  questions: [],
};
