import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-retries-timeouts',
  title: { en: 'Retries and Timeouts', gu: 'Retries અને Timeouts' },
  summary: { en: 'Do not wait forever, and retry only when it is safe to do so.', gu: 'અનંત રાહ ન જુઓ, અને સુરક્ષિત હોય ત્યારે જ ફરી પ્રયત્ન કરો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **timeout** is the longest time you are ready to wait for an answer. A **retry** is trying the same call again after it failed. They are the two most basic tools for calls between services.',
        gu: '**Timeout** એટલે જવાબ માટે તમે વધુમાં વધુ કેટલો સમય રાહ જોવા તૈયાર છો. **Retry** એટલે call fail થયા પછી તે જ call ફરી કરવો. Services વચ્ચેના calls માટે આ બે સૌથી પાયાના સાધનો છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Networks lose packets, servers restart and load goes up for a few seconds. Many of these problems are **transient**, meaning they go away quickly. A retry hides them from the user. A timeout stops a stuck call from holding your resources.',
        gu: 'Network માં packets ખોવાય છે, servers restart થાય છે અને થોડી seconds માટે load વધે છે. આમાંની ઘણી સમસ્યા **transient** હોય છે, એટલે જલદી દૂર થઈ જાય છે. Retry તેને user થી છુપાવે છે. Timeout અટકેલા call ને તમારા resources રોકી રાખતા અટકાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You phone a friend. If nobody picks up in 30 seconds, you cut the call (timeout). You call again after a few minutes, not every second (retry with a gap). After three tries you send a message instead.',
        gu: 'તમે મિત્રને phone કરો છો. 30 seconds માં કોઈ ન ઉપાડે તો call કાપો છો (timeout). દર second નહીં, થોડી મિનિટ પછી ફરી કરો છો (ગાળા સાથે retry). ત્રણ પ્રયત્ન પછી message મોકલો છો.',
      },
    },
    { type: 'h', text: { en: 'How to retry well', gu: 'સારી રીતે retry કેવી રીતે કરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Retry only **transient** errors: network errors, `408`, `429` and `5xx`.', gu: 'ફક્ત **transient** errors પર retry કરો: network errors, `408`, `429` અને `5xx`.' },
        { en: 'Limit the number of attempts, usually 2 or 3.', gu: 'પ્રયત્નોની સંખ્યા મર્યાદિત રાખો, સામાન્ય રીતે 2 કે 3.' },
        { en: 'Use **exponential backoff**: wait 1s, then 2s, then 4s.', gu: '**Exponential backoff** વાપરો: 1s, પછી 2s, પછી 4s રાહ જુઓ.' },
        { en: 'Add **jitter**, a small random part, so thousands of clients do not retry at the same moment.', gu: '**Jitter** ઉમેરો, એટલે થોડો random ભાગ, જેથી હજારો clients એક જ ક્ષણે retry ન કરે.' },
        { en: 'Retry only **idempotent** work, where doing it twice has the same result as doing it once.', gu: 'ફક્ત **idempotent** કામ પર retry કરો, જેમાં બે વાર કરવાથી પણ એક વાર જેવું જ પરિણામ આવે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'HTTP method', gu: 'HTTP method' },
        { en: 'Safe to retry?', gu: 'Retry સુરક્ષિત છે?' },
      ],
      rows: [
        [{ en: 'GET, PUT, DELETE', gu: 'GET, PUT, DELETE' }, { en: 'Usually yes, by design they are idempotent.', gu: 'સામાન્ય રીતે હા, design પ્રમાણે તે idempotent છે.' }],
        [{ en: 'POST', gu: 'POST' }, { en: 'Only with an idempotency key.', gu: 'ફક્ત idempotency key સાથે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'No timeout at all. The default of `HttpClient` is 100 seconds, which is far too long for most calls.', gu: 'Timeout રાખવું જ નહીં. `HttpClient` નું default 100 seconds છે, જે મોટા ભાગના calls માટે ઘણું લાંબું છે.' },
        { en: 'Retries at every layer. Three services with 3 attempts each can turn one request into 27 calls.', gu: 'દરેક layer પર retry. ત્રણ services, દરેક 3 પ્રયત્ન કરે તો એક request 27 calls બની શકે.' },
        { en: 'Retrying a payment without a key, and charging the customer twice.', gu: 'Key વગર payment retry કરવું અને customer ના પૈસા બે વાર કાપવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A timeout with CancellationToken', gu: 'ઉદાહરણ 1: CancellationToken થી timeout' } },
    {
      type: 'p',
      text: {
        en: 'The work needs 5 seconds but we allow only about a tenth of a second.',
        gu: 'કામને 5 seconds જોઈએ છે, પણ આપણે આશરે second ના દસમા ભાગ જેટલો જ સમય આપીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using var timeout = new CancellationTokenSource(TimeSpan.FromMilliseconds(100));

try
{
    await Task.Delay(TimeSpan.FromSeconds(5), timeout.Token);
    Console.WriteLine("Got the answer");
}
catch (OperationCanceledException)
{
    Console.WriteLine("Timed out");
}`,
      output: `Timed out`,
    },
    { type: 'h', text: { en: 'Example 2: A simple retry loop', gu: 'ઉદાહરણ 2: સાદી retry loop' } },
    {
      type: 'p',
      text: {
        en: 'This fake service fails two times and then works.',
        gu: 'આ નકલી service બે વાર fail થાય છે અને પછી ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `int calls = 0;
const int maxAttempts = 3;

for (int attempt = 1; attempt <= maxAttempts; attempt++)
{
    try
    {
        Console.WriteLine(GetStock());
        break;
    }
    catch (HttpRequestException error) when (attempt < maxAttempts)
    {
        Console.WriteLine($"Attempt {attempt} failed: {error.Message}");
    }
}

string GetStock()
{
    calls++;

    if (calls < 3)
    {
        throw new HttpRequestException("server busy");
    }

    return "Stock: 42";
}`,
      output: `Attempt 1 failed: server busy
Attempt 2 failed: server busy
Stock: 42`,
    },
    {
      type: 'p',
      text: {
        en: 'The `when` part lets the last failure go up to the caller, so it is not silently lost.',
        gu: '`when` ભાગ છેલ્લી failure ને call કરનાર સુધી જવા દે છે, જેથી તે ચુપચાપ ખોવાય નહીં.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Exponential backoff with jitter', gu: 'ઉદાહરણ 3: Jitter સાથે exponential backoff' } },
    {
      type: 'p',
      text: {
        en: 'The base delay doubles each time. The random part changes on every run, so only the base delay and the allowed range are printed.',
        gu: 'Base delay દર વખતે બમણો થાય છે. Random ભાગ દરેક run માં બદલાય છે, એટલે ફક્ત base delay અને માન્ય range print કરી છે.',
      },
    },
    {
      type: 'code',
      code: `int cap = 3000;

for (int attempt = 1; attempt <= 6; attempt++)
{
    int baseDelay = Math.Min(cap, 200 * (1 << (attempt - 1)));
    int delay = baseDelay / 2 + Random.Shared.Next(baseDelay / 2 + 1);
    bool inRange = delay >= baseDelay / 2 && delay <= baseDelay;

    Console.WriteLine($"Attempt {attempt}: {baseDelay / 2}-{baseDelay} ms, ok={inRange}");
}`,
      output: `Attempt 1: 100-200 ms, ok=True
Attempt 2: 200-400 ms, ok=True
Attempt 3: 400-800 ms, ok=True
Attempt 4: 800-1600 ms, ok=True
Attempt 5: 1500-3000 ms, ok=True
Attempt 6: 1500-3000 ms, ok=True`,
    },
    { type: 'h', text: { en: 'Example 4: Idempotency key', gu: 'ઉદાહરણ 4: Idempotency key' } },
    {
      type: 'p',
      text: {
        en: 'The client creates one key for one payment and sends the same key on every retry. The server remembers it and does not charge again.',
        gu: 'Client એક payment માટે એક key બનાવે છે અને દરેક retry માં તે જ key મોકલે છે. Server તેને યાદ રાખે છે અને ફરી પૈસા કાપતું નથી.',
      },
    },
    {
      type: 'code',
      code: `var done = new Dictionary<string, string>();
int charged = 0;

string Pay(string key, int amount)
{
    if (done.TryGetValue(key, out var oldReceipt))
    {
        return oldReceipt + " (repeat, not charged)";
    }

    charged += amount;
    string receipt = "Receipt " + (done.Count + 1);
    done[key] = receipt;
    return receipt;
}

Console.WriteLine(Pay("order-101", 500));
Console.WriteLine(Pay("order-101", 500));
Console.WriteLine(Pay("order-102", 200));
Console.WriteLine($"Total charged: {charged}");`,
      output: `Receipt 1
Receipt 1 (repeat, not charged)
Receipt 2
Total charged: 700`,
    },
    {
      type: 'p',
      text: {
        en: 'In a real service keep the keys in a database with a unique index, so that two requests arriving together cannot both pass.',
        gu: 'સાચી service માં keys ને unique index વાળા database માં રાખો, જેથી એકસાથે આવેલી બે requests બંને પસાર ન થઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Timeouts and retries on HttpClient', gu: 'ઉદાહરણ 5: HttpClient પર timeouts અને retries' } },
    {
      type: 'p',
      text: {
        en: 'With `Microsoft.Extensions.Http.Resilience`, the order matters. The outer timeout limits the whole operation, then comes retry, then a timeout for each single attempt.',
        gu: '`Microsoft.Extensions.Http.Resilience` માં ક્રમ મહત્વનો છે. બહારનું timeout આખા કામને મર્યાદિત કરે છે, પછી retry, અને પછી દરેક પ્રયત્ન માટેનું timeout.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.Extensions.Http.Resilience;
using Polly;

var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddHttpClient("stock", client => client.BaseAddress = new Uri("http://stock-service"))
    .AddResilienceHandler("stock-pipeline", pipeline =>
    {
        pipeline.AddTimeout(TimeSpan.FromSeconds(8));

        pipeline.AddRetry(new HttpRetryStrategyOptions
        {
            MaxRetryAttempts = 2,
            Delay = TimeSpan.FromMilliseconds(300),
            BackoffType = DelayBackoffType.Exponential,
            UseJitter = true
        });

        pipeline.AddTimeout(TimeSpan.FromSeconds(2));
    });

var app = builder.Build();

app.MapGet("/stock/{id:int}", async (int id, IHttpClientFactory factory, CancellationToken token) =>
{
    var client = factory.CreateClient("stock");
    var text = await client.GetStringAsync("/stock/" + id, token);
    return Results.Text(text);
});

app.Run();`,
    },
    {
      type: 'tip',
      text: {
        en: 'Pass the `CancellationToken` down every call. If the user leaves, the whole chain stops working for nothing.',
        gu: 'દરેક call માં `CancellationToken` આગળ આપો. User જતો રહે તો આખી સાંકળ નકામું કામ કરવાનું બંધ કરે.',
      },
    },
  ],
  questions: [],
};
