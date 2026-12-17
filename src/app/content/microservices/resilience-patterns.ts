import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'resilience-patterns',
  title: { en: 'Resilience Patterns', gu: 'Resilience Patterns (ટકી રહેવાની રીતો)' },
  summary: {
    en: 'Use timeout, retry, circuit breaker, bulkhead and idempotency so that one failure does not become many.',
    gu: 'Timeout, retry, circuit breaker, bulkhead અને idempotency વાપરો, જેથી એક failure અનેક ન બને.',
  },
  difficulty: 'Hard',
  minutes: 32,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Resilience** is the ability of a system to keep serving when something it depends on is slow or broken. **Fault tolerance** does not mean nothing fails. It means a failure stays small and the system recovers.',
        gu: '**Resilience** એટલે system જેના પર આધાર રાખે છે તે ધીમું કે બંધ હોય ત્યારે પણ સેવા ચાલુ રાખવાની ક્ષમતા. **Fault tolerance** નો અર્થ એ નથી કે કંઈ fail ન થાય. અર્થ એ છે કે failure નાનું રહે અને system ફરી સાજી થાય.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Big outages usually start small. A payment service becomes slow, requests wait for it, threads and connections pile up, and soon pages that have nothing to do with payments stop working. This is a **cascading failure**.',
        gu: 'મોટા outage સામાન્ય રીતે નાનેથી શરૂ થાય છે. Payment service ધીમી પડે, requests રાહ જુએ, threads અને connections ભેગાં થાય, અને થોડી વારમાં payment સાથે કંઈ લેવાદેવા ન હોય તેવાં pages પણ બંધ થાય. આને **cascading failure** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'The electric **fuse** in your house is a circuit breaker: it cuts the line before the wires burn. The separate **compartments of a ship** are bulkheads: water in one does not sink the whole ship. Pressing the **lift button** ten times is idempotent: the lift still comes once.',
        gu: 'ઘરનો **fuse** circuit breaker છે: વાયર બળે તે પહેલાં line કાપે છે. વહાણના **અલગ ખાના** bulkhead છે: એકમાં પાણી ભરાય તો આખું વહાણ ડૂબતું નથી. **Lift નું button** દસ વાર દબાવવું idempotent છે: lift તો એક જ વાર આવે છે.',
      },
    },
    { type: 'h', text: { en: 'The patterns', gu: 'Patterns' } },
    {
      type: 'table',
      head: [
        { en: 'Pattern', gu: 'Pattern' },
        { en: 'Question it answers', gu: 'કયા પ્રશ્નનો જવાબ' },
      ],
      rows: [
        [{ en: 'Timeout', gu: 'Timeout' }, { en: 'How long will I wait?', gu: 'હું કેટલી વાર રાહ જોઈશ?' }],
        [{ en: 'Retry', gu: 'Retry' }, { en: 'Is it worth trying again, and after how long?', gu: 'ફરી પ્રયત્ન કરવો કે નહીં, અને કેટલી વાર પછી?' }],
        [{ en: 'Circuit breaker', gu: 'Circuit breaker' }, { en: 'Should I stop calling for a while?', gu: 'થોડી વાર call કરવાનું બંધ કરું?' }],
        [{ en: 'Bulkhead', gu: 'Bulkhead' }, { en: 'How much of my capacity may this dependency use?', gu: 'આ dependency મારી ક્ષમતાનો કેટલો ભાગ વાપરી શકે?' }],
        [{ en: 'Fallback', gu: 'Fallback' }, { en: 'What can I show instead?', gu: 'તેને બદલે હું શું બતાવી શકું?' }],
        [{ en: 'Idempotency', gu: 'Idempotency' }, { en: 'Is it safe if the same request runs twice?', gu: 'એક જ request બે વાર ચાલે તો સુરક્ષિત છે?' }],
      ],
    },
    { type: 'h', text: { en: 'Retry done properly', gu: 'Retry સાચી રીતે' } },
    {
      type: 'list',
      items: [
        { en: 'Retry only **temporary** errors: timeouts, 408, 429, 500, 502, 503, 504. Retrying a 400 or 401 only wastes time.', gu: 'ફક્ત **કામચલાઉ** errors પર retry કરો: timeout, 408, 429, 500, 502, 503, 504. 400 કે 401 પર retry કરવો ફક્ત સમય બગાડે છે.' },
        { en: 'Use **exponential backoff**: wait 1, 2, then 4 seconds.', gu: '**Exponential backoff** વાપરો: 1, 2, પછી 4 second રાહ જુઓ.' },
        { en: 'Add **jitter** so that all callers do not return at the same moment.', gu: '**Jitter** ઉમેરો, જેથી બધા callers એક જ ક્ષણે પાછા ન આવે.' },
        { en: 'Retry at **one layer** only. 3 tries in each of 3 layers means 27 calls to a service that is already struggling.', gu: 'Retry ફક્ત **એક layer** પર કરો. 3 layers માં દરેકમાં 3 પ્રયત્ન એટલે પહેલેથી તકલીફમાં રહેલી service પર 27 calls.' },
      ],
    },
    { type: 'h', text: { en: 'Circuit breaker states', gu: 'Circuit breaker ની અવસ્થાઓ' } },
    {
      type: 'list',
      items: [
        { en: '**Closed**: calls pass. Failures are counted.', gu: '**Closed**: calls પસાર થાય છે. Failures ગણાય છે.' },
        { en: '**Open**: too many failed, so calls fail at once without touching the service.', gu: '**Open**: ઘણા fail થયા, એટલે calls service ને અડ્યા વગર તરત fail થાય છે.' },
        { en: '**Half-open**: after a break, a trial call is allowed. Success closes the circuit, failure opens it again.', gu: '**Half-open**: વિરામ પછી એક અજમાયશી call છોડાય છે. સફળ થાય તો circuit બંધ, fail થાય તો ફરી ખુલ્લું.' },
      ],
    },
    { type: 'h', text: { en: 'Order matters', gu: 'ક્રમ મહત્ત્વનો છે' } },
    {
      type: 'p',
      text: {
        en: 'In .NET use `Microsoft.Extensions.Resilience` or `Microsoft.Extensions.Http.Resilience`, which are built on **Polly**. The standard HTTP pipeline, from outside to inside, is: rate limiter (bulkhead), total timeout, retry, circuit breaker, attempt timeout. So each try has its own short limit and all tries together have a longer limit.',
        gu: '.NET માં `Microsoft.Extensions.Resilience` કે `Microsoft.Extensions.Http.Resilience` વાપરો, જે **Polly** પર બનેલાં છે. Standard HTTP pipeline બહારથી અંદર આ ક્રમમાં છે: rate limiter (bulkhead), કુલ timeout, retry, circuit breaker, દરેક પ્રયત્નનો timeout. એટલે દરેક પ્રયત્નની પોતાની ટૂંકી મર્યાદા અને બધા પ્રયત્નોની ભેગી લાંબી મર્યાદા હોય.',
      },
    },
    { type: 'h', text: { en: 'Idempotency', gu: 'Idempotency' } },
    {
      type: 'p',
      text: {
        en: 'A timeout does not tell you whether the other side did the work. The payment may have succeeded and only the reply was lost. So before you retry something that changes data, the receiver must be able to recognise the repeat. The usual way is an **idempotency key**: the client creates one id per action and sends it again on every retry.',
        gu: 'Timeout થી ખબર પડતી નથી કે સામેની બાજુએ કામ કર્યું કે નહીં. Payment સફળ થયું હોય અને ફક્ત જવાબ ખોવાયો હોય તેવું બને. એટલે data બદલતી વસ્તુ ફરી કરતાં પહેલાં, receiver ને ખબર પડવી જોઈએ કે આ પુનરાવર્તન છે. સામાન્ય રીત છે **idempotency key**: client દરેક ક્રિયા માટે એક id બનાવે અને દરેક retry માં એ જ મોકલે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Retrying `POST` calls that are not idempotent, and charging a customer twice.', gu: 'Idempotent ન હોય તેવા `POST` calls પર retry કરીને customer પાસેથી બે વાર પૈસા લેવા.' },
        { en: 'No timeout, or a timeout longer than the user is willing to wait.', gu: 'Timeout ન રાખવો, કે user રાહ જોવા તૈયાર હોય તેનાથી લાંબો રાખવો.' },
        { en: 'Not passing the `CancellationToken` into the call, so the timeout cannot actually stop it.', gu: 'Call માં `CancellationToken` ન આપવો, એટલે timeout તેને ખરેખર રોકી શકતો નથી.' },
        { en: 'A fallback that hides the failure so well that nobody notices for a week.', gu: 'Failure ને એટલી સારી રીતે છુપાવતો fallback કે અઠવાડિયા સુધી કોઈને ખબર ન પડે.' },
        { en: 'Adding patterns and never testing them with a real failure.', gu: 'Patterns ઉમેરવા પણ સાચા failure થી કદી ચકાસવા નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Retry and timeout with Polly', gu: 'ઉદાહરણ 1: Polly થી retry અને timeout' } },
    {
      type: 'p',
      text: {
        en: 'The call fails twice and then succeeds. The delay is zero only to keep the sample fast. `ShouldHandle` says that only `HttpRequestException` is retried.',
        gu: 'Call બે વાર fail થાય અને પછી સફળ થાય છે. Sample ઝડપી રહે એટલે જ delay શૂન્ય છે. `ShouldHandle` કહે છે કે ફક્ત `HttpRequestException` પર જ retry કરવો.',
      },
    },
    {
      type: 'code',
      code: `#:package Polly.Core@8.*

using Polly;
using Polly.Retry;

var pipeline = new ResiliencePipelineBuilder()
    .AddRetry(new RetryStrategyOptions
    {
        ShouldHandle = new PredicateBuilder().Handle<HttpRequestException>(),
        MaxRetryAttempts = 3,
        BackoffType = DelayBackoffType.Exponential,
        UseJitter = true,
        Delay = TimeSpan.Zero, // use about 1 second in a real app
        OnRetry = args =>
        {
            Console.WriteLine($"retry {args.AttemptNumber + 1}: {args.Outcome.Exception?.Message}");
            return default;
        }
    })
    .AddTimeout(TimeSpan.FromSeconds(2)) // limit for each attempt
    .Build();

var calls = 0;

var result = await pipeline.ExecuteAsync(async token =>
{
    calls++;
    await Task.Yield();
    if (calls < 3)
    {
        throw new HttpRequestException("service busy");
    }

    return "paid";
});

Console.WriteLine($"{result} after {calls} calls");`,
      output: `retry 1: service busy
retry 2: service busy
paid after 3 calls`,
    },
    { type: 'h', text: { en: 'Example 2: A circuit breaker by hand', gu: 'ઉદાહરણ 2: હાથથી લખેલું circuit breaker' } },
    {
      type: 'p',
      text: {
        en: 'Writing a tiny one shows the three states. The time is a number that we move ourselves, so the result is always the same. Use Polly in real code, which is thread safe and looks at the failure ratio.',
        gu: 'નાનું breaker લખવાથી ત્રણે અવસ્થા સમજાય છે. સમય એક સંખ્યા છે જે આપણે જાતે આગળ વધારીએ છીએ, એટલે પરિણામ હંમેશા સરખું આવે. સાચા code માં Polly વાપરો, જે thread safe છે અને failure નું પ્રમાણ જુએ છે.',
      },
    },
    {
      type: 'code',
      code: `var breaker = new Breaker(failureLimit: 2, breakSeconds: 30);
var serviceUp = false;

Call(0);
Call(1);
Call(5);
Call(35);
serviceUp = true;
Call(40);
Call(70);
Call(71);

void Call(int second)
{
    Console.WriteLine($"t={second,2}s {breaker.Run(second, () => serviceUp)}");
}

public class Breaker(int failureLimit, int breakSeconds)
{
    private int failures;
    private int? openedAt;

    public string Run(int now, Func<bool> call)
    {
        var halfOpen = false;
        if (openedAt is int start)
        {
            if (now - start < breakSeconds)
            {
                return "open: rejected without calling";
            }

            halfOpen = true;
        }

        var state = halfOpen ? "half-open" : "closed";

        if (call())
        {
            failures = 0;
            openedAt = null;
            return $"{state}: success";
        }

        failures++;
        if (halfOpen || failures >= failureLimit)
        {
            openedAt = now;
            return $"{state}: failed, circuit opens";
        }

        return $"{state}: failed";
    }
}`,
      output: `t= 0s closed: failed
t= 1s closed: failed, circuit opens
t= 5s open: rejected without calling
t=35s half-open: failed, circuit opens
t=40s open: rejected without calling
t=70s half-open: success
t=71s closed: success`,
    },
    { type: 'h', text: { en: 'Example 3: A bulkhead', gu: 'ઉદાહરણ 3: Bulkhead' } },
    {
      type: 'p',
      text: {
        en: 'The slow report service may use only 2 places at a time. Extra requests are refused at once instead of piling up and starving the rest of the app.',
        gu: 'ધીમી report service એક સમયે ફક્ત 2 જગ્યા વાપરી શકે. વધારાની requests ભેગી થઈને બાકીની app ને ભૂખી રાખવાને બદલે તરત નકારાય છે.',
      },
    },
    {
      type: 'code',
      code: `var slots = new SemaphoreSlim(2);
var finish = new TaskCompletionSource();

var requests = Enumerable.Range(1, 4).Select(RunReport).ToList();
finish.SetResult();
foreach (var line in await Task.WhenAll(requests))
{
    Console.WriteLine(line);
}

Console.WriteLine(await RunReport(5));

async Task<string> RunReport(int id)
{
    if (!await slots.WaitAsync(0))
    {
        return $"report {id}: busy, try later";
    }

    try
    {
        await finish.Task; // stands for a slow call
        return $"report {id}: ready";
    }
    finally
    {
        slots.Release();
    }
}`,
      output: `report 1: ready
report 2: ready
report 3: busy, try later
report 4: busy, try later
report 5: ready`,
    },
    { type: 'h', text: { en: 'Example 4: The standard HTTP resilience handler', gu: 'ઉદાહરણ 4: Standard HTTP resilience handler' } },
    {
      type: 'p',
      text: {
        en: 'One line adds the whole pipeline to an `HttpClient`. Here we tune the limits, switch off retries for `POST` and similar methods, and give a friendly answer when the dependency is unavailable.',
        gu: 'એક line `HttpClient` માં આખું pipeline ઉમેરે છે. અહીં આપણે મર્યાદા ગોઠવીએ છીએ, `POST` જેવા methods માટે retry બંધ કરીએ છીએ, અને dependency ન મળે ત્યારે સભ્ય જવાબ આપીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.Extensions.Http.Resilience@10.*

using Microsoft.Extensions.Http.Resilience;
using Polly.CircuitBreaker;
using Polly.RateLimiting;
using Polly.Timeout;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpClient("prices", client => client.BaseAddress = new Uri("http://localhost:5101"))
    .AddStandardResilienceHandler(options =>
    {
        options.RateLimiter.DefaultRateLimiterOptions.PermitLimit = 50; // bulkhead
        options.TotalRequestTimeout.Timeout = TimeSpan.FromSeconds(8);
        options.AttemptTimeout.Timeout = TimeSpan.FromSeconds(2);
        options.Retry.MaxRetryAttempts = 2;
        options.Retry.DisableForUnsafeHttpMethods(); // no retry for POST, PUT, PATCH, DELETE
        options.CircuitBreaker.FailureRatio = 0.5;
        options.CircuitBreaker.MinimumThroughput = 10;
        options.CircuitBreaker.SamplingDuration = TimeSpan.FromSeconds(30);
        options.CircuitBreaker.BreakDuration = TimeSpan.FromSeconds(15);
    });

var app = builder.Build();

app.MapGet("/price/{id:int}", async (int id, IHttpClientFactory factory, CancellationToken token) =>
{
    try
    {
        var price = await factory.CreateClient("prices").GetStringAsync($"/prices/{id}", token);
        return Results.Text(price);
    }
    catch (Exception ex) when (ex is HttpRequestException or TimeoutRejectedException
        or BrokenCircuitException or RateLimiterRejectedException)
    {
        return Results.Problem("Price is not available now.", statusCode: 503);
    }
});

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'The options are checked when the client is first built. For example the sampling duration of the breaker must be at least double the attempt timeout.',
        gu: 'Client પહેલી વાર બને ત્યારે options ની ચકાસણી થાય છે. જેમ કે breaker નો sampling duration ઓછામાં ઓછો attempt timeout કરતાં બમણો હોવો જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 5: An idempotency key in the database', gu: 'ઉદાહરણ 5: Database માં idempotency key' } },
    {
      type: 'p',
      text: {
        en: 'The primary key on the idempotency key is the real guard. Even if two servers get the same request at the same moment, only one insert can succeed.',
        gu: 'Idempotency key પરની primary key સાચો ચોકીદાર છે. બે servers ને એક જ ક્ષણે એક જ request મળે તો પણ એક જ insert સફળ થાય.',
      },
    },
    {
      type: 'code',
      code: `CREATE TABLE Payments
(
    IdempotencyKey uniqueidentifier NOT NULL PRIMARY KEY,
    OrderId int NOT NULL,
    Amount decimal(10, 2) NOT NULL
);
GO

CREATE PROCEDURE PayOrder @Key uniqueidentifier, @OrderId int, @Amount decimal(10, 2)
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        INSERT INTO Payments (IdempotencyKey, OrderId, Amount)
        VALUES (@Key, @OrderId, @Amount);

        SELECT 'paid' AS Result;
    END TRY
    BEGIN CATCH
        -- 2627 and 2601 mean a duplicate key
        IF ERROR_NUMBER() NOT IN (2627, 2601) THROW;

        SELECT 'already paid' AS Result;
    END CATCH
END;
GO

DECLARE @Key uniqueidentifier = '11111111-1111-1111-1111-111111111111';

EXEC PayOrder @Key, 42, 500;
EXEC PayOrder @Key, 42, 500; -- the client retries

SELECT COUNT(*) AS PaymentRows, SUM(Amount) AS Total FROM Payments;`,
      output: `Result
paid

Result
already paid

PaymentRows  Total
1            500.00`,
    },
    {
      type: 'p',
      text: {
        en: 'A real API would also store the response and return it again for the same key, and reject the same key sent with a different amount.',
        gu: 'સાચી API response પણ સાચવે અને એ જ key માટે ફરી તે જ આપે, અને એ જ key જુદી રકમ સાથે આવે તો નકારે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'For every outside call, write down four things: the timeout, whether it is retried, what the user sees when it fails, and how you will know.',
        gu: 'બહારના દરેક call માટે ચાર વાત લખી રાખો: timeout, retry થશે કે નહીં, fail થાય ત્યારે user ને શું દેખાશે, અને તમને ખબર કેવી રીતે પડશે.',
      },
    },
  ],
  questions: [],
};
