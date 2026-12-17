import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-sync-async',
  title: { en: 'Sync vs Async Communication', gu: 'Sync અને Async Communication' },
  summary: { en: 'Choose between waiting for an answer and sending a message that is handled later.', gu: 'જવાબની રાહ જોવી કે પછીથી સંભળાય તેવો message મોકલવો, તે પસંદ કરો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'In **synchronous** communication the caller sends a request and waits for the reply. In **asynchronous** communication the caller sends a message and continues. The receiver handles it when it can.', gu: '**Synchronous** communication માં caller request મોકલીને જવાબની રાહ જુએ છે. **Asynchronous** communication માં caller message મોકલીને આગળ વધે છે. Receiver અનુકૂળતાએ તેને સંભાળે છે.' } },
    { type: 'p', text: { en: 'This is about services, not the C# `async` keyword. An `await httpClient.GetAsync(...)` frees the thread, but the call is still synchronous between the two services.', gu: 'આ services વચ્ચેની વાત છે, C# ના `async` keyword ની નહીં. `await httpClient.GetAsync(...)` thread ને છોડે છે, પણ બે services વચ્ચે call હજી synchronous જ છે.' } },
    { type: 'h', text: { en: 'Why it matters', gu: 'તે કેમ મહત્વનું છે' } },
    { type: 'p', text: { en: 'With synchronous chains, waiting times add up and one broken service breaks all the callers. Messages remove that tight link, but the result is not available immediately.', gu: 'Synchronous સાંકળમાં રાહ જોવાનો સમય ઉમેરાતો જાય છે અને એક બંધ service બધા callers ને અટકાવે છે. Messages આ ચુસ્ત જોડાણ તોડે છે, પણ પરિણામ તરત મળતું નથી.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'A phone call is synchronous: both people must be free now. A WhatsApp message is asynchronous: you send it and carry on, and the friend reads it later.', gu: 'Phone call synchronous છે: બંને વ્યક્તિ અત્યારે ફ્રી હોવી જોઈએ. WhatsApp message asynchronous છે: તમે મોકલીને કામે લાગો અને મિત્ર પછી વાંચે.' } },
    { type: 'h', text: { en: 'Comparison', gu: 'સરખામણી' } },
    {
      type: 'table',
      head: [{ en: 'Point', gu: 'મુદ્દો' }, { en: 'Sync (HTTP, gRPC)', gu: 'Sync (HTTP, gRPC)' }, { en: 'Async (messages)', gu: 'Async (messages)' }],
      rows: [
        [{ en: 'Receiver must be up', gu: 'Receiver ચાલુ હોવો જોઈએ' }, { en: 'Yes', gu: 'હા' }, { en: 'No, the broker keeps the message', gu: 'ના, broker message સાચવે છે' }],
        [{ en: 'Answer', gu: 'જવાબ' }, { en: 'Immediate', gu: 'તરત' }, { en: 'Later, if at all', gu: 'પછી, કે ન પણ મળે' }],
        [{ en: 'Traffic spikes', gu: 'અચાનક વધુ traffic' }, { en: 'Hit the receiver directly', gu: 'સીધા receiver પર પડે' }, { en: 'Wait in the queue', gu: 'Queue માં રાહ જુએ' }],
        [{ en: 'Debugging', gu: 'Debugging' }, { en: 'Easier', gu: 'સરળ' }, { en: 'Harder', gu: 'અઘરું' }],
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે શું વાપરવું' } },
    { type: 'list', items: [
      { en: 'Use **sync** when the user needs the answer to continue, such as reading a price.', gu: 'User ને આગળ વધવા જવાબ જોઈએ ત્યારે **sync** વાપરો, જેમ કે price વાંચવી.' },
      { en: 'Use **async** for work that can happen later, such as sending an email or creating a report.', gu: 'પછી થઈ શકે તેવા કામ માટે **async** વાપરો, જેમ કે email મોકલવો કે report બનાવવો.' },
      { en: 'Most systems use both.', gu: 'મોટા ભાગની systems બંને વાપરે છે.' },
    ] },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    { type: 'list', items: [
      { en: 'A long chain of HTTP calls for one user action.', gu: 'User ના એક કામ માટે HTTP calls ની લાંબી સાંકળ.' },
      { en: 'Network calls without a timeout.', gu: 'Timeout વગરના network calls.' },
      { en: 'Retrying a "create payment" request without protection, which charges twice.', gu: 'રક્ષણ વગર "create payment" request ફરી મોકલવી, જેથી બે વાર પૈસા કપાય.' },
    ] },
    { type: 'h', text: { en: 'Example 1: The cost of a chain', gu: 'ઉદાહરણ 1: સાંકળની કિંમત' } },
    { type: 'p', text: { en: 'Three services called one after another. Their waiting times add up and their availability multiplies.', gu: 'ત્રણ services એક પછી એક call થાય છે. તેમનો રાહ જોવાનો સમય ઉમેરાય છે અને availability નો ગુણાકાર થાય છે.' } },
    { type: 'code', code: `int[] latencyMs = { 40, 120, 90 };
double[] availability = { 0.99, 0.99, 0.99 };

var total = latencyMs.Sum();
var chain = availability.Aggregate(1.0, (result, one) => result * one);

Console.WriteLine($"Total wait: {total} ms");
Console.WriteLine($"Chain works: {Math.Round(chain * 100, 2)}% of the time");`, output: `Total wait: 250 ms
Chain works: 97.03% of the time` },
    { type: 'h', text: { en: 'Example 2: A sync call with a timeout', gu: 'ઉદાહરણ 2: Timeout સાથે sync call' } },
    { type: 'p', text: { en: 'The order service asks for stock and gives up after two seconds.', gu: 'Order service stock પૂછે છે અને બે second પછી રાહ જોવાનું બંધ કરે છે.' } },
    { type: 'code', code: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpClient("stock", client =>
{
    client.BaseAddress = new Uri("http://localhost:5003");
    client.Timeout = TimeSpan.FromSeconds(2);
});

var app = builder.Build();

app.MapGet("/can-order/{code}", async (string code, IHttpClientFactory factory) =>
{
    try
    {
        var left = await factory.CreateClient("stock")
            .GetFromJsonAsync<int>($"/stock/{code}");
        return Results.Ok(new { code, canOrder = left > 0 });
    }
    catch (Exception error) when (error is HttpRequestException or TaskCanceledException)
    {
        return Results.StatusCode(StatusCodes.Status503ServiceUnavailable);
    }
});

app.Run();` },
    { type: 'h', text: { en: 'Example 3: Retries and circuit breaker', gu: 'ઉદાહરણ 3: Retries અને circuit breaker' } },
    { type: 'p', text: { en: 'The `Microsoft.Extensions.Http.Resilience` package adds retry, timeout and circuit breaker in one line. A **circuit breaker** stops calling a service that keeps failing.', gu: '`Microsoft.Extensions.Http.Resilience` package એક line માં retry, timeout અને circuit breaker ઉમેરે છે. **Circuit breaker** વારંવાર fail થતી service ને call કરવાનું રોકે છે.' } },
    { type: 'code', code: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpClient("stock", client =>
    {
        client.BaseAddress = new Uri("http://localhost:5003");
    })
    .AddStandardResilienceHandler(options =>
    {
        options.Retry.MaxRetryAttempts = 2;
        options.AttemptTimeout.Timeout = TimeSpan.FromSeconds(2);
        options.TotalRequestTimeout.Timeout = TimeSpan.FromSeconds(8);
    });

var app = builder.Build();
app.Run();` },
    { type: 'h', text: { en: 'Example 4: Send now, handle later', gu: 'ઉદાહરણ 4: હમણાં મોકલો, પછી સંભાળો' } },
    { type: 'p', text: { en: 'A `Channel` acts like a small queue inside one program. A real broker does the same job between services.', gu: '`Channel` એક program ની અંદર નાની queue જેવું કામ કરે છે. સાચો broker આ જ કામ services વચ્ચે કરે છે.' } },
    { type: 'code', code: `using System.Threading.Channels;

var queue = Channel.CreateUnbounded<string>();

foreach (var order in new[] { "A1", "A2" })
{
    queue.Writer.TryWrite(order);
    Console.WriteLine($"Order {order} accepted");
}

queue.Writer.Complete();
Console.WriteLine("Caller is free");

await foreach (var order in queue.Reader.ReadAllAsync())
{
    Console.WriteLine($"Email sent for {order}");
}`, output: `Order A1 accepted
Order A2 accepted
Caller is free
Email sent for A1
Email sent for A2` },
    { type: 'h', text: { en: 'Example 5: 202 Accepted for slow work', gu: 'ઉદાહરણ 5: ધીમા કામ માટે 202 Accepted' } },
    { type: 'p', text: { en: 'The API replies `202 Accepted` with a status address. A background worker does the slow part. This sample keeps jobs in memory, so they are lost on restart.', gu: 'API status address સાથે `202 Accepted` આપે છે. Background worker ધીમું કામ કરે છે. આ sample jobs ને memory માં રાખે છે, એટલે restart પર તે જતા રહે છે.' } },
    { type: 'code', code: `using System.Collections.Concurrent;
using System.Threading.Channels;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton(Channel.CreateUnbounded<Guid>());
builder.Services.AddSingleton<ConcurrentDictionary<Guid, string>>();
builder.Services.AddHostedService<ReportWorker>();

var app = builder.Build();

app.MapPost("/reports", (Channel<Guid> queue, ConcurrentDictionary<Guid, string> jobs) =>
{
    var id = Guid.NewGuid();
    jobs[id] = "waiting";
    queue.Writer.TryWrite(id);
    return Results.Accepted($"/reports/{id}", new { id });
});

app.MapGet("/reports/{id:guid}", (Guid id, ConcurrentDictionary<Guid, string> jobs) =>
    jobs.TryGetValue(id, out var status)
        ? Results.Ok(new { id, status })
        : Results.NotFound());

app.Run();

class ReportWorker(Channel<Guid> queue, ConcurrentDictionary<Guid, string> jobs)
    : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        await foreach (var id in queue.Reader.ReadAllAsync(stoppingToken))
        {
            await Task.Delay(TimeSpan.FromSeconds(5), stoppingToken);
            jobs[id] = "done";
        }
    }
}` },
    { type: 'tip', text: { en: 'Ask: "Must the user see this result right now?" If the answer is no, consider a message.', gu: 'પૂછો: "User ને આ પરિણામ અત્યારે જ જોવું જરૂરી છે?" જવાબ ના હોય તો message વિશે વિચારો.' } },
  ],
  questions: [],
};
