import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-circuit-breaker',
  title: { en: 'Circuit Breaker', gu: 'Circuit Breaker' },
  summary: { en: 'Stop calling a service that keeps failing, and try again after a short break.', gu: 'વારંવાર fail થતી service ને call કરવાનું રોકો અને થોડા વિરામ પછી ફરી પ્રયત્ન કરો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **circuit breaker** is a guard around a remote call. It counts failures. When there are too many, it **opens** and rejects new calls at once, without even trying the remote service.',
        gu: '**Circuit breaker** એ remote call ની આસપાસનો ચોકીદાર છે. તે failures ગણે છે. બહુ વધી જાય ત્યારે તે **open** થાય છે અને remote service ને call કર્યા વગર જ નવા calls તરત નકારે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Suppose the payment service is slow. Every order request waits for it, threads and connections pile up, and soon the order service also stops. This spreading is called a **cascading failure**. A breaker fails fast and gives the sick service time to recover.',
        gu: 'ધારો કે payment service ધીમી છે. દરેક order request તેની રાહ જુએ છે, threads અને connections ભેગા થાય છે, અને થોડી વારમાં order service પણ અટકી જાય છે. આ ફેલાવાને **cascading failure** કહે છે. Breaker ઝડપથી fail કરે છે અને બીમાર service ને સાજી થવાનો સમય આપે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'The electric trip switch at home turns off when there is a fault, so the wiring does not burn. You do not switch it on and off again and again. You wait, fix the fault, and try once.',
        gu: 'ઘરની electric trip switch ખામી આવે ત્યારે બંધ થઈ જાય છે, જેથી wiring બળે નહીં. તમે તેને વારંવાર ચાલુ-બંધ નથી કરતા. રાહ જુઓ છો, ખામી સુધારો છો અને એક વાર પ્રયત્ન કરો છો.',
      },
    },
    { type: 'h', text: { en: 'The three states', gu: 'ત્રણ અવસ્થા' } },
    {
      type: 'table',
      head: [
        { en: 'State', gu: 'અવસ્થા' },
        { en: 'What happens', gu: 'શું થાય છે' },
        { en: 'Next', gu: 'પછી' },
      ],
      rows: [
        [{ en: 'Closed', gu: 'Closed' }, { en: 'Calls pass through. Failures are counted.', gu: 'Calls પસાર થાય છે. Failures ગણાય છે.' }, { en: 'Too many failures: Open', gu: 'બહુ failures: Open' }],
        [{ en: 'Open', gu: 'Open' }, { en: 'Calls fail at once.', gu: 'Calls તરત fail થાય છે.' }, { en: 'Break time over: Half-open', gu: 'વિરામ પૂરો: Half-open' }],
        [{ en: 'Half-open', gu: 'Half-open' }, { en: 'A test call is allowed.', gu: 'એક test call ની છૂટ.' }, { en: 'Success: Closed. Failure: Open', gu: 'સફળ: Closed. નિષ્ફળ: Open' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Around calls that cross the network: other services, payment gateways, email providers.', gu: 'Network પાર જતા calls પર: બીજી services, payment gateway, email provider.' },
        { en: 'Together with a **timeout**, so that a slow call also counts as a failure.', gu: '**Timeout** સાથે, જેથી ધીમો call પણ failure ગણાય.' },
        { en: 'Not around normal code inside your own process.', gu: 'તમારા પોતાના process ની અંદરના સામાન્ય code પર નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Counting `400` or `404` as failures. Those are caller errors, not a sick service.', gu: '`400` કે `404` ને failure ગણવા. તે call કરનારની ભૂલ છે, service બીમાર નથી.' },
        { en: 'Sharing one breaker for all services, so one bad service blocks every other one.', gu: 'બધી services માટે એક જ breaker રાખવો, જેથી એક ખરાબ service બાકી બધાને રોકે.' },
        { en: 'Creating a new breaker for each request. It then never remembers any failure.', gu: 'દરેક request માટે નવો breaker બનાવવો. પછી તે કોઈ failure યાદ રાખતો જ નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The state diagram', gu: 'ઉદાહરણ 1: અવસ્થાનો diagram' } },
    {
      type: 'p',
      text: {
        en: 'First understand the movement between the states. Everything else is only settings.',
        gu: 'પહેલાં અવસ્થાઓ વચ્ચેની હેરફેર સમજો. બાકી બધું ફક્ત settings છે.',
      },
    },
    {
      type: 'code',
      code: `           too many failures
 [ CLOSED ] -----------------> [ OPEN ]
     ^                          |    ^
     |                          |    |
     | test call works          |    | test call fails
     |             break time   |    |
     |             is over      v    |
     +------------------- [ HALF-OPEN ]`,
    },
    { type: 'h', text: { en: 'Example 2: A tiny breaker of your own', gu: 'ઉદાહરણ 2: તમારો પોતાનો નાનો breaker' } },
    {
      type: 'p',
      text: {
        en: 'After 3 failures in a row the breaker opens. Calls 4 and 5 never reach the service.',
        gu: 'સળંગ 3 failures પછી breaker open થાય છે. Call 4 અને 5 service સુધી પહોંચતા જ નથી.',
      },
    },
    {
      type: 'code',
      code: `int failures = 0;
const int limit = 3;

for (int call = 1; call <= 5; call++)
{
    if (failures >= limit)
    {
        Console.WriteLine($"Call {call}: blocked, circuit is open");
        continue;
    }

    try
    {
        CallPayment();
        failures = 0;
    }
    catch (HttpRequestException)
    {
        failures++;
        Console.WriteLine($"Call {call}: failed ({failures} of {limit})");
    }
}

void CallPayment()
{
    throw new HttpRequestException("Payment service is down");
}`,
      output: `Call 1: failed (1 of 3)
Call 2: failed (2 of 3)
Call 3: failed (3 of 3)
Call 4: blocked, circuit is open
Call 5: blocked, circuit is open`,
    },
    { type: 'h', text: { en: 'Example 3: Add the half-open state', gu: 'ઉદાહરણ 3: Half-open અવસ્થા ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'We use a simple number as the clock, in seconds, so the result is easy to follow. The service comes back at second 6.',
        gu: 'પરિણામ સમજવું સહેલું રહે તે માટે clock તરીકે સાદી સંખ્યા (seconds) વાપરી છે. Service 6 મી second એ પાછી આવે છે.',
      },
    },
    {
      type: 'code',
      code: `var breaker = new Breaker(limit: 2, breakSeconds: 5);

foreach (int second in new[] { 0, 1, 2, 7, 8 })
{
    string result = breaker.Call(second, serviceWorks: second >= 6);
    Console.WriteLine($"t={second}s {result}");
}

class Breaker(int limit, int breakSeconds)
{
    private int failures;
    private int? openedAt;

    public string Call(int now, bool serviceWorks)
    {
        if (openedAt is not null && now - openedAt < breakSeconds)
        {
            return "blocked (open)";
        }

        bool trial = openedAt is not null;

        if (serviceWorks)
        {
            failures = 0;
            openedAt = null;
            return trial ? "trial ok, closed again" : "ok";
        }

        failures++;

        if (trial || failures >= limit)
        {
            openedAt = now;
            return "failed, now open";
        }

        return "failed";
    }
}`,
      output: `t=0s failed
t=1s failed, now open
t=2s blocked (open)
t=7s trial ok, closed again
t=8s ok`,
    },
    { type: 'h', text: { en: 'Example 4: Use Polly', gu: 'ઉદાહરણ 4: Polly વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'In real projects use a tested library. **Polly** opens the circuit based on the failure ratio in a time window. Add the `Polly.Core` package.',
        gu: 'સાચા project માં ચકાસાયેલી library વાપરો. **Polly** સમયના ગાળામાં failure ના પ્રમાણ પરથી circuit open કરે છે. `Polly.Core` package ઉમેરો.',
      },
    },
    {
      type: 'code',
      code: `using Polly;
using Polly.CircuitBreaker;

var pipeline = new ResiliencePipelineBuilder()
    .AddCircuitBreaker(new CircuitBreakerStrategyOptions
    {
        FailureRatio = 0.5,
        MinimumThroughput = 4,
        SamplingDuration = TimeSpan.FromSeconds(30),
        BreakDuration = TimeSpan.FromSeconds(10),
        ShouldHandle = new PredicateBuilder().Handle<HttpRequestException>()
    })
    .Build();

for (int call = 1; call <= 6; call++)
{
    try
    {
        pipeline.Execute(() => throw new HttpRequestException("down"));
    }
    catch (BrokenCircuitException)
    {
        Console.WriteLine($"Call {call}: circuit open");
    }
    catch (HttpRequestException)
    {
        Console.WriteLine($"Call {call}: service failed");
    }
}`,
      output: `Call 1: service failed
Call 2: service failed
Call 3: service failed
Call 4: service failed
Call 5: circuit open
Call 6: circuit open`,
    },
    {
      type: 'p',
      text: {
        en: '`MinimumThroughput` means: do not judge until at least 4 calls have been seen.',
        gu: '`MinimumThroughput` નો અર્થ: ઓછામાં ઓછા 4 calls જોયા વગર નિર્ણય ન લેવો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: HttpClient with a breaker and a fallback', gu: 'ઉદાહરણ 5: Breaker અને fallback વાળો HttpClient' } },
    {
      type: 'p',
      text: {
        en: 'This `Program.cs` uses the `Microsoft.Extensions.Http.Resilience` package. When the price service is unavailable, we answer with a polite fallback and status `503` instead of crashing.',
        gu: 'આ `Program.cs` `Microsoft.Extensions.Http.Resilience` package વાપરે છે. Price service ન મળે ત્યારે crash થવાને બદલે આપણે `503` status સાથે સભ્ય fallback જવાબ આપીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.Extensions.Http.Resilience;
using Polly;
using Polly.CircuitBreaker;

var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddHttpClient("price", client => client.BaseAddress = new Uri("http://price-service"))
    .AddResilienceHandler("price-breaker", pipeline =>
    {
        pipeline.AddCircuitBreaker(new HttpCircuitBreakerStrategyOptions
        {
            FailureRatio = 0.5,
            MinimumThroughput = 10,
            SamplingDuration = TimeSpan.FromSeconds(30),
            BreakDuration = TimeSpan.FromSeconds(15)
        });
        pipeline.AddTimeout(TimeSpan.FromSeconds(2));
    });

var app = builder.Build();

app.MapGet("/price/{id:int}", async (int id, IHttpClientFactory factory) =>
{
    try
    {
        var client = factory.CreateClient("price");
        var text = await client.GetStringAsync("/prices/" + id);
        return Results.Text(text);
    }
    catch (Exception error) when (error is BrokenCircuitException or HttpRequestException or Polly.Timeout.TimeoutRejectedException)
    {
        return Results.Json(new { message = "Price is not available now" }, statusCode: 503);
    }
});

app.Run();`,
    },
    {
      type: 'tip',
      text: {
        en: 'Log every time the circuit opens or closes. It is one of the earliest signs that a dependency is in trouble.',
        gu: 'Circuit જ્યારે પણ open કે close થાય ત્યારે log કરો. કોઈ dependency મુશ્કેલીમાં છે તેનો તે સૌથી વહેલો સંકેત છે.',
      },
    },
  ],
  questions: [],
};
