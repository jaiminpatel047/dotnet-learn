import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-webhooks',
  title: { en: 'Webhooks', gu: 'Webhooks' },
  summary: { en: 'The other system calls your API when something happens, so you do not keep asking.', gu: 'કંઈક બને ત્યારે બીજી system તમારી API ને call કરે છે, એટલે તમારે વારંવાર પૂછવું નથી પડતું.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **webhook** is an HTTP `POST` that one system sends to your URL when an event happens, such as "payment succeeded". You give them the URL once, and they call you.',
        gu: '**Webhook** એ એક HTTP `POST` છે, જે કોઈ event (જેમ કે "payment સફળ") બને ત્યારે બીજી system તમારા URL પર મોકલે છે. તમે URL એક વાર આપો, પછી તેઓ તમને call કરે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without webhooks you would ask "is it paid yet?" every few seconds (**polling**). Most of those calls find nothing. A webhook sends news only when there is news.',
        gu: 'Webhook વગર તમે થોડી થોડી second એ "payment થયું?" પૂછતા રહો (**polling**). મોટા ભાગના call માં કંઈ નથી મળતું. Webhook સમાચાર હોય ત્યારે જ મોકલે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Instead of walking to the tailor every day to ask if your clothes are ready, you leave your number and the tailor calls you.',
        gu: 'કપડાં તૈયાર થયાં કે નહીં તે પૂછવા રોજ દરજી પાસે જવાને બદલે તમે number આપો છો અને દરજી phone કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A good receiver', gu: 'સારો receiver' } },
    {
      type: 'table',
      head: [
        { en: 'Rule', gu: 'નિયમ' },
        { en: 'Reason', gu: 'કારણ' },
      ],
      rows: [
        [{ en: 'Verify the signature', gu: 'Signature ચકાસો' }, { en: 'Anyone who knows your URL can POST to it.', gu: 'URL જાણનાર કોઈ પણ તેના પર POST કરી શકે.' }],
        [{ en: 'Reply 2xx quickly', gu: 'ઝડપથી 2xx આપો' }, { en: 'Do slow work later in a queue.', gu: 'ધીમું કામ પછી queue માં કરો.' }],
        [{ en: 'Expect duplicates', gu: 'Duplicate આવશે' }, { en: 'Senders retry, so store the event id.', gu: 'Sender retry કરે છે, એટલે event id save કરો.' }],
        [{ en: 'Do not trust order', gu: 'ક્રમ પર ભરોસો ન કરો' }, { en: 'An older event can arrive after a newer one.', gu: 'જૂનો event નવા પછી આવી શકે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Parsing the JSON and then signing it again to compare. Verify the **raw bytes** exactly as received.', gu: 'JSON parse કરીને ફરી sign કરીને સરખાવવું. આવ્યા તેવા જ **raw bytes** ચકાસો.' },
        { en: 'Comparing signatures with `==`. Use a constant-time comparison.', gu: 'Signature ને `==` થી સરખાવવું. Constant-time comparison વાપરો.' },
        { en: 'Doing all the work before replying, so the sender times out and retries.', gu: 'જવાબ આપતાં પહેલાં બધું કામ કરવું, જેથી sender timeout થઈને retry કરે.' },
        { en: 'As a sender, calling any URL a user typed. Block internal and private addresses.', gu: 'Sender તરીકે user એ લખેલા કોઈ પણ URL ને call કરવું. Internal અને private address block કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Polling or webhook', gu: 'ઉદાહરણ 1: Polling કે webhook' } },
    {
      type: 'p',
      text: {
        en: 'Compare the number of calls needed to learn about one payment.',
        gu: 'એક payment વિશે જાણવા કેટલા call જોઈએ તે સરખાવો.',
      },
    },
    {
      type: 'code',
      code: `POLLING
Shop --- paid? --->  Pay provider   "no"
Shop --- paid? --->  Pay provider   "no"
Shop --- paid? --->  Pay provider   "no"
Shop --- paid? --->  Pay provider   "yes"      (4 calls)

WEBHOOK
Shop --- register https://shop.example.com/webhooks --->  Pay provider
                     ... payment happens ...
Shop <-- POST payment.succeeded ------------------------  Pay provider
Shop --- 200 OK --------------------------------------->  Pay provider`,
    },
    { type: 'h', text: { en: 'Example 2: What a delivery looks like', gu: 'ઉદાહરણ 2: Delivery કેવી દેખાય' } },
    {
      type: 'p',
      text: {
        en: 'This is a sample. Header names differ between providers, so read their documents.',
        gu: 'આ એક નમૂનો છે. Header ના નામ provider પ્રમાણે અલગ હોય છે, એટલે તેમના document વાંચો.',
      },
    },
    {
      type: 'code',
      code: `POST /webhooks/payments HTTP/1.1
Host: shop.example.com
Content-Type: application/json
X-Webhook-Id: evt_1001
X-Webhook-Timestamp: 1798761600
X-Webhook-Signature: <hex of HMAC-SHA256(timestamp + "." + body)>

{
  "type": "payment.succeeded",
  "data": { "orderId": 42, "amount": 500 }
}`,
    },
    { type: 'h', text: { en: 'Example 3: Check a signature', gu: 'ઉદાહરણ 3: Signature ચકાસો' } },
    {
      type: 'p',
      text: {
        en: 'Sender and receiver share a secret. Only someone with that secret can produce the matching signature.',
        gu: 'Sender અને receiver પાસે એક સામાન્ય secret હોય છે. એ secret વાળો જ મેળ ખાતું signature બનાવી શકે.',
      },
    },
    {
      type: 'code',
      code: `using System.Security.Cryptography;
using System.Text;

byte[] secret = Encoding.UTF8.GetBytes("demo-webhook-secret");

byte[] Sign(string body) => HMACSHA256.HashData(secret, Encoding.UTF8.GetBytes(body));

bool Verify(string body, byte[] signature) =>
    CryptographicOperations.FixedTimeEquals(Sign(body), signature);

string sent = """{"orderId":42,"amount":500}""";
byte[] signature = Sign(sent);

Console.WriteLine($"Genuine: {Verify(sent, signature)}");
Console.WriteLine($"Amount changed: {Verify(sent.Replace("500", "5"), signature)}");
Console.WriteLine($"Signature length: {Convert.ToHexString(signature).Length}");`,
      output: `Genuine: True
Amount changed: False
Signature length: 64`,
    },
    { type: 'h', text: { en: 'Example 4: A receiver in ASP.NET Core', gu: 'ઉદાહરણ 4: ASP.NET Core માં receiver' } },
    {
      type: 'p',
      text: {
        en: 'It checks the age (to stop replays), verifies the signature, ignores duplicates, queues the work and answers at once. A real app would keep ids and jobs in a database and limit the body size.',
        gu: 'તે ઉંમર ચકાસે છે (replay રોકવા), signature ચકાસે છે, duplicate અવગણે છે, કામ queue માં મૂકે છે અને તરત જવાબ આપે છે. સાચી app id અને job database માં રાખે અને body size મર્યાદિત કરે.',
      },
    },
    {
      type: 'code',
      code: `using System.Collections.Concurrent;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Channels;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var secretText = app.Configuration["Webhooks:Secret"]
    ?? throw new InvalidOperationException("Webhooks:Secret is not set");
var secret = Encoding.UTF8.GetBytes(secretText);

var seen = new ConcurrentDictionary<string, bool>();
var queue = Channel.CreateUnbounded<string>();

app.MapPost("/webhooks/payments", async (HttpRequest request) =>
{
    using var reader = new StreamReader(request.Body);
    string body = await reader.ReadToEndAsync();

    string id = request.Headers["X-Webhook-Id"].ToString();
    string time = request.Headers["X-Webhook-Timestamp"].ToString();
    string sent = request.Headers["X-Webhook-Signature"].ToString();

    if (!long.TryParse(time, out long seconds) ||
        Math.Abs(DateTimeOffset.UtcNow.ToUnixTimeSeconds() - seconds) > 300)
    {
        return Results.BadRequest("Old or missing timestamp");
    }

    var expected = Convert.ToHexString(
        HMACSHA256.HashData(secret, Encoding.UTF8.GetBytes($"{time}.{body}")));

    if (!CryptographicOperations.FixedTimeEquals(
            Encoding.UTF8.GetBytes(expected),
            Encoding.UTF8.GetBytes(sent.ToUpperInvariant())))
    {
        return Results.Unauthorized();
    }

    if (seen.TryAdd(id, true))
    {
        await queue.Writer.WriteAsync(body);
    }

    return Results.Ok();
});

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'A background service would read the queue and do the slow work, such as sending the receipt.',
        gu: 'Background service queue વાંચીને receipt મોકલવા જેવું ધીમું કામ કરે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A sender that retries', gu: 'ઉદાહરણ 5: Retry કરતો sender' } },
    {
      type: 'p',
      text: {
        en: 'If the receiver is down, wait longer after each failure. Here the replies are faked and no real waiting is done.',
        gu: 'Receiver બંધ હોય તો દરેક નિષ્ફળતા પછી વધુ રાહ જુઓ. અહીં જવાબ નકલી છે અને સાચી રાહ જોવાતી નથી.',
      },
    },
    {
      type: 'code',
      code: `int[] fakeReplies = { 500, 503, 200 };
int maxAttempts = 5;
bool delivered = false;

for (int attempt = 1; attempt <= maxAttempts && !delivered; attempt++)
{
    int status = fakeReplies[Math.Min(attempt - 1, fakeReplies.Length - 1)];
    delivered = status is >= 200 and < 300;

    if (delivered)
    {
        Console.WriteLine($"Attempt {attempt}: {status}, delivered");
    }
    else
    {
        var wait = TimeSpan.FromSeconds(Math.Pow(5, attempt - 1));
        Console.WriteLine($"Attempt {attempt}: {status}, retry in {wait.TotalSeconds} s");
    }
}

Console.WriteLine(delivered ? "Done" : "Failed, keep it for manual resend");`,
      output: `Attempt 1: 500, retry in 1 s
Attempt 2: 503, retry in 5 s
Attempt 3: 200, delivered
Done`,
    },
    {
      type: 'tip',
      text: {
        en: 'Webhooks can be lost. Important systems also run a daily check that asks the provider for events they may have missed.',
        gu: 'Webhook ખોવાઈ શકે છે. મહત્વની system રોજ provider પાસેથી છૂટી ગયેલા event પણ તપાસે છે.',
      },
    },
  ],
  questions: [],
};
