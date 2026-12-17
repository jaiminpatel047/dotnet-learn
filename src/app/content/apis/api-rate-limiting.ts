import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-rate-limiting',
  title: { en: 'Rate Limiting', gu: 'Rate Limiting' },
  summary: { en: 'Limit how many requests a caller may send, and behave well when you are limited.', gu: 'Caller કેટલી request મોકલી શકે તે મર્યાદિત કરો, અને limit લાગે ત્યારે યોગ્ય રીતે વર્તો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Rate limiting** allows only a certain number of requests in a certain time, for example 100 requests per minute per user. Extra requests are rejected, usually with status `429 Too Many Requests`.',
        gu: '**Rate limiting** નક્કી સમયમાં નક્કી સંખ્યાની જ request ચાલવા દે છે, જેમ કે દરેક user માટે એક minute માં 100 request. વધારાની request નકારાય છે, સામાન્ય રીતે `429 Too Many Requests` status સાથે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One buggy script in a loop can send thousands of requests and make the API slow for everyone. A limit protects the server, keeps usage fair, slows down password guessing and controls cost.',
        gu: 'Loop માં ફસાયેલી એક ભૂલવાળી script હજારો request મોકલીને બધા માટે API ધીમી કરી શકે. Limit server ને બચાવે છે, વપરાશ સમાન રાખે છે, password અનુમાન ધીમું કરે છે અને ખર્ચ કાબૂમાં રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A temple or a museum lets in only a fixed number of people at a time. Others are not refused forever; they are told to wait a little and come again.',
        gu: 'મંદિર કે museum માં એક સમયે નક્કી સંખ્યામાં જ લોકોને અંદર જવા દે છે. બાકીનાને કાયમ માટે ના નથી કહેતા; થોડી વાર રાહ જોઈને આવવાનું કહે છે.',
      },
    },
    { type: 'h', text: { en: 'The common methods', gu: 'સામાન્ય રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'રીત' },
        { en: 'How it counts', gu: 'કેવી રીતે ગણે છે' },
      ],
      rows: [
        [{ en: 'Fixed window', gu: 'Fixed window' }, { en: 'N requests per block of time. The count resets when the block ends.', gu: 'સમયના દરેક ખંડમાં N request. ખંડ પૂરો થતાં ગણતરી reset.' }],
        [{ en: 'Sliding window', gu: 'Sliding window' }, { en: 'Like fixed window, but the window moves in small steps, so bursts at the edge are smaller.', gu: 'Fixed window જેવું, પણ window નાના પગલે ખસે છે, એટલે કિનારા પર અચાનક ધસારો ઓછો થાય.' }],
        [{ en: 'Token bucket', gu: 'Token bucket' }, { en: 'Each request takes a token. Tokens refill at a steady rate. Short bursts are allowed.', gu: 'દરેક request એક token લે છે. Token સ્થિર દરે ભરાય છે. ટૂંકો ધસારો ચાલે છે.' }],
        [{ en: 'Concurrency', gu: 'Concurrency' }, { en: 'Only N requests may run at the same moment.', gu: 'એક જ ક્ષણે ફક્ત N request ચાલી શકે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'One global limit for everyone, so one noisy caller blocks all others. Limit **per user or API key**.', gu: 'બધા માટે એક જ global limit, જેથી એક ભારે caller બાકી બધાને રોકે. **દરેક user કે API key** માટે limit રાખો.' },
        { en: 'Using only the IP address. Many users in one office can share one IP.', gu: 'ફક્ત IP address વાપરવું. એક office ના ઘણા users એક જ IP વાપરી શકે.' },
        { en: 'Keeping counts in memory when you have several servers. Each server then has its own count. Use a shared store such as Redis, or limit at the API gateway.', gu: 'ઘણા server હોય ત્યારે ગણતરી memory માં રાખવી. દરેક server ની અલગ ગણતરી થાય છે. Redis જેવો shared store વાપરો, અથવા API gateway પર limit લગાવો.' },
        { en: 'As a client, retrying immediately after `429`. That makes things worse.', gu: 'Client તરીકે `429` પછી તરત retry કરવું. તેનાથી સ્થિતિ વધુ બગડે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: What a rejected request looks like', gu: 'ઉદાહરણ 1: નકારાયેલી request કેવી દેખાય' } },
    {
      type: 'p',
      text: {
        en: 'A good API tells the caller when to try again, using the `Retry-After` header (in seconds).',
        gu: 'સારી API `Retry-After` header (seconds માં) થી caller ને કહે છે કે ફરી ક્યારે પ્રયત્ન કરવો.',
      },
    },
    {
      type: 'code',
      code: `GET /products HTTP/1.1
Host: api.example.com

HTTP/1.1 429 Too Many Requests
Retry-After: 30
Content-Type: application/problem+json

{
  "title": "Too many requests",
  "status": 429,
  "detail": "Limit is 100 requests per minute."
}`,
    },
    { type: 'h', text: { en: 'Example 2: Watch the limit with curl', gu: 'ઉદાહરણ 2: curl થી limit જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Send several requests and print only the status code. Run it only against your own API. The output is a sample for a limit of 5.',
        gu: 'ઘણી request મોકલો અને ફક્ત status code print કરો. ફક્ત તમારી પોતાની API પર ચલાવો. Output 5 ની limit માટેનો નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `for i in 1 2 3 4 5 6 7; do
  curl -s -o /dev/null -w "request $i: %{http_code}\\n" http://localhost:5000/ping
done`,
      output: `request 1: 200
request 2: 200
request 3: 200
request 4: 200
request 5: 200
request 6: 429
request 7: 429`,
    },
    { type: 'h', text: { en: 'Example 3: Fixed window in ASP.NET Core', gu: 'ઉદાહરણ 3: ASP.NET Core માં Fixed window' } },
    {
      type: 'p',
      text: {
        en: 'Rate limiting is built into ASP.NET Core (.NET 7 and later). The default rejection status is `503`, so set `429` yourself. This policy is shared by all callers.',
        gu: 'Rate limiting ASP.NET Core માં built-in છે (.NET 7 અને પછી). Default rejection status `503` છે, એટલે `429` તમારે set કરવો. આ policy બધા callers વચ્ચે વહેંચાય છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    options.AddFixedWindowLimiter("basic", limiter =>
    {
        limiter.PermitLimit = 5;
        limiter.Window = TimeSpan.FromSeconds(10);
        limiter.QueueLimit = 0;
    });
});

var app = builder.Build();

app.UseRateLimiter();

app.MapGet("/ping", () => "pong").RequireRateLimiting("basic");

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 4: A separate bucket for each user', gu: 'ઉદાહરણ 4: દરેક user માટે અલગ bucket' } },
    {
      type: 'p',
      text: {
        en: 'A **partition** gives every caller its own counter. Here signed-in users are identified by name and others by IP address, and the response includes `Retry-After`.',
        gu: '**Partition** દરેક caller ને પોતાનું અલગ counter આપે છે. અહીં sign in થયેલા user નામથી અને બાકીના IP address થી ઓળખાય છે, અને response માં `Retry-After` આવે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    options.AddPolicy("per-user", context =>
    {
        var key = context.User.Identity?.Name
            ?? context.Connection.RemoteIpAddress?.ToString()
            ?? "unknown";

        return RateLimitPartition.GetTokenBucketLimiter(key, _ => new TokenBucketRateLimiterOptions
        {
            TokenLimit = 20,
            TokensPerPeriod = 10,
            ReplenishmentPeriod = TimeSpan.FromSeconds(10),
            QueueLimit = 0
        });
    });

    options.OnRejected = (context, cancellationToken) =>
    {
        if (context.Lease.TryGetMetadata(MetadataName.RetryAfter, out var retryAfter))
        {
            context.HttpContext.Response.Headers.RetryAfter =
                ((int)Math.Ceiling(retryAfter.TotalSeconds)).ToString();
        }
        return ValueTask.CompletedTask;
    };
});

var app = builder.Build();

app.UseRateLimiter();

app.MapGet("/products", () => new[] { "Pen", "Book" })
   .RequireRateLimiting("per-user");

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'If your app uses authentication, call `UseRateLimiter` after `UseAuthentication`, so the user name is known.',
        gu: 'App માં authentication હોય તો `UseRateLimiter` ને `UseAuthentication` પછી call કરો, જેથી user નું નામ ખબર હોય.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A polite client', gu: 'ઉદાહરણ 5: સમજદાર client' } },
    {
      type: 'p',
      text: {
        en: 'When you consume an API, read `Retry-After`, wait, and give up after a few tries. If the header is missing, wait longer each time (**backoff**).',
        gu: 'API વાપરો ત્યારે `Retry-After` વાંચો, રાહ જુઓ, અને થોડા પ્રયત્ન પછી છોડી દો. Header ન હોય તો દર વખતે વધુ રાહ જુઓ (**backoff**).',
      },
    },
    {
      type: 'code',
      code: `using System.Net;

using var http = new HttpClient { BaseAddress = new Uri("https://api.example.com") };

async Task<HttpResponseMessage> GetWithRetryAsync(string path, int maxAttempts = 4)
{
    for (int attempt = 1; ; attempt++)
    {
        var response = await http.GetAsync(path);

        if (response.StatusCode != HttpStatusCode.TooManyRequests || attempt == maxAttempts)
        {
            return response;
        }

        var wait = response.Headers.RetryAfter?.Delta
            ?? TimeSpan.FromSeconds(Math.Pow(2, attempt));

        response.Dispose();
        Console.WriteLine($"Limited. Waiting {wait.TotalSeconds} s");
        await Task.Delay(wait + TimeSpan.FromMilliseconds(Random.Shared.Next(0, 500)));
    }
}

var result = await GetWithRetryAsync("/products");
Console.WriteLine((int)result.StatusCode);`,
    },
    {
      type: 'tip',
      text: {
        en: 'The small random wait is called **jitter**. It stops many clients from retrying at exactly the same moment.',
        gu: 'થોડી random રાહને **jitter** કહે છે. તેનાથી ઘણા client એક જ ક્ષણે retry કરતા નથી.',
      },
    },
  ],
  questions: [],
};
